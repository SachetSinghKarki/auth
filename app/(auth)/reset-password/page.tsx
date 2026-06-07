import { authIsNotRequired } from "@/lib/auth-utils";
import { ResetPasswordForm } from "@/modules/profile/ui/reset-password-form";

type PageProps = {
  searchParams: Promise<{
    token?: string | string[];
    error?: string | string[];
  }>;
};

const Page = async ({ searchParams }: PageProps) => {
  await authIsNotRequired();
  const { token, error } = await searchParams;

  return (
    <ResetPasswordForm
      token={Array.isArray(token) ? token[0] : token}
      error={Array.isArray(error) ? error[0] : error}
    />
  );
};

export default Page;
