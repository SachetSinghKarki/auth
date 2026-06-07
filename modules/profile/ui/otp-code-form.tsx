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
  code: z
    .string()
    .min(
      6,
      "Invalid code. Please enter the 6-digit code from your authenticator app.",
    ),
});

export const OTPCodeForm = () => {
  const router = useRouter();
  const [isSendingCode, setIsSendingCode] = React.useState(true);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      code: "",
    },
  });

  const sendOtp = React.useCallback(async () => {
    try {
      setIsSendingCode(true);
      const { error } = await authClient.twoFactor.sendOtp({});

      if (error) {
        console.log(error);
        toast.error("We could not send your OTP. Please try again.");
        return;
      }

      toast.success("A fresh OTP has been sent to your email.");
    } catch (error) {
      console.log(error);
      toast.error("We could not send your OTP. Please try again.");
    } finally {
      setIsSendingCode(false);
    }
  }, []);

  React.useEffect(() => {
    let isMounted = true;

    const sendInitialOtp = async () => {
      try {
        const { error } = await authClient.twoFactor.sendOtp({});

        if (error) {
          console.log(error);
          toast.error("We could not send your OTP. Please try again.");
          return;
        }
      } catch (error) {
        console.log(error);
        toast.error("We could not send your OTP. Please try again.");
      } finally {
        if (isMounted) {
          setIsSendingCode(false);
        }
      }
    };

    void sendInitialOtp();

    return () => {
      isMounted = false;
    };
  }, []);

  const onSubmit = async ({ code }: z.infer<typeof formSchema>) => {
    try {
      await authClient.twoFactor.verifyOtp(
        { code },
        {
          onSuccess: async () => {
            router.push("/");
          },
          onError: (ctx) => {
            console.log(ctx.error.message);
            toast.error("Invalid OTP code. Please try again.");
          },
        },
      );
    } catch (error) {
      console.log(error);
      toast.error("An error occurred while signing up. Please try again.");
    }
  };

  return (
    <Card className="w-full border border-border/70 bg-background/85 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur-sm sm:max-w-md">
      <CardHeader className="space-y-3 pb-2">
        <Badge
          variant="outline"
          className="w-fit rounded-full px-3 py-1 text-[0.65rem] uppercase tracking-[0.22em]"
        >
          Two-Factor
        </Badge>
        <CardTitle className="text-2xl font-semibold tracking-tight">
          Enter your OTP code
        </CardTitle>
        <CardDescription className="text-sm leading-6">
          Enter the 6-digit code we sent to your email to finish signing in.
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-2">
        <form
          id="otp-code-form"
          className="space-y-5"
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <FieldGroup className="gap-5">
            <Controller
              name="code"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel
                    htmlFor="otp-code"
                    className="text-sm font-medium text-foreground/80"
                  >
                    Code
                  </FieldLabel>
                  <Input
                    {...field}
                    id="otp-code"
                    aria-invalid={fieldState.invalid}
                    autoComplete="one-time-code"
                    placeholder="123456"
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
            form="otp-code-form"
            disabled={form.formState.isSubmitting || isSendingCode}
            className="h-10 w-full rounded-xl text-sm"
          >
            {form.formState.isSubmitting ? (
              <Spinner className="size-6" />
            ) : (
              "Verify OTP"
            )}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => void sendOtp()}
            disabled={isSendingCode || form.formState.isSubmitting}
            className="h-10 w-full rounded-xl text-sm"
          >
            {isSendingCode ? <Spinner className="size-6" /> : "Resend OTP"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};
