import VerificationEmail from '@/Emails/verification-email';
import { Resend } from 'resend';

type EmailProps = {
  to:string,
  verificationURL:string,
  userName:string
}

const resend = new Resend(process.env.RESEND_API_KEY);


export const sendVerificationEmail = async ({to, verificationURL, userName}:EmailProps) => {
    try {
    const { data, error } = await resend.emails.send({
      from: process.env.EMAIL_FROM!,
      to,
      subject: 'Welcome to Sachet&apos Auth! Please verify your email.',
      react: <VerificationEmail verificationURL={verificationURL} userName={userName} />,
    });

    if (error) {
      return Response.json({ error }, { status: 500 });
    }

    return Response.json(data);
  } catch (error) {
    return Response.json({ error }, { status: 500 });
  }
}