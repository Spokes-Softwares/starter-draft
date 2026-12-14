"use server";

import {
  AssetCsvRow,
  UploadAssetFormSchema,
  uploadAssetFormSchema,
} from "@/components/forms/onboard-asset-schema";
import {
  CreateAssetsOptions,
  CreateAssetsResult,
} from "@repo/db/actions/types";
import { createSupabaseServerClient } from "@repo/db/server";
import { createNewAsset } from "@repo/db/actions/create-new-assets";
import getCurrentUserProfile from "@repo/db/queries/user/get-current-user-profile";
import { listTenantAssetTypes } from "@repo/db/queries/get-actions/list-tenant-asset-types";
import { fetchAssetServiceStatusList } from "@repo/db/queries/get-actions/get-asset-service-status-by-tenantId";
import signOutAction from "@repo/db/actions/sign-out-action";

export default async function createNewAssetHandler(
  values: UploadAssetFormSchema,
  rows: AssetCsvRow[],
  options: CreateAssetsOptions = {},
): Promise<CreateAssetsResult> {
  const parsedValues = uploadAssetFormSchema.safeParse(values);

  if (!parsedValues.success) {
    return {
      error:
        parsedValues.error.issues[0]?.message ??
        "Invalid data sent to the handler",
    };
  }

  /** We need to get the uuids of the asset types and service status' provided by their name here.
   *
   * We will re-fetch the tenantId, asset lists and service status' list here. This is safer for data security as a double check
   */

  const client = await createSupabaseServerClient();
  const user = await getCurrentUserProfile(client);
  const { tenantId } = user;

  if (!tenantId) {
    signOutAction();
    return {
      error: "No tenantId provided",
    };
  }

  const [assetTypeList, serviceStatusList] = await Promise.all([
    listTenantAssetTypes(client, tenantId),
    fetchAssetServiceStatusList(client, tenantId),
  ]);

  return createNewAsset(
    client,
    parsedValues.data,
    assetTypeList,
    serviceStatusList,
    rows,
    options,
  );
}
