import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "../../types";
import type { Asset } from "./types";

export async function listAssetsForTenant(
  client: SupabaseClient<Database>,
  tenantId: string,
): Promise<Asset[]> {
  const { data } = await client
    .from("assets")
    .select(
      "id, reference_tag, asset_type, hub_id, created_at, asset_service_status!inner(service_name), tenant_hubs!inner(tenant_id, display_name)",
    )
    .eq("tenant_hubs.tenant_id", tenantId)
    .order("created_at", { ascending: false })
    .throwOnError();

  return data.map(({ asset_service_status, ...asset }) => ({
    ...asset,
    service_status: asset_service_status.service_name,
  }));
}
