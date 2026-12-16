import { SupabaseClient } from "@supabase/supabase-js";
import { Database } from "../types";
import { ActionResultSuccess, NewAssetTypeFormValues } from "./types";

export async function updateAssetTypeAction(
  client: SupabaseClient<Database>,
  values: NewAssetTypeFormValues,
  tenant_id: string,
  assetTypeId: string,
): Promise<ActionResultSuccess> {
  const metadata = {
    description: values.metadata.description,
    additionalInformation: values.metadata.additionalInformation,
  };

  const { data: assetType, error: assetTypeTableError } = await client
    .from("asset_types")
    .update({
      asset_type: values.name,
      metadata,
    })
    .eq("id", assetTypeId)
    .eq("tenant_id", tenant_id)
    .select("asset_type")
    .single();

  if (!assetType || assetTypeTableError) {
    return {
      error: assetTypeTableError?.message ?? "Unable to update asset type",
    };
  }

  return {
    data: { success: true, returnData: assetType.asset_type },
  };
}
