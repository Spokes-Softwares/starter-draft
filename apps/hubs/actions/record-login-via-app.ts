"use server";

import updateLoginViaAppDate from "@repo/db/queries/user/update-login-via-app";
import { createSupabaseServerClient } from "@repo/db/server";

export async function recordLoginViaAppHandler() {
  const client = await createSupabaseServerClient();
  const {
    data: { user },
  } = await client.auth.getUser();

  if (!user) {
    return { error: "Not authorised" };
  }

  try {
    await updateLoginViaAppDate(client, user.id);
    return { success: true };
  } catch {
    return { error: "Unable to record app login" };
  }
}
