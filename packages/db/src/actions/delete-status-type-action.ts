import { SupabaseClient } from "@supabase/supabase-js";
import { Database } from "../types";
import { ActionResultSuccess } from "./types";

export async function deleteStatusTypeAction(
  client: SupabaseClient<Database>,
  tenantId: string,
  statusId: string,
): Promise<ActionResultSuccess> {
  const { count, error: countError } = await client
    .from("assets")
    .select("id", { count: "exact", head: true })
    .eq("service_status", statusId);

  if (countError) {
    return {
      error: countError.message,
    };
  }

  if (count && count > 0) {
    return {
      error:
        "Cannot delete this status because it is currently assigned to one or more assets. Please re-assign these assets to a different status.",
    };
  }

  const response = await client
    .from("asset_service_status")
    .delete()
    .eq("id", statusId)
    .eq("tenant_id", tenantId)
    .select("id")
    .single();

  if (response.error || !response.data) {
    return {
      error: response.error?.message ?? "Unable to delete status type",
    };
  }

  return { data: { success: true } };
}
