"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { ShieldCheck, ShieldOff } from "lucide-react";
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth-client";
import { Spinner } from "@/components/ui/spinner";
import { Switch } from "@/components/ui/switch";
import { useRouter } from "next/navigation";

interface ToggleOTPViewProps {
  twoFactorEnabled: boolean;
}

const formSchema = z.object({
  password: z.string().min(6, "Password must be at least 6 characters."),
});

export const ToggleOTPView = ({ twoFactorEnabled }: ToggleOTPViewProps) => {
  const router = useRouter();
  const [optimisticEnabled, setOptimisticEnabled] = React.useState<
    boolean | null
  >(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      password: "",
    },
  });

  const [isOpen, setIsOpen] = React.useState(false);
  const isEnabled = optimisticEnabled ?? twoFactorEnabled;

  const handleSwitch = () => {
    form.reset();
    setIsOpen(true);
  };

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    try {
      if (isEnabled) {
        const { error } = await authClient.twoFactor.disable({
          password: data.password,
        });
        if (error) {
          toast.error(error.message);
          return;
        }
        setOptimisticEnabled(false);
        setIsOpen(false);
        form.reset();
        router.refresh();
        toast.success("Two-factor authentication disabled successfully");
      } else {
        const { error } = await authClient.twoFactor.enable({
          password: data.password,
        });
        if (error) {
          toast.error(error.message);
          return;
        }
        setOptimisticEnabled(true);
        setIsOpen(false);
        form.reset();
        router.refresh();
        toast.success("Two-factor authentication enabled successfully!");
      }
    } catch (error) {
      console.log(error);
      toast.error("An error occurred while signing up. Please try again.");
    }
  };

  return (
    <>
      <Card className="w-full rounded-[1.75rem] border border-border/70 bg-background/90 py-0 shadow-[0_24px_80px_rgba(15,23,42,0.08)] backdrop-blur-sm">
        <CardHeader className="space-y-3 border-b border-border/60 px-6 py-6">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-3">
              <Badge
                variant={isEnabled ? "default" : "secondary"}
                className="w-fit rounded-full px-3 py-1 text-[0.65rem] uppercase tracking-[0.22em]"
              >
                {isEnabled ? "2FA enabled" : "2FA optional"}
              </Badge>
              <div className="space-y-1">
                <CardTitle className="text-2xl font-semibold tracking-tight">
                  Two-factor authentication
                </CardTitle>
                <CardDescription className="text-sm leading-6">
                  Add a second verification step to make account access much
                  harder for anyone else.
                </CardDescription>
              </div>
            </div>
            <div className="rounded-2xl border border-border/60 bg-muted/30 p-3">
              {isEnabled ? (
                <ShieldCheck className="size-6 text-emerald-600" />
              ) : (
                <ShieldOff className="size-6 text-muted-foreground" />
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent className="px-6 py-6">
          <div className="rounded-[1.5rem] border border-border/70 bg-muted/20 p-4">
            <div className="flex items-center justify-between gap-4">
              <div className="space-y-1">
                <Label className="text-sm font-medium text-foreground">
                  {isEnabled ? "Protection is active" : "Protection is off"}
                </Label>
                <p className="text-sm text-muted-foreground">
                  {isEnabled
                    ? "You will be asked to confirm your identity during sign-in."
                    : "Turn this on to add an extra security step at login."}
                </p>
              </div>
              <Switch checked={isEnabled} onCheckedChange={handleSwitch} />
            </div>
          </div>
        </CardContent>
      </Card>

      <Dialog open={isOpen} onOpenChange={(open) => setIsOpen(open)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {!isEnabled
                ? "Enable Two-Factor Authentication"
                : "Disable Two-Factor Authentication"}
            </DialogTitle>
            <DialogDescription>
              Please confirm your password to{" "}
              {!isEnabled ? "enable" : "disable"} two-factor authentication.
            </DialogDescription>
          </DialogHeader>
          <form
            id="two-factor-form"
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
                      htmlFor="two-factor-password"
                      className="text-sm font-medium text-foreground/80"
                    >
                      Password
                    </FieldLabel>
                    <Input
                      {...field}
                      id="two-factor-password"
                      aria-invalid={fieldState.invalid}
                      placeholder="Enter your password"
                      autoComplete="off"
                      type="password"
                      className="h-11 rounded-2xl bg-background px-4 text-sm"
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
              disabled={form.formState.isSubmitting}
              form="two-factor-form"
              className="h-11 w-full rounded-2xl text-sm cursor-pointer"
            >
              {form.formState.isSubmitting ? (
                <Spinner className="size-6" />
              ) : !isEnabled ? (
                "Enable Two-Factor Authentication"
              ) : (
                "Disable Two-Factor Authentication"
              )}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
};
