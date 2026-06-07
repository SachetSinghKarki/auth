import { updateProfile } from "@/app/actions/user";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { authIsRequired } from "@/lib/auth-utils";
import { ChangePasswordView } from "@/modules/profile/ui/change-password";
import { SignOutButton } from "@/modules/profile/ui/sign-out-button";
import { ToggleOTPView } from "@/modules/profile/ui/toggle-otp-view";
import { UpdateProfileView } from "@/modules/profile/ui/update-profile-view";
import { redirect } from "next/navigation";

const Page = async () => {
  await authIsRequired();
  const user = await updateProfile();

  if (!user) {
    redirect("/sign-in");
  }

  const displayName = user.name?.trim() || user.email.split("@")[0];
  const initials = displayName
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

  return (
    <section className="w-full rounded-[2rem] border border-border/60 bg-[radial-gradient(circle_at_top_left,rgba(15,23,42,0.06),transparent_32%),linear-gradient(180deg,rgba(255,255,255,0.96),rgba(248,250,252,0.98))] p-4 shadow-[0_30px_120px_rgba(15,23,42,0.10)] sm:p-6 lg:p-8 dark:bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.10),transparent_28%),linear-gradient(180deg,rgba(17,24,39,0.96),rgba(3,7,18,0.98))]">
      <div className="space-y-6">
        <div className="rounded-[1.75rem] border border-border/60 bg-background/75 p-5 backdrop-blur-sm sm:p-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-4">
              <Avatar className="size-16 ring-4 ring-background sm:size-20">
                <AvatarImage src={user.image ?? ""} alt={displayName} />
                <AvatarFallback className="bg-primary/10 text-lg font-semibold text-primary">
                  {initials || "U"}
                </AvatarFallback>
              </Avatar>
              <div className="space-y-2">
                <Badge
                  variant="outline"
                  className="rounded-full px-3 py-1 text-[0.65rem] uppercase tracking-[0.22em]"
                >
                  Account settings
                </Badge>
                <div>
                  <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                    Update your profile
                  </h1>
                  <p className="text-sm text-muted-foreground sm:text-base">
                    Manage your personal details, password, and account
                    security from one place.
                  </p>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <SignOutButton />
              <Badge
                variant={user.twoFactorEnabled ? "default" : "secondary"}
                className="rounded-full px-4 py-1.5 text-xs"
              >
                {user.twoFactorEnabled ? "2FA enabled" : "2FA not enabled"}
              </Badge>
              <Badge
                variant="outline"
                className="rounded-full px-4 py-1.5 text-xs"
              >
                {user.email}
              </Badge>
            </div>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[minmax(0,1.2fr)_minmax(320px,0.8fr)]">
          <UpdateProfileView
            email={user.email}
            name={user.name ?? ""}
            image={user.image ?? ""}
            twoFactorEnabled={user?.twoFactorEnabled ?? false}
          />

          <div className="space-y-6">
            <ChangePasswordView />
            <ToggleOTPView twoFactorEnabled={user?.twoFactorEnabled ?? false} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Page;
