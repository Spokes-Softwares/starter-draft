import { SupabaseClient } from "@supabase/supabase-js";
import { Database } from "../../types";
import { AssetType } from "./types";

export async function listTenantAssetTypes(
  client: SupabaseClient<Database>,
  tenantId: string,
): Promise<AssetType[]> {
  const { data: assetTypeList } = await client
    .from("asset_types")
    .select("id, asset_type")
    .eq("tenant_id", tenantId);

  if (!assetTypeList) {
    return [];
  }

  return assetTypeList;
}
