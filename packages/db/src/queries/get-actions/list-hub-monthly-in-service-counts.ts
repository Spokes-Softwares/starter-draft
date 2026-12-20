import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "../../types";

export type HubMonthlyInServiceCount = {
  hub_id: string;
  month: string;
  in_service_count: number;
};

export async function listHubMonthlyInServiceCounts(
  client: SupabaseClient<Database>,
  tenantId: string,
  months = 6,
): Promise<HubMonthlyInServiceCount[]> {
  const { data } = await client
    .rpc("tenant_hub_monthly_in_service_counts", {
      p_tenant_id: tenantId,
      p_months: months,
    })
    .throwOnError();

  return (data ?? []).map((row) => ({
    hub_id: row.hub_id,
    month: row.month,
    in_service_count: row.in_service_count,
  }));
}
