import { createAssetTypeHandler } from "@/actions/create-asset-type";
import { updateAssetTypeHandler } from "@/actions/update-asset-type";
import { zodResolver } from "@hookform/resolvers/zod";
import { ErrorType } from "@repo/db/actions/types";
import { TenantAssetType } from "@repo/db/queries/get-actions/list-asset-types-for-tenant";
import { Button } from "@repo/ui/components/shadcn-ui/button/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@repo/ui/components/shadcn-ui/field";
import { Input } from "@repo/ui/components/shadcn-ui/input";
import { Textarea } from "@repo/ui/components/shadcn-ui/textarea";
import ErrorHandling from "@repo/ui/shared/error-alert/alert-error";
import { PlusIcon } from "lucide-react";
import { Dispatch, SetStateAction, useState } from "react";
import { useForm } from "react-hook-form";
import {
  assetTypeMetadataSchema,
  newAssetTypeFormSchema,
  NewAssetTypeFormSchema,
} from "./create-asset-type-schema";

export default function CreateAssetTypeForm({
  setIsOpen,
  isEditing,
  setIsEditing,
  resolvedAssetType,
}: {
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  isEditing: boolean;
  setIsEditing: Dispatch<SetStateAction<boolean>>;
  resolvedAssetType?: TenantAssetType;
}) {
  const [error, setError] = useState<ErrorType>(null);
  const [success, setSuccess] = useState<boolean>(false);

  /* Asset types created before this page existed have no metadata, so the parse can fail.
   In that case the fields simply start empty. */
  const assetTypeMetadata = assetTypeMetadataSchema.safeParse(
    resolvedAssetType?.metadata,
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NewAssetTypeFormSchema>({
    resolver: zodResolver(newAssetTypeFormSchema),
    defaultValues: {
      name: isEditing ? (resolvedAssetType?.asset_type ?? "") : "",
      metadata: {
        description: isEditing
          ? (assetTypeMetadata.data?.description ?? "")
          : "",
        additionalInformation: isEditing
          ? (assetTypeMetadata.data?.additionalInformation ?? "")
          : "",
      },
    },
  });

  async function handleSubmitAssetType(
    values: NewAssetTypeFormSchema,
    editing: boolean,
  ) {
    setError(null);
    setSuccess(false);

    if (editing && !resolvedAssetType?.id) {
      setError(
        "There has been an error while editing this asset type, please try again later.",
      );
      return;
    }

    const result = editing
      ? await updateAssetTypeHandler(values, resolvedAssetType!.id)
      : await createAssetTypeHandler(values);

    if (result.error) {
      setError(result.error);
      return;
    }

    if (!result.data) {
      setError(result.error ?? "Unable to save asset type");
      return;
    }

    setSuccess(true);
    setIsOpen(false);
    setIsEditing(false);
    reset();
  }

  return (
    <form
      onSubmit={handleSubmit((values) =>
        handleSubmitAssetType(values, isEditing),
      )}
      className="flex flex-col gap-6"
    >
      <FieldGroup className="grid gap-4">
        <Field data-invalid={!!errors.name}>
          <FieldLabel>Name of asset type:</FieldLabel>
          <Input
            id="asset-type-name"
            type="text"
            aria-invalid={!!errors.name}
            placeholder="e.g. Road Bike"
            {...register("name")}
          />
          <FieldError errors={[errors.name]} />
        </Field>
        <Field data-invalid={!!errors.metadata?.description}>
          <FieldLabel>Description:</FieldLabel>
          <Textarea
            id="asset-type-description"
            aria-invalid={!!errors.metadata?.description}
            {...register("metadata.description")}
            placeholder="Please provide a description of this asset type"
          />
          <FieldError errors={[errors.metadata?.description]} />
        </Field>
        <Field>
          <FieldLabel>Additional Info:</FieldLabel>
          <Textarea
            id="asset-type-additional-information"
            aria-invalid={!!errors.metadata?.additionalInformation}
            {...register("metadata.additionalInformation")}
            placeholder="Optional"
          />
          <FieldError errors={[errors.metadata?.additionalInformation]} />
        </Field>
      </FieldGroup>
      {error && (
        <ErrorHandling
          errorTitle="There was an error"
          errorDescription={typeof error === "string" ? error : error.message}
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
          {isEditing ? "Update Asset Type" : "Create Asset Type"}
        </Button>
      </div>
    </form>
  );
}
