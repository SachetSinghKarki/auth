import { authIsNotRequired } from "@/lib/auth-utils";
import { RequestResetPasswordForm } from "@/modules/profile/ui/request-forgot-password-form";

const Page = async () => {
  await authIsNotRequired();

  return <RequestResetPasswordForm />;
};

export default Page;
