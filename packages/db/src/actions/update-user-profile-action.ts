import { SupabaseClient } from "@supabase/supabase-js";
import { Database } from "../types";
import { createAdminClient } from "../admin";

type UserProfileFormInput = {
  firstName: string;
  lastName: string;
  password: string;
  confirmPassword: string;
};

export type UserProfileFormResult =
  | { error: string; data?: undefined }
  | {
      error?: undefined;
      data: { success: true; firstName: string; lastName: string };
    };

export default async function updateUserProfileAction(
  client: SupabaseClient<Database>,
  values: UserProfileFormInput,
  userId: string,
): Promise<UserProfileFormResult> {
  const supabaseAdmin = createAdminClient();

  const { data: authData, error: authError } =
    await supabaseAdmin.auth.updateUser({
      password: values.password,
    });

  if (authError || !authData.user) {
    return {
      error: "Unable to update user's profile details",
    };
  }

  // ^^^^ this is an issue



  const { data: profile, error: profileTableError } = await client
    .from("profiles")
    .update({
      first_name: values.firstName,
      last_name: values.lastName,
    })
    .eq("id", userId)
    .select("first_name, last_name")
    .single();

  if (!profile || profileTableError) {
    return {
      error:
        profileTableError?.message ??
        "Unable to update user's first and last name",
    };
  }

  return {
    data: {
      success: true,
      firstName: profile.first_name,
      lastName: profile.last_name,
    },
  };
}
