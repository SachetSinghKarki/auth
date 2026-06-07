import { authIsNotRequired } from "@/lib/auth-utils";
import { OTPCodeForm } from "@/modules/profile/ui/otp-code-form";

const Page =async () => {
    await authIsNotRequired();
    return ( 
        <OTPCodeForm/>
     );
}
 
export default Page;