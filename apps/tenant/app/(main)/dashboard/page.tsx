import TenantDashboardStats from "@/components/dashboard/stat-tiles/stats";
import signOutAction from "@repo/db/actions/sign-out-action";
import { countTenantAssets } from "@repo/db/queries/get-actions/count-tenant-assets";
import {
  listHubMonthlyInServiceCounts,
  type HubMonthlyInServiceCount,
} from "@repo/db/queries/get-actions/list-hub-monthly-in-service-counts";
import { listHubsForTenant } from "@repo/db/queries/get-actions/list-hubs-for-tenant";
import { TenantHub } from "@repo/db/queries/get-actions/types";
import getCurrentUserProfile from "@repo/db/queries/user/get-current-user-profile";
import { createSupabaseServerClient } from "@repo/db/server";
import PageHeader from "@repo/ui/shared/page-layouts/pageHeader";
import PageShell from "@repo/ui/shared/page-layouts/pageShell";
import {
  listTenantAssetServiceCounts,
  TenantAssetServiceCount,
} from "@repo/db/queries/get-actions/list-tenant-asset-service-counts";

async function TenantDashboardPageContent({
  hubs,
  monthlyInServiceCounts,
  assetStatusCount,
}: {
  hubs: TenantHub[];
  monthlyInServiceCounts: HubMonthlyInServiceCount[];
  assetStatusCount: TenantAssetServiceCount[];
}) {
  return (
    <TenantDashboardStats
      hubs={hubs}
      monthlyInServiceCounts={monthlyInServiceCounts}
      assetServiceCount={assetStatusCount}
    />
  );
}

export default async function TenantDashboard() {
  const client = await createSupabaseServerClient();
  const user = await getCurrentUserProfile(client);
  const { tenantId, displayName, name } = user;

  if (tenantId === null) {
    await signOutAction();
    throw new Error("No tenant id");
  }

  const [assetCount, hubs, monthlyInServiceCounts, assetStatusCount] =
    await Promise.all([
      countTenantAssets(client, tenantId),
      listHubsForTenant(client, tenantId),
      listHubMonthlyInServiceCounts(client, tenantId, 6),
      listTenantAssetServiceCounts(client, tenantId),
    ]);

  const hubCount = hubs.length;

  return (
    <PageShell>
      <PageHeader
        title={`Welcome back, ${displayName ? displayName : name}.`}
        description={`You currently have ${assetCount} across ${hubCount} hubs. Below you can view a more detailed summary`}
      />
      <TenantDashboardPageContent
        hubs={hubs}
        monthlyInServiceCounts={monthlyInServiceCounts}
        assetStatusCount={assetStatusCount}
      />
    </PageShell>
  );
}
