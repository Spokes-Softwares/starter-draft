import {
  Card,
  CardContent,
  CardHeader,
} from "@repo/ui/components/shadcn-ui/card";
import { Heading } from "@repo/ui/components/shadcn-ui/heading";
import { cn } from "@repo/ui/lib/utils";

export type tileProps = {
  title: string;
  data: string[];
  key?: string;
  className?: string;
};

export const OverviewTile = ({
  title,
  data,
  className,
}: tileProps): React.ReactElement => {
  return (
    <Card className={cn("h-full text-center", className)}>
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
