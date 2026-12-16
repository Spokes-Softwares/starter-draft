"use client";

import { Dispatch, SetStateAction, useState } from "react";
import ErrorHandling from "../../shared/error-alert/alert-error";
import { Button } from "../shadcn-ui/button/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../shadcn-ui/dialog";


/**
 * This exists because the UI package cannot pull the types directly from the app
 */
export type AssetDetailDeleteCopy = {
  title: string;
  description: string;
  fallbackError: string;
};

type DeleteError = string | { message: string } | null;

/* Matches the shape returned by the delete server actions, without the UI package depending on the db package. */
export type AssetDetailDeleteResult = {
  error?: DeleteError;
  data?: unknown;
};

export default function AssetDetailDeleteDialog({
  isOpen,
  setIsOpen,
  itemId,
  copy,
  onDelete,
}: {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  itemId: string;
  copy: AssetDetailDeleteCopy;
  onDelete: (id: string) => Promise<AssetDetailDeleteResult>;
}) {
  const [error, setError] = useState<DeleteError>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleDelete() {
    setError(null);
    setIsDeleting(true);
    try {
      const result = await onDelete(itemId);

      if (result.error) {
        setError(result.error);
        return;
      }

      if (!result.data) {
        setError(copy.fallbackError);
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
          <DialogTitle>{copy.title}</DialogTitle>
          <DialogDescription>{copy.description}</DialogDescription>
        </DialogHeader>
        <Button onClick={() => setIsOpen(false)} disabled={isDeleting}>
          Cancel
        </Button>
        <Button
          variant="destructive"
          onClick={handleDelete}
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
