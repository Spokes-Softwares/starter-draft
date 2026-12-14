import { SupabaseClient } from "@supabase/supabase-js";
import { Database } from "../types";
import { ActionResultSuccess, NewPlanFormValues } from "./types";

export async function updatePlanAction(
  client: SupabaseClient<Database>,
  values: NewPlanFormValues,
  tenant_id: string,
  planId: string,
): Promise<ActionResultSuccess> {
  const metadata = {
    description: values.metadata?.description,
    parts: values.metadata?.parts,
    timeToComplete: values.metadata?.timeToComplete,
    estimatedCost: values.metadata?.estimatedCost,
    rrp: values.metadata?.rrp,
    additionalInformation: values.metadata?.additionalInformation,
  };

  const { data: plan, error: planTableError } = await client
    .from("asset_maintenance_plan")
    .update({
      maintenance_plan_name: values.name,
      metadata,
    })
    .eq("id", planId)
    .eq("tenant_id", tenant_id)
    .select("maintenance_plan_name")
    .single();

  if (!plan || planTableError) {
    return {
      error: planTableError?.message ?? "Unable to update plan",
    };
  }

  return {
    data: { success: true, returnData: plan.maintenance_plan_name },
  };
}
