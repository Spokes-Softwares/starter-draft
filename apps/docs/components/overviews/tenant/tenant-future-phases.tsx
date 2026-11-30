import {
  Card,
  CardContent,
  CardHeader,
} from "@repo/ui/components/shadcn-ui/card";
import { Heading } from "@repo/ui/components/shadcn-ui/heading";
import { OverviewTile } from "../ovwerview-tile";
import AnimationFadeIn from "@/components/animation";

export default function TenantFuturePhases() {
  return (
    <section className="grid gap-4">
      <Heading variant="h3" className="underline">
        Future Tenant Portal Phases - Phase Two
      </Heading>
      <section className="grid gap-4 text-lg font-light">
        <p>
          Phase one will simply be the MVP for clients to add and manage their
          assets and hubs. Phase two will deliver better communication within
          their scope, live chat between hubs and their respective tenants.
          Things to expect:
        </p>
        <div className="grid grid-cols-3 gap-4">
          <AnimationFadeIn delay={500}>
            <OverviewTile
              title="Improved communication"
              data={[
                "Live chat using Supabase Live Chat feature",
                "Improved Stock Management",
              ]}
            />
          </AnimationFadeIn>
          <AnimationFadeIn delay={600}>
            <OverviewTile
              title="Reports"
              data={[
                "Using CRON for timed monthly, weekely etc reports",
                "Adjustable by clients",
                "Inngest for creation in the background",
              ]}
            />
          </AnimationFadeIn>
          <AnimationFadeIn delay={700}>
            <OverviewTile
              title="Ordering parts"
              data={[
                "Merging with 3rd party resources for part ordering + invoices",
                "Stripe or equivalent",
                "Report creation for parts + stock",
              ]}
            />
          </AnimationFadeIn>
          <AnimationFadeIn delay={500}>
            <OverviewTile
              title="Parts and Fitting"
              data={["Tutorials on part fittings"]}
            />
          </AnimationFadeIn>
          <AnimationFadeIn delay={600}>
            <OverviewTile
              title="Stock Management"
              data={[
                "Either create or create a stock management platform",
                "Integrate platform",
                "Develop platform",
              ]}
            />
          </AnimationFadeIn>
          <AnimationFadeIn delay={700}>
            <OverviewTile
              title="AI Integration"
              data={["Using AI to help with questions for parts and tutorials"]}
            />
          </AnimationFadeIn>
        </div>
      </section>
    </section>
  );
}
