import { RequestResetPasswordEmail } from "@/Emails/request-reset-password-email";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY!);

type EmailProps = {
    to:string;
    subject:string;
    url:string;
}


export const sendResetPasswordEmail = async ({to, subject, url}:EmailProps) => {
  try {
    const {data,error} = await resend.emails.send({
        from: process.env.EMAIL_FROM!,
        to,
        subject,
        react: <RequestResetPasswordEmail url={url} to={to} />
    })
    if(error) {
        return Response.json({ error }, { status: 500 });
    }

    return Response.json(data);
  } catch (error) {
    console.error("Error sending reset password email:", error);
  }
}

