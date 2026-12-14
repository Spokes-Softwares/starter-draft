"use server";

import {
  newMaintenanceFormSchema,
  NewMaintenanceFormSchema,
} from "@/components/forms/create-maintenance-plan-schema";
import { ActionResultSuccess } from "@repo/db/actions/types";
import getCurrentUserProfile from "@repo/db/queries/user/get-current-user-profile";
import { createSupabaseServerClient } from "@repo/db/server";
import { revalidatePath } from "next/cache";
import { updatePlanAction } from "@repo/db/actions/update-existing-plan-action";

export async function updateExistingPlanHandler(
  values: NewMaintenanceFormSchema,
  planId: string,
): Promise<ActionResultSuccess> {
  const parsedValues = newMaintenanceFormSchema.safeParse(values);

  if (!parsedValues.success) {
    return {
      error:
        parsedValues.error.issues[0]?.message ??
        "Invalid inputs in the update handler",
    };
  }

  const client = await createSupabaseServerClient();
  const user = await getCurrentUserProfile(client);

  const { tenantId } = user;
  if (!tenantId) {
    return {
      error: "Not authorised",
    };
  }

  const result = await updatePlanAction(
    client,
    parsedValues.data,
    tenantId,
    planId,
  );

  if (result.data) {
    revalidatePath("/maintenance-plans");
  }
  return result;
}
