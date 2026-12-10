/* List all maintenance plans for the specific tenant */

import { SupabaseClient } from "@supabase/supabase-js";
import { Database, Tables } from "../../types";

export type TenantMaintenanceList = Tables<"asset_maintenance_plan">;

export async function listMaintenancePlansForTenant(
  client: SupabaseClient<Database>,
  tenantId: string,
): Promise<TenantMaintenanceList[]> {
  const { data } = await client
    .from("asset_maintenance_plan")
    .select("*")
    .eq("tenant_id", tenantId)
    .order("maintenance_plan_name")
    .throwOnError();

  return data;
}
