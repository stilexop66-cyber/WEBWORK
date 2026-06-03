import type { Viewport } from "next";
import Navbar from "@/components/marketing/shared/navbar";
import Footer from "@/components/marketing/shared/footer";
import localFont from "next/font/local";

// Tell Dark Reader this page is already light — prevents SVG attribute injection
export const viewport: Viewport = {
  colorScheme: "light",
};


const elometha = localFont({
    src: "../fonts/Elometha.otf",
    weight: "400",
    style: "normal",
    display: "swap",
    variable: "--font-elometha",
});

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen bg-black text-white flex flex-col">
            <Navbar logoFontClassName={elometha.className} />
            <main className="flex-1 flex flex-col">
                {children}
            </main>
            <Footer />
        </div>
    );
}
