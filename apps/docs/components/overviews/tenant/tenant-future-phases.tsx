import { Heading } from "@repo/ui/components/shadcn-ui/heading";
import { OverviewTile } from "../overview-tile";
import AnimationFadeIn from "@repo/ui/shared/animations/fadein-animation";
import { futurePhasesData } from "./tenant-future-phases-data";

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
        <div className="grid sm:grid-cols-3 gap-4">
          {futurePhasesData.map((data, index) => (
            <AnimationFadeIn delay={500 + index * 100} key={data.key}>
              <OverviewTile title={data.title} data={data.data} />
            </AnimationFadeIn>
          ))}
        </div>
      </section>
    </section>
  );
}
