import { SupabaseClient } from "@supabase/supabase-js";
import { Database } from "../types";
import { ActionResultSuccess, NewAssetTypeFormValues } from "./types";

export async function createAssetTypeAction(
  client: SupabaseClient<Database>,
  values: NewAssetTypeFormValues,
  tenant_id: string,
): Promise<ActionResultSuccess> {
  const metadata = {
    description: values.metadata.description,
    additionalInformation: values.metadata.additionalInformation,
  };

  const { data: assetType, error: assetTypeTableError } = await client
    .from("asset_types")
    .insert({
      asset_type: values.name,
      tenant_id,
      metadata,
    })
    .select("asset_type")
    .single();

  if (assetTypeTableError || !assetType) {
    return {
      error: assetTypeTableError?.message ?? "Unable to create asset type",
    };
  }

  return { data: { success: true, returnData: assetType.asset_type } };
}
