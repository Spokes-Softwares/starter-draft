import * as z from "zod";

export const userProfileSchema = z
  .object({
    firstName: z.string().trim().min(1, "A name is required"),
    lastName: z.string().trim().min(1, "A last name is required"),
    password: z
      .string()
      .refine(
        (value) =>
          value === "" ||
          (value.length >= 12 && /\d/.test(value) && /[^A-Za-z0-9]/.test(value)),
        {
          error: "Use at least 12 characters, including a number and a symbol",
        },
      ),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    error: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type UserProfileValues = z.infer<typeof userProfileSchema>;
