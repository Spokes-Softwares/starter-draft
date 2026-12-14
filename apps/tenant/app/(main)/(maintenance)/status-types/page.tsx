import StatusTypesSection from "@/components/status-types/status-types-section";
import signOutAction from "@repo/db/actions/sign-out-action";
import { fetchAssetServiceStatusList } from "@repo/db/queries/get-actions/get-asset-service-status-by-tenantId";
import { AssetServiceStatusList } from "@repo/db/queries/get-actions/types";
import getCurrentUserProfile from "@repo/db/queries/user/get-current-user-profile";
import { createSupabaseServerClient } from "@repo/db/server";
import PageHeader from "@repo/ui/shared/page-layouts/pageHeader";
import PageShell from "@repo/ui/shared/page-layouts/pageShell";

function AssetStatusContent({
  statusTypes,
}: {
  statusTypes: AssetServiceStatusList[];
}) {
  return <StatusTypesSection statusTypes={statusTypes} />;
}

export default async function AssetStatusPage() {
  const client = await createSupabaseServerClient();
  const user = await getCurrentUserProfile(client);
  const { tenantId } = user;

  if (!tenantId) {
    await signOutAction();
    throw new Error("No tenant id");
  }

  const assetServiceStatus = await fetchAssetServiceStatusList(
    client,
    tenantId,
  );

  return (
    <PageShell>
      <PageHeader
        title="Asset Status Management"
        description="The status' of your assets is the main indicator on how the hubs are performing.
        If there are a lot of assets which are out of service or awaiting parts there may be something larger going on that may need investigating.
        Manage what status your assets are allowed to have. Some examples could be: Out of Service, Awaiting Parts and In Service."
      />
      <AssetStatusContent statusTypes={assetServiceStatus} />
    </PageShell>
  );
}
