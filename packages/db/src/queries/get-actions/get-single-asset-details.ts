import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "../../types";
import type { AssetDetails } from "./types";

export async function getSingleAssetDetails(
  asset_id: string,
  client: SupabaseClient<Database>,
): Promise<AssetDetails> {
  const { data } = await client
    .from("assets")
    .select(
      "id, created_at, reference_tag, hub_id, asset_service_status!inner(service_name), asset_types!inner(asset_type), maintenance_records(id, created_at, created_by, metadata, parts, maintenance_tier, asset_maintenance_tier(maintenance_tier_name))",
    )
    .eq("id", asset_id)
    .order("created_at", {
      referencedTable: "maintenance_records",
      ascending: false,
    })
    .limit(1, { referencedTable: "maintenance_records" })
    .single()
    .throwOnError();

  const { maintenance_records, asset_service_status, ...asset } = data;

  return {
    ...asset,
    service_status: asset_service_status.service_name,
    latest_maintenance_record: maintenance_records[0] ?? null,
  };
}
