"use client";

import { DataTable } from "@/components/data-table";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";
import { type UserProps, useUsers } from "@/hooks/use-user";
import { authClient } from "@/lib/auth-client";
import { SignOutButton } from "@/modules/profile/ui/sign-out-button";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import z from "zod";

// NOTE: We are creating this UserManagementForm for the superadmin so that superadmin can create the user
const ROLE_OPTIONS = ["user", "admin", "superadmin"] as const;
type Role = (typeof ROLE_OPTIONS)[number];
const EMPTY_USER: UserProps = {
  id: "",
  name: "",
  role: "",
  email: "",
  emailVerified: false,
  hasDeletePermission: false,
};

const formSchema = z.object({
  name: z.string().min(3, "Name is required"),
  email: z.email("Email is required"),
  role: z.enum(ROLE_OPTIONS, "Role is required"),
  password: z.string().min(6, "Password is required").optional(),
});

export default function UserManagementForm({ users }: { users: UserProps[] }) {
  const router = useRouter();
  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      role: undefined,
    },
  });

  const { isOpen, setIsOpen, user, setUser } = useUsers();

  useEffect(() => {
    if (user) {
      form.setValue("name", user.name);
      form.setValue("email", user.email);

      const role = ROLE_OPTIONS.find((r) => r === user.role);

      if (role) {
        form.setValue("role", role);
      } else {
        form.setValue("role", "user");
      }
    }
  }, [user, form]);

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    if (user.role === "superadmin") {
      toast.error("Superadmin users cannot be edited");
      setIsOpen(false);
      form.reset();
      setUser(EMPTY_USER);
      return;
    }

    try {
      if (!user.id) {
        await authClient.admin.createUser({
          name: values.name,
          email: values.email,
          password: values.password as string,
          role: values.role as Role,
        });
        toast.success("New user created successfully");
      } else {
        await authClient.admin.updateUser({
          userId: user.id,
          data: {
            name: values.name,
            email: values.email,
            password: values.password as string,
            role: values.role as Role,
          },
        });
        toast.success("User updated successfully");
      }
    } catch {
      toast.error("Something went wrong");
    } finally {
      setIsOpen(false);
      form.reset();

      setUser(EMPTY_USER);
      router.refresh();
    }
  };
  return (
    <>
      <Dialog
        open={isOpen}
        onOpenChange={(isOpen) => {
          setIsOpen(isOpen);

          if (!isOpen) {
            form.reset();
            setUser(EMPTY_USER);
          }
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {!!user.id ? "Edit user" : "Create user"}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={form.handleSubmit(onSubmit)} id="user-management">
            <FieldGroup>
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
                      htmlFor="profile-name"
                      className="text-sm font-medium text-foreground/80"
                    >
                      Email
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
              {!user.id ? (
                <Controller
                  name="password"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel
                        htmlFor="profile-name"
                        className="text-sm font-medium text-foreground/80"
                      >
                        Password
                      </FieldLabel>
                      <Input
                        {...field}
                        aria-invalid={fieldState.invalid}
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
              ) : null}
              <Controller
                name="role"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel
                      htmlFor="profile-name"
                      className="text-sm font-medium text-foreground/80"
                    >
                      Role
                    </FieldLabel>
                    <Select
                      value={field.value}
                      onValueChange={field.onChange}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Role" />
                      </SelectTrigger>
                      <SelectContent>
                        {ROLE_OPTIONS.map((role) => (
                          <SelectItem key={role} value={role}>
                            {role}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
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
              form="user-management"
              className="h-11 w-full rounded-2xl text-sm font-medium shadow-lg shadow-black/5 cursor-pointer"
            >
              {form.formState.isSubmitting ? (
                <Spinner className="size-6" />
              ) : (
                "Save Changes"
              )}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
      <div className="flex flex-col p-8">
        <div className="flex w-full items-center justify-between gap-3">
          <h1 className="text-lg ">User Management</h1>
          <div className="flex items-center gap-2">
            <Button
              className="cursor-pointer"
              onClick={() => {
                form.reset();
                setUser(EMPTY_USER);
                setIsOpen(true);
              }}
            >
              Create New User
            </Button>
            <SignOutButton />
          </div>
        </div>
      </div>
      <div className="flex flex-col p-8 ">
        <DataTable data={users}  />
      </div>
    </>
  );
}
