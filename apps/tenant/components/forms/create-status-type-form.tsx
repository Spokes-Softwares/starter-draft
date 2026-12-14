import { createStatusTypeHandler } from "@/actions/create-status-type";
import { updateStatusTypeHandler } from "@/actions/update-status-type";
import { zodResolver } from "@hookform/resolvers/zod";
import { ErrorType } from "@repo/db/actions/types";
import { AssetServiceStatusList } from "@repo/db/queries/get-actions/types";
import { Button } from "@repo/ui/components/shadcn-ui/button/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@repo/ui/components/shadcn-ui/field";
import { Input } from "@repo/ui/components/shadcn-ui/input";
import { Textarea } from "@repo/ui/components/shadcn-ui/textarea";
import { cn } from "@repo/ui/lib/utils";
import ErrorHandling from "@repo/ui/shared/error-alert/alert-error";
import { PlusIcon } from "lucide-react";
import { Dispatch, SetStateAction, useState } from "react";
import { useForm } from "react-hook-form";
import {
  newStatusTypeFormSchema,
  NewStatusTypeFormSchema,
  STATUS_COLOURS,
  statusColourKeys,
  statusTypeMetadataSchema,
} from "./create-status-type-schema";

export default function CreateStatusTypeForm({
  setIsOpen,
  isEditing,
  setIsEditing,
  resolvedStatus,
}: {
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  isEditing: boolean;
  setIsEditing: Dispatch<SetStateAction<boolean>>;
  resolvedStatus?: AssetServiceStatusList;
}) {
  const [error, setError] = useState<ErrorType>(null);
  const [success, setSuccess] = useState<boolean>(false);

  const statusMetadata = statusTypeMetadataSchema.safeParse(
    resolvedStatus?.metadata,
  );

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<NewStatusTypeFormSchema>({
    resolver: zodResolver(newStatusTypeFormSchema),
    defaultValues: {
      name: isEditing ? resolvedStatus?.service_name : "",
      metadata: {
        description: isEditing ? statusMetadata.data?.description : "",
        additionalInformation: isEditing
          ? statusMetadata.data?.additionalInformation
          : "",
        colour: isEditing ? (statusMetadata.data?.colour ?? "slate") : "slate",
      },
    },
  });

  const selectedColour = watch("metadata.colour") ?? "slate";

  async function handleSubmitStatus(
    values: NewStatusTypeFormSchema,
    editing: boolean,
  ) {
    setError(null);
    setSuccess(false);

    if (editing && !resolvedStatus?.id) {
      setError(
        "There has been an error while editing this status, please try again later.",
      );
      return;
    }

    const result = editing
      ? await updateStatusTypeHandler(values, resolvedStatus!.id)
      : await createStatusTypeHandler(values);

    if (result.error) {
      setError(result.error);
      return;
    }

    if (!result.data) {
      setError(result.error ?? "Unable to save status type");
      return;
    }

    setSuccess(true);
    setIsOpen(false);
    setIsEditing(false);
    reset();
  }

  return (
    <form
      onSubmit={handleSubmit((values) => handleSubmitStatus(values, isEditing))}
      className="flex flex-col gap-6"
    >
      <FieldGroup className="grid gap-4">
        <Field data-invalid={!!errors.name}>
          <FieldLabel>Name of status:</FieldLabel>
          <Input
            id="status-name"
            type="text"
            aria-invalid={!!errors.name}
            placeholder="e.g. Out of Service"
            {...register("name")}
          />
          <FieldError errors={[errors.name]} />
        </Field>
        <Field>
          <FieldLabel>Description:</FieldLabel>
          <Textarea
            id="status-description"
            aria-invalid={!!errors.metadata?.description}
            {...register("metadata.description")}
            placeholder="Please provide a description of when this status should be used"
          />
          <FieldError errors={[errors.metadata?.description]} />
        </Field>
        <Field>
          <FieldLabel>Additional Info:</FieldLabel>
          <Textarea
            id="status-additional-information"
            aria-invalid={!!errors.metadata?.additionalInformation}
            {...register("metadata.additionalInformation")}
            placeholder="Optional"
          />
          <FieldError errors={[errors.metadata?.additionalInformation]} />
        </Field>
        <Field>
          <FieldLabel>Colour:</FieldLabel>
          <div className="flex flex-wrap gap-2">
            {statusColourKeys.map((key) => {
              const value = STATUS_COLOURS[key];
              return (
                <button
                  key={key}
                  type="button"
                  title={value.label}
                  aria-label={value.label}
                  aria-pressed={selectedColour === key}
                  onClick={() =>
                    setValue("metadata.colour", key, { shouldDirty: true })
                  }
                  className={cn(
                    "size-7 rounded-full transition-transform cursor-pointer",
                    value.dot,
                    selectedColour === key
                      ? "ring-2 ring-offset-2 ring-foreground scale-110"
                      : "opacity-80 hover:opacity-100",
                  )}
                />
              );
            })}
          </div>
          <FieldError errors={[errors.metadata?.colour]} />
        </Field>
      </FieldGroup>
      {error && (
        <ErrorHandling
          errorTitle="There was an error"

const errorDescription = typeof error === "string" ? error : error.message

          errorDescription={errorDescription}
        />
      )}
      {success && <div>Successfully saved</div>}
      <div className="flex items-center">
        <Button
          type="button"
          onClick={() => {
            setIsOpen(false);
            setIsEditing(false);
          }}
          variant="destructive"
        >
          Cancel
        </Button>

        <Button
          type="submit"
          className="w-fit ml-auto col-span-2"
          disabled={isSubmitting}
        >
          <PlusIcon />
          {isEditing ? "Update Status" : "Create Status"}
        </Button>
      </div>
    </form>
  );
}
