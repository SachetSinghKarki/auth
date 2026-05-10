import { authIsNotRequired } from "@/lib/auth-utils";
import { SignInView } from "@/modules/auth/ui/sign-in-view";

const Page = async() => {
    await authIsNotRequired()
    return ( 
        <SignInView />
     );
}
 
export default Page;