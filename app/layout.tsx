import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Tenor_Sans } from "next/font/google";
import localFont from "next/font/local";
import Providers from "../components/shared/Providers";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const tenorSans = Tenor_Sans({
  variable: "--font-tenor-sans",
  subsets: ["latin"],
  weight: ["400"],
});

const elometha = localFont({
  src: "./fonts/Elometha.otf",
  weight: "400",
  style: "normal",
  display: "swap",
  variable: "--font-elometha",
});

const testNational = localFont({
  src: [
    {
      path: "./fonts/TestNational2Compressed-Bold.otf",
      weight: "700",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-test-national",
});

export const metadata: Metadata = {
  title: "WebWorks Studio | Premium Full-Stack Web Development Agency",
  description: "Bespoke digital design, SaaS engineering, and interactive web architectures designed with absolute visual excellence.",
  keywords: ["Web Design", "Full-Stack Development", "SaaS Engineering", "Next.js", "MongoDB", "Premium UI UX"],
};

// Declare color-scheme so browser extensions like Dark Reader know not to override page styles
export const viewport: Viewport = {
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={` ${jetbrainsMono.variable} ${tenorSans.variable} ${elometha.variable} ${testNational.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className={`min-h-full flex flex-col bg-white text-zinc-900`} suppressHydrationWarning>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
