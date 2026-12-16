/* List all asset types, including their metadata, for the specific tenant */

import { SupabaseClient } from "@supabase/supabase-js";
import { Database, Tables } from "../../types";

export type TenantAssetType = Tables<"asset_types">;

export async function listAssetTypesForTenant(
  client: SupabaseClient<Database>,
  tenantId: string,
): Promise<TenantAssetType[]> {
  const { data } = await client
    .from("asset_types")
    .select("*")
    .eq("tenant_id", tenantId)
    .order("asset_type")
    .throwOnError();

  return data;
}
