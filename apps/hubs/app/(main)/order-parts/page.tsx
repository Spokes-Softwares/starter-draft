import PageHeader from "@repo/ui/shared/page-layouts/pageHeader";
import PageShell from "@repo/ui/shared/page-layouts/pageShell";

function OrderPartsPageContent() {
  return <div>Order parts page content here</div>;
}

export default async function OrderPartsPage() {
  return (
    <PageShell>
      <PageHeader title="Order parts Page" />
      <OrderPartsPageContent />
    </PageShell>
  );
}
