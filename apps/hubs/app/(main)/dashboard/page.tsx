import { createSupabaseServerClient } from "@repo/db/server";
import getCurrentUserProfile from "@repo/db/queries/user/get-current-user-profile";
import DashboardSection from "@/app/components/dashboard/dashboard-section";
import PageShell from "@repo/ui/shared/page-layouts/pageShell";
import PageHeader from "@repo/ui/shared/page-layouts/pageHeader";

function HubsDashboardContent() {
  return <DashboardSection />;
}

export default async function HubsDashboard() {
  const client = await createSupabaseServerClient();
  const profile = await getCurrentUserProfile(client);

  const { displayName, name } = profile;
  const nameToShow = displayName ? displayName : name;

  return (
    <PageShell>
      <PageHeader title={`Welcome Back, ${nameToShow}`} />
      <HubsDashboardContent />
    </PageShell>
  );
}

/* export type CurrentUserProfile = {
  name: string;
  email: string;
  avatarUrl?: string;
  phone?: string;
  displayName?: string;
  tenantId: string | null;
  id: string
}; */
