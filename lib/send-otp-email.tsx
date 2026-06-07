import OTPEmail from '@/Emails/otp-email';
import { Resend } from 'resend';

type EmailProps = {
  to:string,
  otp:string,
}

const resend = new Resend(process.env.RESEND_API_KEY);


export const sendOTPEmail = async ({to, otp}:EmailProps) => {
    try {
    const { data, error } = await resend.emails.send({
      from: process.env.EMAIL_FROM!,
      to,
      subject: 'Your OTP for Sachet&apos Auth',
      react: <OTPEmail otp={otp} />,
    });

    if (error) {
      return Response.json({ error }, { status: 500 });
    }

    return Response.json(data);
  } catch (error) {
    return Response.json({ error }, { status: 500 });
  }
}
