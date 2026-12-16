"use server";

import {
  newAssetTypeFormSchema,
  NewAssetTypeFormSchema,
} from "@/components/forms/create-asset-type-schema";
import { createAssetTypeAction } from "@repo/db/actions/create-asset-type-action";
import { ActionResultSuccess } from "@repo/db/actions/types";
import getCurrentUserProfile from "@repo/db/queries/user/get-current-user-profile";
import { createSupabaseServerClient } from "@repo/db/server";
import { revalidatePath } from "next/cache";

export async function createAssetTypeHandler(
  values: NewAssetTypeFormSchema,
): Promise<ActionResultSuccess> {
  const parsedValues = newAssetTypeFormSchema.safeParse(values);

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

  const result = await createAssetTypeAction(
    client,
    parsedValues.data,
    tenantId,
  );

  if (result.data) {
    revalidatePath("/assets/asset-types");
    revalidatePath("/assets/onboard");
  }

  return result;
}
