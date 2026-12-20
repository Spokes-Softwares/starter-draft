import PageHeader from "@repo/ui/shared/page-layouts/pageHeader";
import PageShell from "@repo/ui/shared/page-layouts/pageShell";

function TenantDemoPageContent() {
  return <div>Demo content currently in progress</div>;
}

export default function TenantDemoPage() {
  return (
    <PageShell>
      <PageHeader
        title="Demo Access"
        description="If you would like to take a look at some of the features of the tenant portal,
        you can use the below credentials to see a limited view of what could be available."
      />
      <TenantDemoPageContent />
    </PageShell>
  );
}
