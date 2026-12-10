"use server";

import { deleteStatusTypeAction } from "@repo/db/actions/delete-status-type-action";
import { ActionResultSuccess } from "@repo/db/actions/types";
import getCurrentUserProfile from "@repo/db/queries/user/get-current-user-profile";
import { createSupabaseServerClient } from "@repo/db/server";
import { revalidatePath } from "next/cache";

export async function deleteStatusTypeHandler(
  statusId: string,
): Promise<ActionResultSuccess> {
  const client = await createSupabaseServerClient();
  const user = await getCurrentUserProfile(client);
  const { tenantId } = user;

  if (!tenantId) {
    return {
      error: "Not authorised",
    };
  }

  const result = await deleteStatusTypeAction(client, tenantId, statusId);

  if (result.data) {
    revalidatePath("/status-types");
  }

  return result;
}
