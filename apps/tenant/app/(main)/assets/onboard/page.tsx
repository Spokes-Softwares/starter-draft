import UploadAssetSection from "@/components/tenant-asset-upload/upload-asset-section";
import signOutAction from "@repo/db/actions/sign-out-action";
import getCurrentUserProfile from "@repo/db/queries/user/get-current-user-profile";
import { createSupabaseServerClient } from "@repo/db/server";
import PageHeader from "@repo/ui/shared/page-layouts/pageHeader";
import PageShell from "@repo/ui/shared/page-layouts/pageShell";
import { listTenantAssetTypes } from "@repo/db/queries/get-actions/list-tenant-asset-types";
import {
  AssetServiceStatusList,
  AssetType,
  TenantHub,
} from "@repo/db/queries/get-actions/types";
import { listHubsForTenant } from "@repo/db/queries/get-actions/list-hubs-for-tenant";
import { fetchAssetServiceStatusList } from "@repo/db/queries/get-actions/get-asset-service-status-by-tenantId";

type OnboardAssetPageContentProps = {
  assetTypeList: AssetType[];
  tenantHubList: TenantHub[];
  serviceStatusList: AssetServiceStatusList[];
};

function OnboardAssetsPageContent({
  assetTypeList,
  tenantHubList,
  serviceStatusList,
}: OnboardAssetPageContentProps): React.ReactElement {
  return (
    <UploadAssetSection
      assetTypeList={assetTypeList}
      tenantHubList={tenantHubList}
      serviceStatusList={serviceStatusList}
    />
  );
}

export default async function OnboardAssetPage(): Promise<React.ReactElement> {
  const client = await createSupabaseServerClient();
  const user = await getCurrentUserProfile(client);
  const { tenantId } = user;

  if (!tenantId) {
    await signOutAction();
    throw new Error("No tenant id");
  }

  const [assetTypeList, tenantHubList, serviceStatusList] = await Promise.all([
    listTenantAssetTypes(client, tenantId),
    listHubsForTenant(client, tenantId),
    fetchAssetServiceStatusList(client, tenantId),
  ]);

  return (
    <PageShell>
      <PageHeader
        title="Onboard Assets"
        description="Here you are able to upload your asset list"
      />
      <OnboardAssetsPageContent
        assetTypeList={assetTypeList}
        tenantHubList={tenantHubList}
        serviceStatusList={serviceStatusList}
      />
    </PageShell>
  );
}
