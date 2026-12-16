import { SupabaseClient } from "@supabase/supabase-js";
import { Database } from "../types";
import { ActionResultSuccess } from "./types";

export async function deleteAssetTypeAction(
  client: SupabaseClient<Database>,
  tenantId: string,
  assetTypeId: string,
): Promise<ActionResultSuccess> {
  /* assets.asset_type is "on delete cascade", so deleting a type which is still in use
   would also delete every asset of that type. Block the delete instead. */
  const { count, error: countError } = await client
    .from("assets")
    .select("id", { count: "exact", head: true })
    .eq("asset_type", assetTypeId);

  if (countError) {
    return {
      error: countError.message,
    };
  }

  if (count && count > 0) {
    return {
      error:
        "Cannot delete this asset type because it is currently assigned to one or more assets. Please re-assign these assets to a different type.",
    };
  }

  const response = await client
    .from("asset_types")
    .delete()
    .eq("id", assetTypeId)
    .eq("tenant_id", tenantId)
    .select("id")
    .single();

  if (response.error || !response.data) {
    return {
      error: response.error?.message ?? "Unable to delete asset type",
    };
  }

  return { data: { success: true } };
}
