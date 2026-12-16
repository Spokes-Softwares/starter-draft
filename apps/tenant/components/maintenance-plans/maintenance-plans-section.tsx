"use client";

import { deleteMaintenancePlan } from "@/actions/delete-maintenance-plan";
import { TenantMaintenanceList } from "@repo/db/queries/get-actions/list-maintenance-plans";
import AssetDetailSection, {
  AssetDetailCopy,
} from "@repo/ui/components/asset-details-sections/asset-detail-section";
import { EllipsisVertical } from "lucide-react";
import CreateNewMaintenancePlanForm from "../forms/create-maintenance-plan-form";
import { maintenancePlanMetadataSchema } from "../forms/create-maintenance-plan-schema";

const maintenancePlanCopy: AssetDetailCopy = {
  create: {
    title: "Create a new plan",
    description:
      "Use this space to create a new maintenance plan which will be visible to all of your hubs",
  },
  edit: {
    title: "Edit maintenance plan",
    description:
      "Update the details of this maintenance plan for all of your hubs.",
  },
  remove: {
    title: "Are you sure you want to delete this plan?",
    description:
      "This is irreversible, once it is deleted you will not be able to get it back.",
    fallbackError: "Unable to delete plan",
  },
  menu: {
    label: "Manage Plan",
    edit: "Edit Plan",
    remove: "Delete Plan",
  },
};

function getPlanMetadata(plan: TenantMaintenanceList) {
  return maintenancePlanMetadataSchema.safeParse(plan.metadata).data;
}

export default function MaintenancePlanSection({
  maintenancePlans,
}: {
  maintenancePlans: TenantMaintenanceList[];
}) {
  return (
    <AssetDetailSection
      heading="Your plans"
      description={
        <>
          Click on your below plan to check out the details. To edit the plan,
          click the
          <span>
            <EllipsisVertical size={14} />
          </span>
          icon.
        </>
      }
      items={maintenancePlans}
      emptyMessage="You have not created any maintenance plans yet. Click Create New to add your first one."
      copy={maintenancePlanCopy}
      renderItemTitle={(plan) => plan.maintenance_plan_name}
      getItemDescription={(plan) => getPlanMetadata(plan)?.description}
      getDetailRows={(plan) => {
        const metadata = getPlanMetadata(plan);
        return [
          { title: "Description", data: metadata?.description || "None" },
          { title: "Parts Needed", data: metadata?.parts || "None" },
          {
            title: "Additional Information",
            data: metadata?.additionalInformation || "None",
          },
          {
            title: "Estimated Time of completion",
            data: metadata?.timeToComplete || "None",
          },
          {
            title: "Estimated Cost of Work",
            data: metadata?.estimatedCost || "None",
          },
          { title: "RRP", data: metadata?.rrp || "None" },
        ];
      }}
      renderForm={({ selectedItem, ...formState }) => (
        <CreateNewMaintenancePlanForm
          {...formState}
          resolvedPlan={selectedItem}
        />
      )}
      onDelete={deleteMaintenancePlan}
    />
  );
}
