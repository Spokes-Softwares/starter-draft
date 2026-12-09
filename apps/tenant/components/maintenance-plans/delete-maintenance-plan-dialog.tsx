"use client";

import { deleteMaintenancePlan } from "@/actions/delete-maintenance-plan";
import { ErrorType } from "@repo/db/actions/types";
import { Button } from "@repo/ui/components/shadcn-ui/button/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@repo/ui/components/shadcn-ui/dialog";
import ErrorHandling from "@repo/ui/shared/error-alert/alert-error";
import { Dispatch, SetStateAction, useState } from "react";

export default function DeleteMaintenancePlanDialog({
  isOpen,
  setIsOpen,
  planId,
}: {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  planId: string;
}) {
  const [error, setError] = useState<ErrorType>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleDeletePlan(planId: string) {
    setError(null);
    setIsDeleting(true);
    try {
      const result = await deleteMaintenancePlan(planId);

      if (result.error) {
        setError(result.error);
        return;
      }

      if (!result.data) {
        setError("Unable to delete plan");
        return;
      }

      setIsOpen(false);
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        setError(null);
        setIsOpen(open);
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Are you sure you want to delete this plan?</DialogTitle>
          <DialogDescription>
            This is irreversible, once it is deleted you will not be able to get
            it back.
          </DialogDescription>
        </DialogHeader>
        <Button onClick={() => setIsOpen(false)} disabled={isDeleting}>
          Cancel
        </Button>
        <Button
          variant="destructive"
          onClick={() => handleDeletePlan(planId)}
          disabled={isDeleting}
        >
          {isDeleting ? "Deleting..." : "Confirm"}
        </Button>
        {error && (
          <ErrorHandling
            errorTitle="There was an error"
            errorDescription={typeof error === "string" ? error : error.message}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
