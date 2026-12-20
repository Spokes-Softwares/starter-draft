import { SupabaseClient } from "@supabase/supabase-js";
import { Database } from "../../types";

export default async function updateLoginViaAppDate(
  client: SupabaseClient<Database>,
  userId: string,
) {
  const { data } = await client
    .from("profiles")
    .update({ last_login_as_app: new Date().toISOString() })
    .eq("id", userId)
    .select("last_login_as_app")
    .single()
    .throwOnError();

  return data;
}
