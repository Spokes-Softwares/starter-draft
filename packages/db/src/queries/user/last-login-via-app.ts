import { SupabaseClient } from "@supabase/supabase-js";
import { Database } from "../../types";

export default async function checkLoggedInViaApp(
  client: SupabaseClient<Database>,
  userId: string,
) {
  const { data } = await client
    .from("profiles")
    .select("last_login_as_app")
    .eq("id", userId)
    .maybeSingle();

  if (!data?.last_login_as_app) {
    return null;
  }

  const resolveDate = new Date(data.last_login_as_app).toLocaleDateString(
    "en-gb",
    {
      day: "numeric",
      month: "short",
      year: "numeric",
    },
  );
  return resolveDate;
}
