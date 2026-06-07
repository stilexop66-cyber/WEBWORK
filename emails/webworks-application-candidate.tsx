import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Text,
  Button,
  Tailwind,
} from "@react-email/components";
import * as React from "react";

interface WebworksApplicationCandidateEmailProps {
  candidateName: string;
  jobTitle: string;
}

export const WebworksApplicationCandidateEmail = ({
  candidateName = "Jane Doe",
  jobTitle = "Senior Frontend Engineer",
}: WebworksApplicationCandidateEmailProps) => (
  <Html>
    <Head />
    <Preview>Application Received: {jobTitle} at Webworks Studio</Preview>
    <Tailwind
      config={{
        theme: {
          extend: {
            colors: {
              neon: "#ccff00",
              dark: "#0a0a0a",
              darker: "#050505",
            },
            boxShadow: {
              '3d-neon': '0 4px 0 0 #b3e600, 0 10px 20px -5px rgba(204, 255, 0, 0.4)',
              '3d-panel': 'inset 0 1px 0 0 rgba(255, 255, 255, 0.1), 0 10px 30px -10px rgba(0, 0, 0, 0.5)',
            }
          },
        },
      }}
    >
      <Body className="bg-black my-auto mx-auto font-sans">
        <Container className="bg-darker border border-zinc-800 rounded-2xl my-[40px] mx-auto p-[20px] max-w-[600px] shadow-3d-panel">
          <Section className="mt-[20px] text-center">
            <Text className="text-neon text-[32px] font-black tracking-widest uppercase m-0 leading-tight" style={{ fontFamily: "Arial, sans-serif" }}>
              Webworks Studio
            </Text>
          </Section>
          
          <Section className="px-[30px] py-[20px]">
            <Heading className="text-white text-[24px] font-bold p-0 my-[10px] mx-0">
              Application Received 🚀
            </Heading>
            
            <Text className="text-zinc-300 text-[16px] leading-[26px]">
              Hi {candidateName},
            </Text>
            
            <Text className="text-zinc-300 text-[16px] leading-[26px]">
              Thank you for applying for the <strong className="text-white font-bold">{jobTitle}</strong> position at Webworks Studio. We've received your application and resume successfully.
            </Text>

            <Section className="bg-dark border border-zinc-800 rounded-xl p-[24px] my-[30px] shadow-lg">
              <Text className="text-neon text-[18px] font-bold m-0 mb-[12px]">What happens next?</Text>
              <Text className="text-zinc-400 text-[15px] leading-[24px] m-0 mb-[16px]">
                Our engineering and design leadership team will review your application. We pride ourselves on meticulously evaluating every candidate's portfolio and experience.
              </Text>
              <Text className="text-zinc-400 text-[15px] leading-[24px] m-0">
                If your background aligns with our current needs, we will reach out to you within the next <strong className="text-white font-bold">3-5 business days</strong> to schedule an initial conversation.
              </Text>
            </Section>

            <Text className="text-zinc-300 text-[16px] leading-[26px]">
              In the meantime, feel free to explore more of our recent work and learn about our engineering philosophy.
            </Text>

            <Section className="text-center my-[36px]">
              <Button
                href="https://webworksstudio.in/portfolio"
                className="bg-neon text-black text-[16px] font-black px-[28px] py-[16px] rounded-lg shadow-3d-neon tracking-widest uppercase transition-all"
              >
                Explore Our Work
              </Button>
            </Section>

            <Hr className="border border-solid border-zinc-800 my-[26px] mx-0 w-full" />
            
            <Text className="text-zinc-500 text-[15px] leading-[24px] m-0 mb-[16px]">
              Best regards,<br />
              The Webworks Studio Team
            </Text>
            <Text className="text-zinc-600 text-[12px] leading-[16px] m-0">
              © {new Date().getFullYear()} Webworks Studio. All rights reserved.
            </Text>
          </Section>
        </Container>
      </Body>
    </Tailwind>
  </Html>
);

export default WebworksApplicationCandidateEmail;
