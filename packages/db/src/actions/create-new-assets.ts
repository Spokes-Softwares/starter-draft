import { SupabaseClient } from "@supabase/supabase-js";
import { Database } from "../types";
import { CreateAssetsOptions, CreateAssetsResult } from "./types";
import {
  AssetServiceStatusList,
  AssetType,
} from "../queries/get-actions/types";


export async function createNewAsset(
  client: SupabaseClient<Database>,
  values: { hubId: string },
  assetTypeList: AssetType[],
  serviceStatusList: AssetServiceStatusList[],
  rows: { reference_tag: string; asset_type: string; service_status: string }[],
  options: CreateAssetsOptions = {},
): Promise<CreateAssetsResult> {
  const { hubId } = values;

  //false = default to omit the undefined
  const { allowDuplicateReferences = false } = options;

  /**
   * The lists provided have all the information needed, but they are in the wrong structure,
   * we need to re-structure so we only have key-value pairs where the name is the key, and the id is the value.
   *
   * Create new maps (lists) of the assetTypes and serviceStatus, using key-value pairs.
   * The key in this case will be the "asset_type" + "service_name" as a string, and the value will be the uuid of the type.
   * ------------------
   * For each row of rows, we do the following actions:
   * ------------------
   * Use the .get() operator to get the value that matches the key provided. In this case - get the value, (uuid), where the key === the asset_type.toLowerCase()
   * Do the same thing for the service status as well.
   */

  const assetTypeByName = new Map(
    assetTypeList.map((type) => [type.asset_type.toLowerCase(), type.id]),
  );

  const serviceTypeByName = new Map(
    serviceStatusList.map((status) => [
      status.service_name.toLowerCase(),
      status.id,
    ]),
  );

  const insertRows: {
    reference_tag: string;
    asset_type: string;
    service_status: string;
  }[] = [];

  for (const row of rows) {
    const assetUuid = assetTypeByName.get(row.asset_type.toLowerCase());
    const serviceStatusId = serviceTypeByName.get(
      row.service_status.toLowerCase(),
    );

    if (!assetUuid || !serviceStatusId) {
      return {
        error: `Unknown type or status for "${row.reference_tag}"`,
      };
    }

    insertRows.push({
      reference_tag: row.reference_tag,
      asset_type: assetUuid,
      service_status: serviceStatusId,
    });
  }

  if (!allowDuplicateReferences) {
    const allReferenceTags = insertRows.map((asset) => asset.reference_tag);

    const { data: existing, error: tableError } = await client
      .from("assets")
      .select("reference_tag")
      .eq("hub_id", hubId)
      .in("reference_tag", allReferenceTags);

    if (tableError) {
      return {
        error: tableError,
      };
    }

    if (existing && existing.length > 0) {
      return {
        conflict: {
          kind: "duplicate_reference_tags",
          tags: existing.map((asset) => asset.reference_tag),
        },
      };
    }
  }

  const { error } = await client.rpc("onboard_assets", {
    primary_hub_id: hubId,
    primary_rows: insertRows,
  });
  if (error) {
    return {
      error: error,
    };
  }
  return {
    data: { success: true },
  };
}
