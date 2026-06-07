

import {
  Body,
  Container,
  Head,
  Html,
  Preview,
  Section,
  Tailwind,
  Text,
} from "@react-email/components";

interface OTPEmailProps {
  otp: string;
}


export const OTPEmail = ({
  otp
}: OTPEmailProps) => (
  <Html>
    <Head />
    <Tailwind>
      <Body className="bg-white font-koala">
        <Preview>
          Your OTP for Sachet&apos Auth
        </Preview>
        <Container className="mx-auto py-5 pb-12">
          <Text className="text-[16px] leading-5">
           Please use the following OTP to complete your login to Sachet&apos;s Auth. This OTP is valid for 10 minutes.
          </Text>
          <Text className="text-[40px] leading-5">{otp}</Text>

          <Section className="text-center">
            
          </Section>
          <Text className="text-[#8898aa] text-[12px]">
            If you did not request this email, please ignore it.
          </Text>
        </Container>
      </Body>
    </Tailwind>
  </Html>
);

export default OTPEmail;
