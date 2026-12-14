"use server";

import {
  newStatusTypeFormSchema,
  NewStatusTypeFormSchema,
} from "@/components/forms/create-status-type-schema";
import { createStatusTypeAction } from "@repo/db/actions/create-status-type-action";
import { ActionResultSuccess } from "@repo/db/actions/types";
import getCurrentUserProfile from "@repo/db/queries/user/get-current-user-profile";
import { createSupabaseServerClient } from "@repo/db/server";
import { revalidatePath } from "next/cache";

export async function createStatusTypeHandler(
  values: NewStatusTypeFormSchema,
): Promise<ActionResultSuccess> {
  const parsedValues = newStatusTypeFormSchema.safeParse(values);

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

  const result = await createStatusTypeAction(
    client,
    parsedValues.data,
    tenantId,
  );

  if (result.data) {
    revalidatePath("/status-types");
  }

  return result;
}
