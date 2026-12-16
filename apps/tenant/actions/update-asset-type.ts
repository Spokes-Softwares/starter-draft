"use server";

import {
  newAssetTypeFormSchema,
  NewAssetTypeFormSchema,
} from "@/components/forms/create-asset-type-schema";
import { ActionResultSuccess } from "@repo/db/actions/types";
import { updateAssetTypeAction } from "@repo/db/actions/update-asset-type-action";
import getCurrentUserProfile from "@repo/db/queries/user/get-current-user-profile";
import { createSupabaseServerClient } from "@repo/db/server";
import { revalidatePath } from "next/cache";

export async function updateAssetTypeHandler(
  values: NewAssetTypeFormSchema,
  assetTypeId: string,
): Promise<ActionResultSuccess> {
  const parsedValues = newAssetTypeFormSchema.safeParse(values);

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

  const result = await updateAssetTypeAction(
    client,
    parsedValues.data,
    tenantId,
    assetTypeId,
  );

  if (result.data) {
    revalidatePath("/assets/asset-types");
    revalidatePath("/assets/onboard");
  }

  return result;
}
