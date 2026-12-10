import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@repo/ui/components/shadcn-ui/field";
import {
  maintenancePlanMetadataSchema,
  newMaintenanceFormSchema,
  NewMaintenanceFormSchema,
} from "./create-maintenance-plan-schema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@repo/ui/components/shadcn-ui/input";
import { Textarea } from "@repo/ui/components/shadcn-ui/textarea";
import { Button } from "@repo/ui/components/shadcn-ui/button/button";
import { PlusIcon } from "lucide-react";
import { Dispatch, SetStateAction, useState } from "react";
import { createNewMaintenancePlanHandler } from "@/actions/create-new-maintenance-plan";
import { ErrorType } from "@repo/db/actions/types";
import ErrorHandling from "@repo/ui/shared/error-alert/alert-error";
import { TenantMaintenanceList } from "@repo/db/queries/get-actions/list-maintenance-plans";
import { updateExistingPlanHandler } from "@/actions/update-maintenance-plan";

export default function CreateNewMaintenancePlanForm({
  setIsOpen,
  isEditing,
  setIsEditing,
  resolvedPlan,
}: {
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  isEditing: boolean;
  setIsEditing: Dispatch<SetStateAction<boolean>>;
  resolvedPlan?: TenantMaintenanceList;
}) {
  const [error, setError] = useState<ErrorType>(null);
  const [success, setSuccess] = useState<boolean>(false);

  const planDescription = maintenancePlanMetadataSchema.safeParse(
    resolvedPlan?.metadata,
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NewMaintenanceFormSchema>({
    resolver: zodResolver(newMaintenanceFormSchema),
    defaultValues: {
      name: isEditing ? resolvedPlan?.maintenance_plan_name : "",
      metadata: {
        description: isEditing ? planDescription.data?.description : "",
        parts: isEditing ? planDescription.data?.parts : "",
        additionalInformation: isEditing
          ? planDescription.data?.additionalInformation
          : "",
        rrp: isEditing ? planDescription.data?.rrp : "",
        timeToComplete: isEditing ? planDescription.data?.timeToComplete : "",
        estimatedCost: isEditing ? planDescription.data?.estimatedCost : "",
      },
    },
  });

  async function handleCreateNewPlan(
    values: NewMaintenanceFormSchema,
    isEditing: boolean,
  ) {
    setError(null);
    setSuccess(false);

    if (isEditing && !resolvedPlan?.id) {
      setError(
        "There has been an error while editing this plan, please try again later.",
      );
      return;
    }

    const result = isEditing
      ? await updateExistingPlanHandler(values, resolvedPlan!.id)
      : await createNewMaintenancePlanHandler(values);

    if (result.error) {
      setError(result.error);
      return;
    }

    if (!result.data) {
      setError(result.error ?? "Unable to create plan");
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
        handleCreateNewPlan(values, isEditing),
      )}
      className="flex flex-col gap-6"
    >
      <FieldGroup className="grid gap-4">
        <Field data-invalid={!!errors.name}>
          <FieldLabel>Name of plan:</FieldLabel>
          <Input
            id="plan-name"
            type="text"
            aria-invalid={!!errors.name}
            {...register("name")}
          />
          <FieldError errors={[errors.name]} />
        </Field>
        <Field>
          <FieldLabel>Description of plan:</FieldLabel>
          <Textarea
            id="plan-description"
            aria-invalid={!!errors.metadata?.description}
            {...register("metadata.description")}
            placeholder="Please provide a description of this service plan"
          />
          <FieldError errors={[errors.metadata?.description]} />
        </Field>
        <Field>
          <FieldLabel>Parts Needed:</FieldLabel>
          <Textarea
            id="parts-needed"
            aria-invalid={!!errors.metadata?.parts}
            {...register("metadata.parts")}
            placeholder="Optional"
          />
          <FieldError errors={[errors.metadata?.parts]} />
        </Field>
        <div className="grid grid-cols-3 gap-4">
          <Field>
            <FieldLabel>Time to Complete:</FieldLabel>
            <Input
              id="time-to-complete"
              type="text"
              aria-invalid={!!errors.metadata?.timeToComplete}
              {...register("metadata.timeToComplete")}
              placeholder="e.g. 30-45 mins"
            />
            <FieldError errors={[errors.metadata?.timeToComplete]} />
          </Field>
          <Field>
            <FieldLabel>Estimated Cost:</FieldLabel>
            <Input
              id="estimated-cost"
              type="text"
              aria-invalid={!!errors.metadata?.estimatedCost}
              {...register("metadata.estimatedCost")}
              placeholder="e.g. £15"
            />
            <FieldError errors={[errors.metadata?.estimatedCost]} />
          </Field>
          <Field>
            <FieldLabel>RRP:</FieldLabel>
            <Input
              id="rrp"
              type="text"
              aria-invalid={!!errors.metadata?.rrp}
              {...register("metadata.rrp")}
              placeholder="e.g. £45"
            />
            <FieldError errors={[errors.metadata?.rrp]} />
          </Field>
        </div>
        <Field>
          <FieldLabel>Additional Info:</FieldLabel>
          <Textarea
            id="additional-information"
            aria-invalid={!!errors.metadata?.additionalInformation}
            {...register("metadata.additionalInformation")}
            placeholder="E.g. Tutorial Links"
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
      {success && <div>Successfully created</div>}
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
          {isEditing ? "Update Plan" : "Create Plan"}
        </Button>
      </div>
    </form>
  );
}
