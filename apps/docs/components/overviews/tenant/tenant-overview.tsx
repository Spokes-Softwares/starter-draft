import { Heading } from "@repo/ui/components/shadcn-ui/heading";
import { OverviewTile } from "../overview-tile";
import AnimationFadeIn from "@repo/ui/shared/animations/fadein-animation";
import { tenantOverviewData } from "./tenant-overview-data";

export default function WhatIsTenantPortalSection() {
  return (
    <section className="grid gap-4">
      <Heading className="underline" variant="h3">
        What is the Tenant Portal?
      </Heading>

      <div className="grid gap-4">
        <p className="text-lg font-light">
          As there are different phases to this project, lets simply focus on
          the first phase here, the MVP of the project. For this, the tenant
          portal is designed for companies to manage their hubs and assets and
          view reports. These actions should include:
        </p>
        <div className="grid sm:grid-cols-3 gap-4">
          {tenantOverviewData.map((data, index) => (
            <AnimationFadeIn delay={500 + index * 100} key={data.title}>
              <OverviewTile title={data.title} data={data.data} />
            </AnimationFadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
