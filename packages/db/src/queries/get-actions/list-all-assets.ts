import { SupabaseClient } from "@supabase/supabase-js";
import { Database } from "../../types";
import { Asset } from "./types";

export async function listAllAssets(
  client: SupabaseClient<Database>,
): Promise<Asset[]> {
  const { data } = await client
    .from("assets")
    .select(
      "id, reference_tag, asset_type, hub_id, created_at, asset_types!inner(asset_type), asset_service_status!inner(service_name, metadata), tenant_hubs!inner(tenant_id, display_name)",
    )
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
