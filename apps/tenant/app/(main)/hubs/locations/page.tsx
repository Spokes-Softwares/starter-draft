import PageHeader from "@repo/ui/shared/page-layouts/pageHeader";
import PageShell from "@repo/ui/shared/page-layouts/pageShell";

function HubLocationsContent() {
  return <section>Locations of each hub will go here</section>;
}

export default function HubLocationsPage() {
  return (
    <PageShell>
      <PageHeader title="Hub Locations" />
      <HubLocationsContent />
    </PageShell>
  );
}
