import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "../../types";
import type { Asset } from "./types";

export async function ListAssetsForHub(
  client: SupabaseClient<Database>,
  hubId: string,
): Promise<Asset[]> {
  const { data } = await client
    .from("assets")
    .select(
      "id, reference_tag, asset_type, hub_id, created_at, asset_types!inner(asset_type), asset_service_status!inner(service_name, metadata), tenant_hubs!inner(tenant_id, display_name)",
    )
    .eq("hub_id", hubId)
    .order("created_at", { ascending: false })
    .throwOnError();

  const returnData = data.map(
    ({ asset_service_status, asset_types, ...asset }) => ({
      ...asset,
      asset_type_name: asset_types.asset_type,
      service_status: asset_service_status.service_name,
      service_status_metadata: asset_service_status.metadata,
    }),
  );

  return returnData;
}
