import {
  Card,
  CardContent,
  CardHeader,
} from "@repo/ui/components/shadcn-ui/card";
import { Heading } from "@repo/ui/components/shadcn-ui/heading";

export default function WhatIsTenantPortalSection() {
    
  type tileProps = {
    title: string;
    data: string[];
  };

  const OverviewTile = ({ title, data }: tileProps): React.ReactElement => {
    return (
      <Card className="text-center">
        <CardHeader>
          <Heading variant="h4">{title}</Heading>
        </CardHeader>
        <CardContent>
          <ul className="list-disc list-inside">
            {data.map((text, index) => (
              <li key={index}>{text}</li>
            ))}
          </ul>
        </CardContent>
      </Card>
    );
  };


  return (
    <Card className="grid gap-4">
      <CardHeader>
        <Heading className="underline" variant="h3">
          What is the Tenant Portal?
        </Heading>
      </CardHeader>

      <CardContent className="grid gap-4">
        <p className="text-lg font-light">
          As there are different phases to this project, lets simply focus on
          the first phase here, the MVP of the project. For this, the tenant
          portal is designed for companies to manage their hubs and assets and
          view reports. These actions should include:
        </p>
        <div className="grid grid-cols-3 gap-4">
          <OverviewTile
            title="Hub Management"
            data={[
              "Create and manage new hubs",
              "Handle user and admin sign up",
              "View details on hub locations live",
            ]}
          />
          <OverviewTile
            title="Asset Management"
            data={["Bulk or single onboard assets", "Check status' of assets"]}
          />
          <OverviewTile
            title="Data Management"
            data={[
              "Create and manage new hubs",
              "Handle user and admin sign up",
            ]}
          />
        </div>
      </CardContent>
    </Card>
  );
}
