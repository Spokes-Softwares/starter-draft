import { CardDescription, CardHeader, CardTitle } from "../shadcn-ui/card";
import { ChartHeading } from "./types";

export const ChartHeader = ({ heading }: { heading: ChartHeading }) => {
  const { title, description } = heading;

  return (
    <CardHeader className="items-center pb-0">
      {title && <CardTitle>{title}</CardTitle>}
      {description && <CardDescription>{description}</CardDescription>}
    </CardHeader>
  );
};
