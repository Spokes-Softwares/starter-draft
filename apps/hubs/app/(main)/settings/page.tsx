import PageHeader from "@repo/ui/shared/page-layouts/pageHeader";
import PageShell from "@repo/ui/shared/page-layouts/pageShell";

function SettingsPageContent() {
  return <div>Settings page content here</div>;
}

export default async function SettingsPage() {
  return (
    <PageShell>
      <PageHeader title="Settings Page" />
      <SettingsPageContent />
    </PageShell>
  );
}
