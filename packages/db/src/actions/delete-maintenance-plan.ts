import { SupabaseClient } from "@supabase/supabase-js";
import { Database } from "../types";
import { ActionResultSuccess } from "./types";

export async function deleteMaintenancePlanAction(
  client: SupabaseClient<Database>,
  tenantId: string,
  planId: string,
): Promise<ActionResultSuccess> {
  const response = await client
    .from("asset_maintenance_plan")
    .delete()
    .eq("id", planId)
    .eq("tenant_id", tenantId)
    .select("id")
    .single();

  if (response.error || !response.data) {
    return {
      error: response.error?.message ?? "Unable to delete plan",
    };
  }

  return { data: { success: true } };
}
