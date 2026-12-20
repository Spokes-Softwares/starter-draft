import PageHeader from "@repo/ui/shared/page-layouts/pageHeader";
import PageShell from "@repo/ui/shared/page-layouts/pageShell";

function MaintenancePageContent() {
  return <div>maintenance page content here</div>;
}

export default async function MaintenancePage() {
  return (
    <PageShell>
      <PageHeader title="Maintenance Page" />
      <MaintenancePageContent />
    </PageShell>
  );
}
