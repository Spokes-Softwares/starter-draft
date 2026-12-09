import PageHeader from "@repo/ui/shared/page-layouts/pageHeader";
import PageShell from "@repo/ui/shared/page-layouts/pageShell";

function TenantMaintenancePageContent() {
  return <div>maintenance overview section here</div>;
}

export default function TenantMaintenancePage() {
  return (
    <PageShell>
      <PageHeader
        title="Maintenance"
        description="Manage your maintenance requirements"
      />
      <TenantMaintenancePageContent />
    </PageShell>
  );
}
