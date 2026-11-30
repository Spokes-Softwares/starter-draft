import {
  Card,
  CardContent,
  CardHeader,
} from "@repo/ui/components/shadcn-ui/card";
import { Heading } from "@repo/ui/components/shadcn-ui/heading";

export default function TenantFuturePhases() {
  return (
    <Card className="grid gap-4">
      <CardHeader>
        <Heading variant="h3" className="underline">
          Future Tenant Portal Phases - Phase Two
        </Heading>
      </CardHeader>
      <CardContent className="grid gap-4 text-lg font-light">
        <p>
          Phase one will simply be the MVP for clients to add and manage their
          assets and hubs. Phase two will deliver better communication within
          their scope, live chat between hubs and their respective tenants.
          Things to expect:
        </p>
        <ul className="list-disc list-inside  grid gap-2 w-2/3">
          <li>
            Improved Communication using live chat: Using the Supabase live chat
            feature, we can dramatically improve the comminucation between users
            within their own scope. Tenants will be able to talk to their hubs
            to manage stock, get updates and generally say hello!
          </li>
          <li>
            Report feature: As stocks go up, assets go in and out of service,
            some reports may need to be live updated and downloaded. We can use
            Inngest here to manage background tasks creating the reports. We can
            use CRON to manage the timings of report creations and availability.
            Tenants should be able to create their own timings for when their
            reports are available.
          </li>
        </ul>
        <Heading variant="h4" className="underline">
          Phase three and onwards
        </Heading>
        <p>
          Things to expect for future phases once initial phases have been
          completed and the appropriate research has taken place:
        </p>
        <ul className="list-disc list-inside">
          <li>Ordering parts</li>
          <li>Part fitting tutorials</li>
          <li>Improved stock management</li>
          <li>AI integration</li>
        </ul>
      </CardContent>
    </Card>
  );
}
