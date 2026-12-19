import type { SupabaseClient } from "@supabase/supabase-js";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import {
  authLoginUrl,
  configuredAuthOrigin,
  originFromHeaders,
} from "../../resolve-account";
import type { Database } from "../../types";

export type CurrentUserProfile = {
  firstName: string;
  lastName: string;
  userId: string;
  name: string;
  email: string;
  avatarUrl?: string;
  phone?: string;
  displayName?: string;
  tenantId: string | null;
};

export default async function getCurrentUserProfile(
  client: SupabaseClient<Database>,
): Promise<CurrentUserProfile> {
  const {
    data: { user },
  } = await client.auth.getUser();

  if (!user) {
    const authUrl =
      configuredAuthOrigin() ??
      authLoginUrl(originFromHeaders(await headers()));
    if (!authUrl) throw new Error("AUTH_URL not set in env");
    redirect(authUrl);
  }

  const { data: tenantDetails } = await client
    .from("tenant_users")
    .select("tenant_id")
    .eq("user_id", user.id)
    .maybeSingle()
    .throwOnError();

  const { data: profileDetails } = await client
    .from("profiles")
    .select("first_name, last_name")
    .eq("id", user.id)
    .maybeSingle()
    .throwOnError();

  return {
    firstName: profileDetails?.first_name ?? "User",
    lastName: profileDetails?.last_name ?? "User",
    userId: user.id,
    name: profileDetails?.first_name ?? "User",
    email: user.email ?? "",
    avatarUrl: user.user_metadata?.avatar_url,
    phone: user.phone ?? "",
    displayName: user.user_metadata.displayName ?? "",
    tenantId: tenantDetails?.tenant_id ?? null,
  };
}
