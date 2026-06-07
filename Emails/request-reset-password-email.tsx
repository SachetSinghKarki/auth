import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Section,
  Tailwind,
  Text,
} from "@react-email/components";

interface RequestResetPasswordEmailProps {
  url: string;
  to: string;
}

export const RequestResetPasswordEmail = ({
  url,
  to,
}: RequestResetPasswordEmailProps) => (
  <Html>
    <Head />
    <Tailwind>
      <Body className="bg-white font-koala">
        <Preview>Reset your password for your Auth account</Preview>
        <Container className="mx-auto py-5 pb-12">
          <Heading as="h1" className="mb-3 text-center text-[20px] font-semibold text-black">
            Hello
          </Heading>
          <Text className="text-[16px] leading-6.5">
            We received a request to reset the password associated with {to}. To reset your password, click the button below:
          </Text>
          <Section className="text-center">
            <Button
              className="bg-[#5F51E8] rounded-[3px] text-white text-[16px] no-underline text-center block p-3"
              href={url}
            >
              Reset your password
            </Button>
          </Section>
          <Text className="text-[#8898aa] text-[12px]">
            If you didnt request a password reset, please ignore this email or reply to let us know. This password reset link is only valid for the next 30 minutes.
            
          </Text>
        </Container>
      </Body>
    </Tailwind>
  </Html>
);

