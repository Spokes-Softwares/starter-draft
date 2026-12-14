import { Button } from "@repo/ui/components/shadcn-ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@repo/ui/components/shadcn-ui/dialog";
import { Plus } from "lucide-react";
import CreateNewMaintenancePlanForm from "../forms/create-maintenance-plan-form";
import { Dispatch, SetStateAction, useState } from "react";
import { TenantMaintenanceList } from "@repo/db/queries/get-actions/list-maintenance-plans";

export default function CreateMaintenancePlanDialog({
  isEditing,
  setIsEditing,
  resolvedPlan,
}: {
  isEditing: boolean;
  setIsEditing: Dispatch<SetStateAction<boolean>>;
  resolvedPlan?: TenantMaintenanceList;
}) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <Dialog
      open={isOpen || isEditing}
      onOpenChange={(open) => {
        setIsOpen(open);
        if (!open) {
          setIsEditing(false);
        }
      }}
    >
      {" "}
      <DialogTrigger
        render={
          <Button className="ml-auto" onClick={() => setIsOpen(true)}>
            <Plus />
            Create New
          </Button>
        }
      />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {isEditing ? "Edit maintenance plan" : "Create a new plan"}
          </DialogTitle>
          <DialogDescription>
            {isEditing
              ? "Update the details of this maintenance plan for all of your hubs."
              : "Use this space to create a new maintenance plan which will be visible to all of your hubs"}
          </DialogDescription>
        </DialogHeader>
        <CreateNewMaintenancePlanForm
          key={`${isEditing}-${resolvedPlan?.id ?? "new"}`}
          setIsOpen={setIsOpen}
          isEditing={isEditing}
          setIsEditing={setIsEditing}
          resolvedPlan={resolvedPlan}
        />
      </DialogContent>
    </Dialog>
  );
}
