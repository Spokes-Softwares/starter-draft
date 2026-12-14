import { SupabaseClient } from "@supabase/supabase-js";
import { Database } from "../types";
import { ActionResultSuccess, NewPlanFormValues } from "./types";

export async function newMaintenancePlanAction(
  client: SupabaseClient<Database>,
  values: NewPlanFormValues,
  tenant_id: string,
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
    .insert({
      maintenance_plan_name: values.name,
      tenant_id,
      metadata,
    })
    .select("maintenance_plan_name")
    .single();

  if (planTableError || !plan) {
    return {
      error: planTableError?.message ?? "Unable to create plan",
    };
  }

  return { data: { success: true, returnData: plan.maintenance_plan_name } };
}
