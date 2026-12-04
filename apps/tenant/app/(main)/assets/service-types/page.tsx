import PageHeader from "@repo/ui/shared/page-layouts/pageHeader";
import PageShell from "@repo/ui/shared/page-layouts/pageShell";

function AssetServiceTypesContent() {
  return (
    <div>
      This is where we can manage all of the service types across the whole
      tenant
    </div>
  );
}

export default function AssetServiceTypesPage() {
  return (
    <PageShell>
      <PageHeader
        title="Services"
        description="Manage the types of services your hubs can choose from"
      />
      <AssetServiceTypesContent />
    </PageShell>
  );
}
