import getCurrentUserProfile from "@repo/db/queries/user/get-current-user-profile";
import { createSupabaseServerClient } from "@repo/db/server";
import PageHeader from "@repo/ui/shared/page-layouts/pageHeader";
import PageShell from "@repo/ui/shared/page-layouts/pageShell";
import {
  listMaintenancePlansForTenant,
  TenantMaintenanceList,
} from "@repo/db/queries/get-actions/list-maintenance-plans";
import signOutAction from "@repo/db/actions/sign-out-action";

import MaintenancePlanSection from "@/components/maintenance-plans/maintenance-plans-section";

function MaintenancePlansContent({
  maintenancePlans,
}: {
  maintenancePlans: TenantMaintenanceList[];
}) {
  return <MaintenancePlanSection maintenancePlans={maintenancePlans} />;
}

export default async function MaintenancePlanPage() {
  const client = await createSupabaseServerClient();
  const user = await getCurrentUserProfile(client);
  const { tenantId } = user;

  if (tenantId === null) {
    await signOutAction();
    throw new Error("No tenant id");
  }

  const maintenancePlans = await listMaintenancePlansForTenant(
    client,
    tenantId,
  );

  return (
    <PageShell>
      <PageHeader
        title="Maintenance Plans"
        description="Manage your maintenance plans."
      />
      <MaintenancePlansContent maintenancePlans={maintenancePlans} />
    </PageShell>
  );
}
