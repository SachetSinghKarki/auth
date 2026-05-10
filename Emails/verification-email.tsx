

import {
  Body,
  Button,
  Container,
  Head,
  Html,
  Preview,
  Section,
  Tailwind,
  Text,
} from "@react-email/components";

interface VerificationEmailProps {
  verificationURL: string;
  userName: string;
  appName?: string;
}


export const VerificationEmail = ({
  verificationURL,
  userName,
  appName = "auth",
}: VerificationEmailProps) => (
  <Html>
    <Head />
    <Tailwind>
      <Body className="bg-white font-koala">
        <Preview>
          Verify your email for {appName} - Click the button below to complete
          your registration.
        </Preview>
        <Container className="mx-auto py-5 pb-12">
          <Text className="text-[16px] leading-[26px]">Hi {userName},</Text>
          <Text className="text-[16px] leading-[26px]">
            Welcome to Auth, Thank you for signing up! Please verify your email
            address by clicking the button below to complete your registration.
          </Text>
          <Section className="text-center">
            <Button
              className="bg-[#5F51E8] rounded-[3px] text-white text-[16px] no-underline text-center block p-3"
              href={verificationURL}
            >
              Verify your email
            </Button>
          </Section>
          <Text className="text-[#8898aa] text-[12px]">
            If you didnt create an account using this email, please ignore this
            email or let us know. This verification link will expire in 24
            hours.
          </Text>
        </Container>
      </Body>
    </Tailwind>
  </Html>
);

export default VerificationEmail;
