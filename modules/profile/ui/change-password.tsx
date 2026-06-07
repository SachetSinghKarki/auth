"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import * as z from "zod";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";
import { Spinner } from "@/components/ui/spinner";

const formSchema = z
  .object({
    newPassword: z.string().min(6, "Password must be at least 6 characters."),
    currentPassword: z.string().min(6, "Current password is required."),
    confirmNewPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmNewPassword, {
    message: "Passwords do not match.",
    path: ["confirmNewPassword"],
  });

export const ChangePasswordView = () => {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      newPassword: "",
      currentPassword: "",
      confirmNewPassword: "",
    },
  });

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    try {
      await authClient.changePassword(
        {
          newPassword: data.newPassword,
          currentPassword: data.currentPassword,
        },
        {
          onSuccess: () => {
            form.reset();
            toast.success("Password updated successfully!");
          },
          onError: (error) => {
            console.log(error);
            toast.error(
              "An error occurred while updating the password. Please try again.",
            );
          },
        },
      );
    } catch (error) {
      console.log(error);
      toast.error("An error occurred while signing up. Please try again.");
    }
  };

  return (
    <Card className="w-full rounded-[1.75rem] border border-border/70 bg-background/90 py-0 shadow-[0_24px_80px_rgba(15,23,42,0.08)] backdrop-blur-sm">
      <CardHeader className="space-y-3 border-b border-border/60 px-6 py-6">
        <Badge
          variant="outline"
          className="w-fit rounded-full px-3 py-1 text-[0.65rem] uppercase tracking-[0.22em]"
        >
          Security
        </Badge>
        <CardTitle className="text-2xl font-semibold tracking-tight">
          Change your password
        </CardTitle>
        <CardDescription className="text-sm leading-6">
          Choose a strong password you do not reuse elsewhere to keep your
          account protected.
        </CardDescription>
      </CardHeader>
      <CardContent className="px-6 py-6">
        <form
          id="password-change-form"
          className="space-y-6"
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <FieldGroup className="gap-6">
            <Controller
              name="currentPassword"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel
                    htmlFor="current-password"
                    className="text-sm font-medium text-foreground/80"
                  >
                    Current Password
                  </FieldLabel>
                  <Input
                    {...field}
                    id="current-password"
                    aria-invalid={fieldState.invalid}
                    placeholder="••••••••"
                    autoComplete="off"
                    type="password"
                    className="h-11 rounded-2xl border-border/70 bg-background/90 px-4 text-sm shadow-sm"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="newPassword"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel
                    htmlFor="new-password"
                    className="text-sm font-medium text-foreground/80"
                  >
                    New Password
                  </FieldLabel>
                  <Input
                    {...field}
                    id="new-password"
                    aria-invalid={fieldState.invalid}
                    placeholder="••••••••"
                    type="password"
                    autoComplete="off"
                    className="h-11 rounded-2xl border-border/70 bg-background/90 px-4 text-sm shadow-sm"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="confirmNewPassword"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel
                    htmlFor="confirm-new-password"
                    className="text-sm font-medium text-foreground/80"
                  >
                    Confirm New Password
                  </FieldLabel>
                  <Input
                    {...field}
                    id="confirm-new-password"
                    type="password"
                    aria-invalid={fieldState.invalid}
                    placeholder="••••••••"
                    autoComplete="off"
                    className="h-11 rounded-2xl border-border/70 bg-background/90 px-4 text-sm shadow-sm"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
          <Button
            type="submit"
            form="password-change-form"
            className="h-11 w-full rounded-2xl text-sm font-medium shadow-lg shadow-black/5 cursor-pointer"
          >
            {form.formState.isSubmitting ? (
              <Spinner className="size-6" />
            ) : (
              "Change Password"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};
