import {
  Card,
  CardContent,
  CardHeader,
} from "@repo/ui/components/shadcn-ui/card";
import { Heading } from "@repo/ui/components/shadcn-ui/heading";

export type OverviewCardContentData = {
  cardTitle: string;
  cardContent: React.ReactNode;
};

export const PhaseCards = ({
  cardTitle,
  cardContent,
}: OverviewCardContentData) => {
  return (
    <Card className={`${cardTitle === "Operations App" ? "col-span-2" : ""}`}>
      <CardHeader>
        <Heading variant="h4">{cardTitle}</Heading>
      </CardHeader>
      <CardContent>{cardContent}</CardContent>
    </Card>
  );
};
