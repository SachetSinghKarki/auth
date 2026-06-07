"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { Spinner } from "@/components/ui/spinner";

export const SignOutButton = () => {
  const router = useRouter();
  const [isSigningOut, setIsSigningOut] = React.useState(false);

  const handleSignOut = async () => {
    try {
      setIsSigningOut(true);
      await authClient.signOut({
        fetchOptions: {
          onSuccess: () => {
            router.push("/sign-in");
          },
          onError: () => {
            setIsSigningOut(false);
            toast.error("Failed to sign out. Please try again.");
          },
        },
      });
    } catch (error) {
      console.log(error);
      setIsSigningOut(false);
      toast.error("Failed to sign out. Please try again.");
    }
  };

  return (
    <Button
      type="button"
      variant="destructive"
      onClick={handleSignOut}
      disabled={isSigningOut}
      className="h-10 rounded-xl px-5 text-sm font-medium cursor-pointer"
    >
      {isSigningOut ? <Spinner className="size-5" /> : "Log Out"}
    </Button>
  );
};
