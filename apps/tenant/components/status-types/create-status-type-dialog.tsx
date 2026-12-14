"use client";

import { AssetServiceStatusList } from "@repo/db/queries/get-actions/types";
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
import { Dispatch, SetStateAction, useState } from "react";
import CreateStatusTypeForm from "../forms/create-status-type-form";

export default function CreateStatusTypeDialog({
  isEditing,
  setIsEditing,
  resolvedStatus,
}: {
  isEditing: boolean;
  setIsEditing: Dispatch<SetStateAction<boolean>>;
  resolvedStatus?: AssetServiceStatusList;
}) {
  const [isOpen, setIsOpen] = useState(false);

  const editingDescription = isEditing
    ? "Update the details of this status type for all of your hubs."
    : "Use this space to create a new asset status type which will be available across all of your hubs.";

  const editOrCreateText = isEditing
    ? "Edit status type"
    : "Create a new status type";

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
          <DialogTitle>{editOrCreateText}</DialogTitle>
          <DialogDescription>{editingDescription}</DialogDescription>
        </DialogHeader>
        <CreateStatusTypeForm
          key={`${isEditing}-${resolvedStatus?.id ?? "new"}`}
          setIsOpen={setIsOpen}
          isEditing={isEditing}
          setIsEditing={setIsEditing}
          resolvedStatus={resolvedStatus}
        />
      </DialogContent>
    </Dialog>
  );
}
