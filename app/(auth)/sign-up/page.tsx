import { authIsNotRequired } from "@/lib/auth-utils";
import { SignUpView } from "@/modules/auth/ui/sign-up-view";

const Page =async () => {
    await authIsNotRequired();
    return ( 
        <SignUpView/>
     );
}
 
export default Page;