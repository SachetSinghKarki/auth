"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import * as z from "zod";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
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
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { Spinner } from "@/components/ui/spinner";

const formSchema = z.object({
  email: z.email("Please enter a valid email address."),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

export const SignInView = () => {
  const router = useRouter();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    try {
      await authClient.signIn.email({
        email: data.email,
        password: data.password,
      }, 
      {
        onSuccess: () => {
          form.reset();
          toast.success("Signed in successfully!");
          router.push("/");

        },
        onError: (error) => {
          console.log(error);
          toast.error("Invalid email or password. Please try again.");
        },
      }
    )
    } catch (error) {
      console.log(error);
      toast.error("An error occurred while signing in. Please try again.");
    }
  };

  return (
    <Card className="w-full border border-border/70 bg-background/85 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur-sm sm:max-w-md">
      <CardHeader className="space-y-2 pb-2">
        <CardTitle className="text-2xl font-semibold tracking-tight">
          Sign In
        </CardTitle>
        <CardDescription className="text-sm leading-6">
          Enter your credentials to access your account.
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-2">
        <form
          id="sign-in-form"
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
                    htmlFor="form-rhf-demo-title"
                    className="text-sm font-medium text-foreground/80"
                  >
                    Email
                  </FieldLabel>
                  <Input
                    {...field}
                    id="form-rhf-demo-title"
                    aria-invalid={fieldState.invalid}
                    placeholder="Login button not working on mobile"
                    autoComplete="off"
                    className="h-10 rounded-xl bg-background px-3 text-sm"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="password"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel
                    htmlFor="form-rhf-demo-title"
                    className="text-sm font-medium text-foreground/80"
                  >
                    Password
                  </FieldLabel>
                  <Input
                    {...field}
                    id="form-rhf-demo-title"
                    type="password"
                    aria-invalid={fieldState.invalid}
                    placeholder="Login button not working on mobile"
                    autoComplete="off"
                    className="h-10 rounded-xl bg-background px-3 text-sm"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter className="flex-col items-stretch gap-4 border-t border-border/60 pt-5">
        <Field orientation="horizontal" className="w-full">
          <Button
            type="submit"
            form="sign-in-form"
            className="h-10 w-full rounded-xl text-sm"
          >
            {form.formState.isSubmitting ? (
              <Spinner className="size-6" />
            ) : (
              "Sign In"
            )}
          </Button>
        </Field>
        <Link
          href="/sign-up"
          className="text-center text-sm text-muted-foreground transition hover:text-foreground"
        >
          Don &apos;t have an account? Sign Up
        </Link>
      </CardFooter>
    </Card>
  );
};
