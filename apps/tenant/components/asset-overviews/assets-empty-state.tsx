import { Button } from "@repo/ui/components/shadcn-ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@repo/ui/components/shadcn-ui/empty";
import { Bike } from "lucide-react";
import Link from "next/link";

export function AssetsEmptyState() {
  return (
    <Empty className="border">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Bike />
        </EmptyMedia>
        <EmptyTitle>No assets yet</EmptyTitle>
        <EmptyDescription>
          You have not uploaded any assets for this tenant. Upload a list to
          start tracking hubs, types and service status.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button render={<Link href="/assets/onboard" />} nativeButton={false}>
          Upload assets
        </Button>
      </EmptyContent>
    </Empty>
  );
}

export function AssetsNoMatchesState() {
  return (
    <Empty className="border">
      <EmptyHeader>
        <EmptyTitle>No assets match these filters</EmptyTitle>
        <EmptyDescription>
          Try a different hub, status or type, or clear the filters to see all
          assets again.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button
          render={<Link href="/assets">Clear filters</Link>}
          nativeButton={false}
        ></Button>
      </EmptyContent>
    </Empty>
  );
}
