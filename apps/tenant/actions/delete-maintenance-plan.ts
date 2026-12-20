"use server";

import { ActionResultSuccess } from "@repo/db/actions/types";
import getCurrentUserProfile from "@repo/db/queries/user/get-current-user-profile";
import { createSupabaseServerClient } from "@repo/db/server";
import { deleteMaintenancePlanAction } from "@repo/db/actions/delete-maintenance-plan";
import { revalidatePath } from "next/cache";

export async function deleteMaintenancePlan(
  selectedPlan: string,
): Promise<ActionResultSuccess> {
  const client = await createSupabaseServerClient();
  const user = await getCurrentUserProfile(client);
  const { tenantId } = user;

  if (!tenantId) {
    return {
      error: "Not authorised",
    };
  }

  const result = await deleteMaintenancePlanAction(
    client,
    tenantId,
    selectedPlan,
  );

  if (result.data) {
    revalidatePath("/maintenance-plans");
  }

  return result;
}
