import AnimationFadeIn from "@/components/animation";
import TenantFuturePhases from "@/components/overviews/tenant/tenant-future-phases";
import WhatIsTenantPortalSection from "@/components/overviews/tenant/tenant-overview";
import PageHeader from "@repo/ui/shared/page-layouts/pageHeader";
import PageShell from "@repo/ui/shared/page-layouts/pageShell";


function TenantPortalOverviewContent() {
  return (
    <div className="grid gap-4">
      <AnimationFadeIn>
        <WhatIsTenantPortalSection />
      </AnimationFadeIn>
      <AnimationFadeIn>
        <TenantFuturePhases />
      </AnimationFadeIn>
    </div>
  );
}

export default function TenantPortalOverview() {
  return (
    <PageShell>
      <PageHeader
        title="Tenant Portal Documentation"
        description="Below are the detals of the tenant portal, how it works, what it does and more."
      />
      <TenantPortalOverviewContent />
    </PageShell>
  );
}
