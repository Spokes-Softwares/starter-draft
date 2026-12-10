"use client";

import { AssetServiceStatusList } from "@repo/db/queries/get-actions/types";
import { Badge } from "@repo/ui/components/shadcn-ui/badge";
import { Button } from "@repo/ui/components/shadcn-ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@repo/ui/components/shadcn-ui/card";
import { Heading } from "@repo/ui/components/shadcn-ui/heading";
import { cn } from "@repo/ui/lib/utils";
import { EllipsisVertical } from "lucide-react";
import { useState } from "react";
import {
  STATUS_COLOURS,
  statusTypeMetadataSchema,
} from "../forms/create-status-type-schema";
import CreateStatusTypeDialog from "./create-status-type-dialog";
import ManageStatusTypeDropdown from "./manage-status-type-dropdown";
import AnimationFadeIn from "@repo/ui/shared/animations/fadein-animation";

export default function StatusTypesSection({
  statusTypes,
}: {
  statusTypes: AssetServiceStatusList[];
}) {
  const [selectedStatusId, setSelectedStatusId] = useState(statusTypes[0]?.id);
  const [isEditing, setIsEditing] = useState(false);

  const resolvedStatus =
    statusTypes.find((status) => status.id === selectedStatusId) ??
    statusTypes[0];

  const statusMetadata = statusTypeMetadataSchema.safeParse(
    resolvedStatus?.metadata,
  );
  const resolvedColour =
    STATUS_COLOURS[statusMetadata.data?.colour ?? "slate"];

  const detailInformation = [
    {
      title: "Description",
      data: statusMetadata.data?.description || "None",
    },
    {
      title: "Additional Information",
      data: statusMetadata.data?.additionalInformation || "None",
    },
  ];

  return (
    <section>
      <Card>
        <CardHeader className="flex">
          <div>
            <Heading variant="h3">Your status types</Heading>
            <CardDescription className="flex items-center">
              Click on a status below to check out the details. To edit or
              delete a status, click the
              <span>
                <EllipsisVertical size={14} />
              </span>
              icon.
            </CardDescription>
          </div>
          <CreateStatusTypeDialog
            isEditing={isEditing}
            setIsEditing={setIsEditing}
            resolvedStatus={resolvedStatus}
          />
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-4 border rounded-xl p-4 scroll-auto h-150 overflow-auto max-h-[400px]">
            {statusTypes.map((status, index) => {
              const parsedMetadata = statusTypeMetadataSchema.safeParse(
                status.metadata,
              );
              const colour =
                STATUS_COLOURS[parsedMetadata.data?.colour ?? "slate"];
              return (
                <AnimationFadeIn key={status.id} delay={100 + index * 100}>
                  <Button
                    onClick={() => setSelectedStatusId(status.id)}
                    className="p-4 flex flex-col items-start h-fit w-full dark:hover:bg-muted-foreground/20 gap-0"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={cn(
                          "size-2.5 rounded-full shrink-0",
                          colour.dot,
                        )}
                      />
                      <p className="font-bold capitalize">
                        {status.service_name}
                      </p>
                    </div>
                    <p className="font-light">
                      {parsedMetadata.data?.description}
                    </p>
                  </Button>
                </AnimationFadeIn>
              );
            })}
          </div>

          {resolvedStatus && (
            <div className="flex flex-col gap-2 border rounded-xl p-4 relative">
              <ManageStatusTypeDropdown
                statusId={resolvedStatus.id}
                setIsEditing={setIsEditing}
              />
                <Badge
                  variant="outline"
                  className={cn("gap-1.5 capitalize", resolvedColour.badge)}
                >
                  <span
                    className={cn("size-2 rounded-full", resolvedColour.dot)}
                  />
                  {resolvedStatus.service_name}
                </Badge>
              {detailInformation.map((item) => (
                <div className="grid" key={item.title}>
                  <p className="text-lg underline">{item.title}</p>
                  <p className="font-light">{item.data}</p>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </section>
  );
}
