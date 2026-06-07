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

const formSchema = z.object({
  email: z.email("Please enter a valid email address."),
});

export const RequestResetPasswordForm = () => {
  const router = useRouter();
  const [isEmailSent, setIsEmailSent] = React.useState(false);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = async ({ email }: z.infer<typeof formSchema>) => {
    try {
      const { error } = await authClient.requestPasswordReset({
        email,
        redirectTo: "/reset-password",
      });

      if (error) {
        console.log(error);
        toast.error(
          "We could not send your password reset link. Please try again.",
        );
        return;
      }

      setIsEmailSent(true);
      toast.success("A password reset link has been sent to your email.");
    } catch (error) {
      console.log(error);
      toast.error(
        "We could not send your password reset link. Please try again.",
      );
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
        {isEmailSent ? (
          <>
            <CardTitle className="text-2xl font-semibold tracking-tight">
              Check your email
            </CardTitle>
            <CardDescription className="text-sm leading-6">
              A password reset link has been sent to your email.
            </CardDescription>
          </>
        ) : (
          <>
            <CardTitle className="text-2xl font-semibold tracking-tight">
              Enter your email
            </CardTitle>
            <CardDescription className="text-sm leading-6">
              Enter your email and we will send you a password reset link.
            </CardDescription>
          </>
        )}
      </CardHeader>
      <CardContent className="pt-2">
        {isEmailSent ? (
          <Button
            type="button"
            onClick={() => router.push("/sign-in")}
            className="h-10 w-full rounded-xl text-sm"
          >
            Back to Sign In
          </Button>
        ) : (
          <form
            id="request-reset-password-form"
            className="space-y-5"
            onSubmit={form.handleSubmit(onSubmit)}
          >
            <FieldGroup className="gap-5">
              <Controller
                name="email"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel
                      htmlFor="reset-email"
                      className="text-sm font-medium text-foreground/80"
                    >
                      Email
                    </FieldLabel>
                    <Input
                      {...field}
                      id="reset-email"
                      type="email"
                      aria-invalid={fieldState.invalid}
                      autoComplete="email"
                      placeholder="example@example.com"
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
              form="request-reset-password-form"
              disabled={form.formState.isSubmitting}
              className="h-10 w-full rounded-xl text-sm"
            >
              {form.formState.isSubmitting ? (
                <Spinner className="size-6" />
              ) : (
                "Send Request"
              )}
            </Button>
          </form>
        )}
      </CardContent>
    </Card>
  );
};
