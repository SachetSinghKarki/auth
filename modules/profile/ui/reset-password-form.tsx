"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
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
    password: z.string().min(6, "Password must be at least 6 characters."),
    confirmPassword: z.string().min(1, "Please confirm your password."),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

type ResetPasswordFormProps = {
  token?: string;
  error?: string;
};

export const ResetPasswordForm = ({ token, error }: ResetPasswordFormProps) => {
  const router = useRouter();
  const [isPasswordReset, setIsPasswordReset] = React.useState(false);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  const hasValidToken = Boolean(token) && !error;

  const onSubmit = async ({ password }: z.infer<typeof formSchema>) => {
    if (!token) {
      toast.error("This password reset link is invalid or expired.");
      return;
    }

    try {
      const { error } = await authClient.resetPassword({
        newPassword: password,
        token,
      });

      if (error) {
        console.log(error);
        toast.error("We could not reset your password. Please try again.");
        return;
      }

      form.reset();
      setIsPasswordReset(true);
      toast.success("Your password has been reset.");
    } catch (error) {
      console.log(error);
      toast.error("We could not reset your password. Please try again.");
    }
  };

  return (
    <Card className="w-full border border-border/70 bg-background/85 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur-sm sm:max-w-md">
      <CardHeader className="space-y-3 pb-2">
        <Badge
          variant="outline"
          className="w-fit rounded-full px-3 py-1 text-[0.65rem] uppercase tracking-[0.22em]"
        >
          Password Reset
        </Badge>
        {isPasswordReset ? (
          <>
            <CardTitle className="text-2xl font-semibold tracking-tight">
              Password reset
            </CardTitle>
            <CardDescription className="text-sm leading-6">
              Your password has been reset successfully. You can now sign in
              with your new password.
            </CardDescription>
          </>
        ) : hasValidToken ? (
          <>
            <CardTitle className="text-2xl font-semibold tracking-tight">
              Create a new password
            </CardTitle>
            <CardDescription className="text-sm leading-6">
              Enter and confirm your new password to finish resetting your
              account.
            </CardDescription>
          </>
        ) : (
          <>
            <CardTitle className="text-2xl font-semibold tracking-tight">
              Invalid reset link
            </CardTitle>
            <CardDescription className="text-sm leading-6">
              This password reset link is invalid or expired. Please request a
              new password reset link.
            </CardDescription>
          </>
        )}
      </CardHeader>
      <CardContent className="pt-2">
        {isPasswordReset || !hasValidToken ? (
          <Button
            type="button"
            onClick={() => router.push("/sign-in")}
            className="h-10 w-full rounded-xl text-sm"
          >
            Back to Sign In
          </Button>
        ) : (
          <form
            id="reset-password-form"
            className="space-y-5"
            onSubmit={form.handleSubmit(onSubmit)}
          >
            <FieldGroup className="gap-5">
              <Controller
                name="password"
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
                      type="password"
                      aria-invalid={fieldState.invalid}
                      autoComplete="new-password"
                      placeholder="••••••••"
                      className="h-10 rounded-xl bg-background px-3 text-sm"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Controller
                name="confirmPassword"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel
                      htmlFor="confirm-password"
                      className="text-sm font-medium text-foreground/80"
                    >
                      Confirm Password
                    </FieldLabel>
                    <Input
                      {...field}
                      id="confirm-password"
                      type="password"
                      aria-invalid={fieldState.invalid}
                      autoComplete="new-password"
                      placeholder="••••••••"
                      className="h-10 rounded-xl bg-background px-3 text-sm"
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
              form="reset-password-form"
              disabled={form.formState.isSubmitting}
              className="h-10 w-full rounded-xl text-sm"
            >
              {form.formState.isSubmitting ? (
                <Spinner className="size-6" />
              ) : (
                "Reset Password"
              )}
            </Button>
          </form>
        )}
      </CardContent>
    </Card>
  );
};
