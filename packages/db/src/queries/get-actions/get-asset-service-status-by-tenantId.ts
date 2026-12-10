import { SupabaseClient } from "@supabase/supabase-js";
import { Database, Tables } from "../../types";
import { AssetServiceStatusList } from "./types";

export async function fetchAssetServiceStatusList(
  client: SupabaseClient<Database>,
  tenantId: string,
): Promise<AssetServiceStatusList[]> {
  const { data: assetServiceStatusList } = await client
    .from("asset_service_status")
    .select("*")
    .eq("tenant_id", tenantId)
    .order("service_name");

  if (!assetServiceStatusList) {
    return [];
  }

  return assetServiceStatusList;
}
