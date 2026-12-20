import PageHeader from "@repo/ui/shared/page-layouts/pageHeader";
import PageShell from "@repo/ui/shared/page-layouts/pageShell";

function AssetsPageContent() {
  return <div>Assets page content here</div>;
}

export default async function AssetsPage() {
  return (
    <PageShell>
      <PageHeader title="Assets Page" />
      <AssetsPageContent />
    </PageShell>
  );
}
