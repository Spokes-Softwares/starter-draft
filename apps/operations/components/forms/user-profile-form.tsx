"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@repo/ui/components/shadcn-ui/card";
import { Heading } from "@repo/ui/components/shadcn-ui/heading";
import { Input } from "@repo/ui/components/shadcn-ui/input";
import { InfoIcon, ShieldCheckIcon } from "lucide-react";
import { CurrentUserProfile } from "@repo/db/queries/user/get-current-user-profile";
import { FieldErrors, useForm, UseFormRegister } from "react-hook-form";
import { Button } from "@repo/ui/components/shadcn-ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { userProfileSchema, UserProfileValues } from "./user-profile-schema";
import { Field, FieldLabel } from "@repo/ui/components/shadcn-ui/field";
import { Alert, AlertTitle } from "@repo/ui/components/shadcn-ui/alert";
import handleUserProfileFormAction from "@/actions/handle-user-profile-form";
import { useState } from "react";

export default function UserProfileForm({
  user,
}: {
  user: CurrentUserProfile;
}) {
  const {
    register,
    handleSubmit,
    formState: { isDirty, errors },
    reset,
  } = useForm<UserProfileValues>({
    resolver: zodResolver(userProfileSchema),
    defaultValues: {
      firstName: user.firstName,
      lastName: user.lastName,
      password: "",
      confirmPassword: "",
    },
  });

  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);

  async function handleUserProfileSubmission(values: UserProfileValues) {
    setSuccess(false);
    setError(false);

    const parsedValues = userProfileSchema.safeParse(values);

    if (!parsedValues.success) {
      return {
        error:
          parsedValues.error.issues[0]?.message ?? "Invalid inputs received",
      };
    }

    const result = await handleUserProfileFormAction(values);

    if (result.error) {
      setError(true);
      return;
    }

    reset({
      ...values,
      password: "",
      confirmPassword: "",
    });
    setSuccess(true);
  }

  return (
    <form
      className="grid gap-10"
      onSubmit={handleSubmit(handleUserProfileSubmission)}
    >
      <PersonalInformation register={register} errors={errors} />
      <ChangePassword register={register} errors={errors} />
      {success && (
        <Alert>
          <InfoIcon />
          <AlertTitle>You have successfully updated your details</AlertTitle>
        </Alert>
      )}
      {error && (
        <Alert
          variant="destructive"
          className="bg-destructive/10 border-destructive/20"
        >
          <InfoIcon />
          <AlertTitle>There was an error</AlertTitle>
        </Alert>
      )}
      <div className="flex gap-2 justify-end">
        <Button
          variant="outline"
          type="button"
          disabled={!isDirty}
          onClick={() => reset()}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={!isDirty}>
          Save
        </Button>
      </div>
    </form>
  );
}

const PersonalInformation = ({
  register,
  errors,
}: {
  register: UseFormRegister<UserProfileValues>;
  errors: FieldErrors<UserProfileValues>;
}) => {
  return (
    <Card>
      <CardHeader>
        <Heading variant="h4">Personal information</Heading>
        <CardDescription>
          Update your first and last name you use to sign in.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-6">
        <Field data-invalid={!!errors.firstName}>
          <FieldLabel htmlFor="first-name">First name</FieldLabel>
          <Input
            id="first-name"
            type="text"
            {...register("firstName")}
            aria-invalid={!!errors.firstName}
          />
          {errors.firstName && (
            <Alert
              variant="destructive"
              className="bg-destructive/10 border-destructive/20"
            >
              <InfoIcon />
              <AlertTitle>{errors.firstName.message}</AlertTitle>
            </Alert>
          )}
        </Field>
        <Field data-invalid={!!errors.lastName}>
          <FieldLabel htmlFor="last-name">Last name</FieldLabel>
          <Input
            id="last-name"
            type="text"
            {...register("lastName")}
            aria-invalid={!!errors.lastName}
          />
          {errors.lastName && (
            <Alert
              variant="destructive"
              className="bg-destructive/10 border-destructive/20"
            >
              <InfoIcon />
              <AlertTitle>{errors.lastName.message}</AlertTitle>
            </Alert>
          )}
        </Field>
      </CardContent>
    </Card>
  );
};

const ChangePassword = ({
  register,
  errors,
}: {
  register: UseFormRegister<UserProfileValues>;
  errors: FieldErrors<UserProfileValues>;
}) => {
  return (
    <Card>
      <CardHeader>
        <Heading variant="h4">Change password</Heading>
        <CardDescription>
          Choose a strong password to help protect your account.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex gap-6">
          <Field
            className="flex flex-col w-full gap-2"
            data-invalid={!!errors.password}
          >
            <FieldLabel htmlFor="new-password">New password</FieldLabel>
            <Input
              id="new-password"
              type="password"
              placeholder="New password"
              aria-invalid={!!errors.password}
              {...register("password")}
            />
            {errors.password && (
              <Alert
                variant="destructive"
                className="bg-destructive/10 border-destructive/20"
              >
                <InfoIcon />
                <AlertTitle>{errors.password.message}</AlertTitle>
              </Alert>
            )}
          </Field>
          <Field
            className="flex flex-col w-full gap-2"
            data-invalid={!!errors.confirmPassword}
          >
            <FieldLabel htmlFor="confirm-password">
              Confirm new password
            </FieldLabel>
            <Input
              id="confirm-password"
              type="password"
              placeholder="Confirm new password"
              aria-invalid={!!errors.confirmPassword}
              {...register("confirmPassword")}
            />
            {errors.confirmPassword && (
              <Alert
                variant="destructive"
                className="bg-destructive/10 border-destructive/20"
              >
                <InfoIcon />
                <AlertTitle>{errors.confirmPassword.message}</AlertTitle>
              </Alert>
            )}
          </Field>
        </div>
        <CardDescription className="my-5">
          Use at least 12 characters, including a number and a symbol.
        </CardDescription>
        <CardDescription className="flex gap-1 bg-sidebar p-3 rounded-md">
          <ShieldCheckIcon />
          Changing your password will sign you out of other devices.
        </CardDescription>
      </CardContent>
    </Card>
  );
};
