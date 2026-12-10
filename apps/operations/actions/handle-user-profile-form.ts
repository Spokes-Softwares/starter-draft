"use server";

import {
  userProfileSchema,
  UserProfileValues,
} from "@/components/forms/user-profile-schema";
import signOutAction from "@repo/db/actions/sign-out-action";
import updateUserProfileAction, {
  UserProfileFormResult,
} from "@repo/db/actions/update-user-profile-action";
import getCurrentUserProfile from "@repo/db/queries/user/get-current-user-profile";
import { createSupabaseServerClient } from "@repo/db/server";
import { revalidatePath } from "next/cache";

export default async function handleUserProfileForm(
  values: UserProfileValues,
): Promise<UserProfileFormResult> {
  const parsedValues = userProfileSchema.safeParse(values); // Checking the values match the zod schema

  // if it doesn't then we throw an error
  if (!parsedValues.success) {
    return {
      error: parsedValues.error.issues[0]?.message ?? "Invalid inputs received",
    };
  }

  const client = await createSupabaseServerClient();

  const user = await getCurrentUserProfile(client);

  const { userId } = user;

  if (!userId || userId == null) {
    signOutAction();
  }

  const result = await updateUserProfileAction(client, values, userId);

  if (result.data) {
    revalidatePath(`/operations/profile`);
  }

  return result;
}

// form -> handle -> action
