"use server";

import {
  newStatusTypeFormSchema,
  NewStatusTypeFormSchema,
} from "@/components/forms/create-status-type-schema";
import { ActionResultSuccess } from "@repo/db/actions/types";
import { updateStatusTypeAction } from "@repo/db/actions/update-status-type-action";
import getCurrentUserProfile from "@repo/db/queries/user/get-current-user-profile";
import { createSupabaseServerClient } from "@repo/db/server";
import { revalidatePath } from "next/cache";

export async function updateStatusTypeHandler(
  values: NewStatusTypeFormSchema,
  statusId: string,
): Promise<ActionResultSuccess> {
  const parsedValues = newStatusTypeFormSchema.safeParse(values);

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

  const result = await updateStatusTypeAction(
    client,
    parsedValues.data,
    tenantId,
    statusId,
  );

  if (result.data) {
    revalidatePath("/status-types");
  }

  return result;
}
