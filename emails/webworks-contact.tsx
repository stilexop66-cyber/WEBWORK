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
  Tailwind,
  Link,
} from "@react-email/components";
import * as React from "react";

interface WebworksContactEmailProps {
  name: string;
  email: string;
  service: string;
  message: string;
}

export const WebworksContactEmail = ({
  name = "John Doe",
  email = "john@example.com",
  service = "Full-Stack Development",
  message = "I need a new website for my business. Looking forward to discussing this with you.",
}: WebworksContactEmailProps) => (
  <Html>
    <Head />
    <Preview>New Client Inquiry: {name} - {service}</Preview>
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
              New Client Inquiry ⚡
            </Heading>
            <Text className="text-zinc-400 text-[16px] leading-[24px]">
              You have received a new high-priority message from the Webworks Studio contact form.
            </Text>

            <Section className="bg-dark border border-zinc-800 rounded-xl p-[24px] my-[30px] shadow-lg">
              <Text className="text-zinc-500 text-[12px] font-bold uppercase tracking-widest m-0 mb-1">Name</Text>
              <Text className="text-white text-[16px] m-0 mb-5">{name}</Text>

              <Text className="text-zinc-500 text-[12px] font-bold uppercase tracking-widest m-0 mb-1">Email</Text>
              <Text className="text-neon text-[16px] m-0 mb-5">
                <Link href={`mailto:${email}`} className="text-neon underline decoration-neon/30 hover:decoration-neon">
                  {email}
                </Link>
              </Text>

              <Text className="text-zinc-500 text-[12px] font-bold uppercase tracking-widest m-0 mb-1">Service Required</Text>
              <Text className="text-white text-[16px] m-0 mb-5">{service}</Text>

              <Text className="text-zinc-500 text-[12px] font-bold uppercase tracking-widest m-0 mb-1">Message</Text>
              <Text className="text-zinc-300 text-[16px] leading-[24px] m-0 bg-[#111] p-4 rounded-lg border border-zinc-800">
                {message}
              </Text>
            </Section>

            <Hr className="border border-solid border-zinc-800 my-[26px] mx-0 w-full" />
            <Text className="text-zinc-600 text-[14px] text-center">
              This is an automated system message from your Webworks Studio platform.
            </Text>
          </Section>
        </Container>
      </Body>
    </Tailwind>
  </Html>
);

export default WebworksContactEmail;
