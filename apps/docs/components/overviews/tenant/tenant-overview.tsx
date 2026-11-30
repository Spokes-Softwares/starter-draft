import {
  Card,
  CardContent,
  CardHeader,
} from "@repo/ui/components/shadcn-ui/card";
import { Heading } from "@repo/ui/components/shadcn-ui/heading";
import { OverviewTile } from "../ovwerview-tile";
import AnimationFadeIn from "@/components/animation";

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
        <div className="grid grid-cols-3 gap-4">
          <AnimationFadeIn delay={500}>
            <OverviewTile
              title="Hub Management"
              data={[
                "Create and manage new hubs",
                "Handle user and admin sign up",
                "View details on hub locations live",
              ]}
            />
          </AnimationFadeIn>
          <AnimationFadeIn delay={600}>
            <OverviewTile
              title="Asset Management"
              data={[
                "Bulk or single onboard assets",
                "Check status' of assets",
              ]}
            />
          </AnimationFadeIn>
          <AnimationFadeIn delay={700}>
            <OverviewTile
              title="Data Management"
              data={[
                "Create and manage new hubs",
                "Handle user and admin sign up",
              ]}
            />
          </AnimationFadeIn>
        </div>
      </div>
    </section>
  );
}
