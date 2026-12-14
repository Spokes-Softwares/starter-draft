import PageHeader from "@repo/ui/shared/page-layouts/pageHeader";
import PageShell from "@repo/ui/shared/page-layouts/pageShell";

function AssetStatusContent() {
  return <div>maintenance overview section here</div>;
}

export default function AssetStatusPage() {
  return (
    <PageShell>
      <PageHeader
        title="Asset Status Management"
        description="Manage what status your assets are allowed to have. Some examples could be: Out of Service, Awaiting Parts and In Service."
      />
      <AssetStatusContent />
    </PageShell>
  );
}
