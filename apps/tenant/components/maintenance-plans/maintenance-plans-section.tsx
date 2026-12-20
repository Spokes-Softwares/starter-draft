"use client";

import { TenantMaintenanceList } from "@repo/db/queries/get-actions/list-maintenance-plans";
import { Button } from "@repo/ui/components/shadcn-ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@repo/ui/components/shadcn-ui/card";
import AnimationFadeIn from "@repo/ui/shared/animations/fadein-animation";

import { Heading } from "@repo/ui/components/shadcn-ui/heading";
import { useState } from "react";
import { maintenancePlanMetadataSchema } from "../forms/create-maintenance-plan-schema";
import CreateMaintenancePlanDialog from "./create-maintenance-plan-dialog";
import ManagePlanDropdown from "./manage-maintenance-plans-dropdown";
import { EllipsisVertical } from "lucide-react";

export default function MaintenancePlanSection({
  maintenancePlans,
}: {
  maintenancePlans: TenantMaintenanceList[];
}) {
  const [selectedPlanId, setSelectedPlanId] = useState(maintenancePlans[0]?.id);
  const [isEditing, setIsEditing] = useState(false);

  const resolvedPlan =
    maintenancePlans.find((plan) => plan.id === selectedPlanId) ??
    maintenancePlans[0];

  const planDescription = maintenancePlanMetadataSchema.safeParse(
    resolvedPlan?.metadata,
  );

  if (!planDescription.data) {
    return "There has been an error retrieving the plan details, please refresh and try again";
  }
  const {
    description,
    parts,
    timeToComplete,
    estimatedCost,
    rrp,
    additionalInformation,
  } = planDescription.data;

  const descriptionInformation = [
    { title: "Description", data: description },
    { title: "Parts Needed", data: parts || "None" },
    {
      title: "Additional Information",
      data: additionalInformation || "None",
    },
    {
      title: "Estimated Time of completion",
      data: timeToComplete || "None",
    },
    {
      title: "Estimated Cost of Work",
      data: estimatedCost || "None",
    },
    {
      title: "RRP",
      data: rrp || "None",
    },
  ];

  return (
    <section>
      <Card>
        <CardHeader className="flex">
          <div>
            <Heading variant="h3">Your plans</Heading>
            <CardDescription className="flex items-center">
              Click on your below plan to check out the details. To edit the
              plan, click the
              <span>
                <EllipsisVertical size={14} />
              </span>
              icon.
            </CardDescription>
          </div>
          <CreateMaintenancePlanDialog
            isEditing={isEditing}
            setIsEditing={setIsEditing}
            resolvedPlan={resolvedPlan}
          />
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-4 border rounded-xl p-4 scroll-auto overflow-auto max-h-[400px]">
            {maintenancePlans.map((plan, index) => {
              const selectedPlanDescription =
                maintenancePlanMetadataSchema.safeParse(plan.metadata);
              return (
                <AnimationFadeIn key={plan.id} delay={100 + index * 100}>
                  <Button
                    onClick={() => setSelectedPlanId(plan.id)}
                    className="p-4 flex flex-col items-start h-fit w-full dark:hover:bg-muted-foreground/20 gap-0"
                  >
                    <p className="font-bold">{plan.maintenance_plan_name} </p>
                    <p className="font-light">
                      {selectedPlanDescription.data?.description}
                    </p>
                  </Button>
                </AnimationFadeIn>
              );
            })}
          </div>

          {resolvedPlan && (
            <div className="flex flex-col gap-2 border rounded-xl p-4 relative scroll-auto overflow-auto max-h-[400px]">
              <ManagePlanDropdown
                planId={resolvedPlan.id}
                setIsEditing={setIsEditing}
              />
              {descriptionInformation.map((item) => (
                <div className="grid" key={item.title}>
                  <p className="text-lg underline">{item.title}</p>
                  <p>{item.data}</p>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </section>
  );
}
