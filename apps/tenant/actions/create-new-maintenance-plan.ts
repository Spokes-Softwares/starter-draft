"use server";

import {
  newMaintenanceFormSchema,
  NewMaintenanceFormSchema,
} from "@/components/forms/create-maintenance-plan-schema";
import getCurrentUserProfile from "@repo/db/queries/user/get-current-user-profile";
import { createSupabaseServerClient } from "@repo/db/server";
import { newMaintenancePlanAction } from "@repo/db/actions/create-new-plan-action";
import { ActionResultSuccess } from "@repo/db/actions/types";
import { revalidatePath } from "next/cache";

export async function createNewMaintenancePlanHandler(
  values: NewMaintenanceFormSchema,
): Promise<ActionResultSuccess> {
  const parsedValues = newMaintenanceFormSchema.safeParse(values);

  if (!parsedValues.success) {
    return {
      error:
        parsedValues.error.issues[0]?.message ??
        "Invalid inputs received in the handler",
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
  const result = await newMaintenancePlanAction(
    client,
    parsedValues.data,
    tenantId,
  );
  if (result.data) {
    revalidatePath("/maintenance-plans");
  }

  return result;
}
