"use server";

import { deleteAssetTypeAction } from "@repo/db/actions/delete-asset-type-action";
import { ActionResultSuccess } from "@repo/db/actions/types";
import getCurrentUserProfile from "@repo/db/queries/user/get-current-user-profile";
import { createSupabaseServerClient } from "@repo/db/server";
import { revalidatePath } from "next/cache";

export async function deleteAssetTypeHandler(
  assetTypeId: string,
): Promise<ActionResultSuccess> {
  const client = await createSupabaseServerClient();
  const user = await getCurrentUserProfile(client);
  const { tenantId } = user;

  if (!tenantId) {
    return {
      error: "Not authorised",
    };
  }

  const result = await deleteAssetTypeAction(client, tenantId, assetTypeId);

  if (result.data) {
    revalidatePath("/assets/asset-types");
    revalidatePath("/assets/onboard");
  }

  return result;
}
