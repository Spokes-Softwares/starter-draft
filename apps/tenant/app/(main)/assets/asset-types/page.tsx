import AssetTypesSection from "@/components/asset-types/asset-types-section";
import signOutAction from "@repo/db/actions/sign-out-action";
import {
  listAssetTypesForTenant,
  TenantAssetType,
} from "@repo/db/queries/get-actions/list-asset-types-for-tenant";
import getCurrentUserProfile from "@repo/db/queries/user/get-current-user-profile";
import { createSupabaseServerClient } from "@repo/db/server";
import PageHeader from "@repo/ui/shared/page-layouts/pageHeader";
import PageShell from "@repo/ui/shared/page-layouts/pageShell";

function AssetTypesPageContent({
  assetTypes,
}: {
  assetTypes: TenantAssetType[];
}): React.ReactElement {
  return <AssetTypesSection assetTypes={assetTypes} />;
}

export default async function AssetTypesPage(): Promise<React.ReactElement> {
  const client = await createSupabaseServerClient();
  const user = await getCurrentUserProfile(client);
  const { tenantId } = user;

  if (!tenantId) {
    await signOutAction();
    throw new Error("No tenant id");
  }

  const assetTypes = await listAssetTypesForTenant(client, tenantId);

  return (
    <PageShell>
      <PageHeader
        title="Asset Types"
        description="Here you are able to manage what kind of assets you have. This could be different kinds of bikes such as Road Bike, Mountain, Hybrid, Brompton etc."
      />
      <AssetTypesPageContent assetTypes={assetTypes} />
    </PageShell>
  );
}
