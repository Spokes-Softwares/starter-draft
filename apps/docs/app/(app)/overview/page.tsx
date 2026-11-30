"use client";

import PageHeader from "@repo/ui/shared/page-layouts/pageHeader";
import PageShell from "@repo/ui/shared/page-layouts/pageShell";
import ProjectOverview from "@/components/overviews/app/project-overview";
import DevelopmentOverview from "@/components/overviews/app/development-overview";
import TechnologiesOverview from "@/components/overviews/app/technologies-overview";



export default function OverviewPage() {
  return (
    <PageShell>
      <PageHeader
        title="Welcome to Spokes"
        description="  This documentation portal is a constant work in progress and is updated
        as the project develops."
      />

      <ProjectOverview />
      <DevelopmentOverview />
      <TechnologiesOverview />
    </PageShell>
  );
}
