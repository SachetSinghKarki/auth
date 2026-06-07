"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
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
import ImageUpload from "./image-upload";

interface ProfileFormProps {
  email: string;
  name: string;
  image: string;
  twoFactorEnabled: boolean;
}

const formSchema = z.object({
  email: z.email("Please enter a valid email address."),
  name: z.string().min(3, "Name must be at least 3 characters."),
  image: z.string("Image is required."),
});

export const UpdateProfileView = ({
  name,
  email,
  image,
  twoFactorEnabled,
}: ProfileFormProps) => {
  const router = useRouter();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name,
      email,
      image,
    },
  });

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    try {
      await authClient.updateUser(
        {
          name: data.name,
          image: data.image,
        },
        {
          onSuccess: () => {
            form.reset(data);
            React.startTransition(() => {
              router.refresh();
            });
            toast.success("Profile updated successfully!");
          },
          onError: (error) => {
            console.log(error);
            toast.error("Failed to update profile. Please try again.");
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
      <CardHeader className="space-y-4 border-b border-border/60 px-6 py-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-2">
            <Badge
              variant="outline"
              className="rounded-full px-3 py-1 text-[0.65rem] uppercase tracking-[0.22em]"
            >
              Profile
            </Badge>
            <CardTitle className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Personal details
            </CardTitle>
            <CardDescription className="max-w-xl text-sm leading-6">
              Keep your public profile photo and display name up to date so
              your account feels current everywhere in the app.
            </CardDescription>
          </div>
          <div className="rounded-2xl border border-border/60 bg-muted/30 px-4 py-3 text-sm">
            <p className="font-medium text-foreground">Security status</p>
            <p className="mt-1 text-muted-foreground">
              {twoFactorEnabled ? "Two-factor is active" : "Two-factor is off"}
            </p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="px-6 py-6">
        <form
          id="update-profile-form"
          className="space-y-6"
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <FieldGroup className="gap-6">
            <Controller
              name="name"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel
                    htmlFor="profile-name"
                    className="text-sm font-medium text-foreground/80"
                  >
                    Name
                  </FieldLabel>
                  <Input
                    {...field}
                    id="profile-name"
                    aria-invalid={fieldState.invalid}
                    placeholder="John Doe"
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
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel
                    htmlFor="profile-email"
                    className="text-sm font-medium text-foreground/80"
                  >
                    Email
                  </FieldLabel>
                  <Input
                    {...field}
                    id="profile-email"
                    aria-invalid={fieldState.invalid}
                    placeholder="example@example.com"
                    autoComplete="off"
                    className="h-11 rounded-2xl border-border/70 bg-muted/35 px-4 text-sm shadow-sm disabled:opacity-100"
                    disabled
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="image"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel
                    htmlFor="profile-image"
                    className="text-sm font-medium text-foreground/80"
                  >
                    Profile photo
                  </FieldLabel>
                  <div
                    id="profile-image"
                    className="rounded-[1.5rem] border border-dashed border-border/70 bg-muted/20 p-4"
                  >
                    <ImageUpload
                      endpoint="imageUploader"
                      defaultURL={field.value}
                      onChange={(url) => {
                        field.onChange(url);
                      }}
                    />
                  </div>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
          <Button
            type="submit"
            disabled={form.formState.isSubmitting}
            form="update-profile-form"
            className="h-11 w-full rounded-2xl text-sm font-medium shadow-lg shadow-black/5 cursor-pointer"
          >
            {form.formState.isSubmitting ? (
              <Spinner className="size-6" />
            ) : (
              "Update Profile"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};
