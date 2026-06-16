"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

type NavbarProps = {
    logoFontClassName?: string;
};

export default function Navbar({ logoFontClassName = "" }: NavbarProps) {
    const pathname = usePathname();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        handleScroll(); // Set initial state correctly on refresh
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const leftLinks = [
        { name: "Home", href: "/" },
        { name: "About", href: "/about" },
        { name: "Services", href: "/services" },
    ];

    const rightLinks = [
        { name: "Portfolio", href: "/portfolio" },
        { name: "Career", href: "/career" },
        { name: "Contact", href: "/contact" },
    ];

    const allLinks = [...leftLinks, ...rightLinks];
    const isActive = (path: string) => pathname === path;

    // Prevents scrolling when mobile menu is open
    if (typeof window !== "undefined") {
        // eslint-disable-next-line react-hooks/immutability
        document.body.style.overflow = mobileMenuOpen ? "hidden" : "auto";
    }

    return (
        <>
            <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-300 ${scrolled ? "bg-black/95 backdrop-blur-md py-4 border-b border-white/5" : "bg-transparent pt-8 lg:pt-10 pb-6"} px-6 md:px-12`}>
                <div className="max-w-[1400px] mx-auto w-full">

                    {/* --- MOBILE & TABLET VIEW (< lg) --- */}
                    <div className="flex lg:hidden items-center justify-between w-full">
                        <Link
                            href="/"
                            className={`${logoFontClassName} text-[2.2rem] leading-none text-[#ccff00] drop-shadow-md z-50`}
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Webworks Studio
                        </Link>
                        <button
                            className="text-white z-50 p-2"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        >
                            {mobileMenuOpen ? <X className="w-8 h-8 text-[#ccff00]" /> : <Menu className="w-8 h-8" />}
                        </button>
                    </div>

                    {/* --- DESKTOP VIEW (lg+) - EXACTLY AS PROVIDED --- */}
                    <div className="hidden lg:flex items-center justify-between w-full">

                        {/* Left Links Column */}
                        <div className="flex items-center gap-8 xl:gap-12 w-1/3 justify-start">
                            {leftLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className={`font-tenor-sans text-[1.05rem] tracking-wide relative pb-2 transition-colors duration-300 ${
                                        isActive(link.href) ? "text-white" : "text-zinc-300 hover:text-white"
                                    }`}
                                >
                                    {link.name}
                                    {isActive(link.href) && (
                                        <span className="absolute left-0 bottom-0 w-full h-[1.5px] bg-[#ccff00]" />
                                    )}
                                </Link>
                            ))}
                        </div>

                        {/* Center Logo Column */}
                        <div className="w-1/3 flex justify-center text-center">
                            <Link
                                href="/"
                                className={`${logoFontClassName} text-[2.8rem] md:text-[3.5rem] leading-none text-[#ccff00] drop-shadow-md hover:scale-105 transition-transform duration-300`}
                            >
                                Webworks Studio
                            </Link>
                        </div>

                        {/* Right Links Column */}
                        <div className="flex items-center gap-8 xl:gap-12 w-1/3 justify-end">
                            {rightLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className={`font-tenor-sans text-[1.05rem] tracking-wide relative pb-2 transition-colors duration-300 ${
                                        isActive(link.href) ? "text-white" : "text-zinc-300 hover:text-white"
                                    }`}
                                >
                                    {link.name}
                                    {isActive(link.href) && (
                                        <span className="absolute left-0 bottom-0 w-full h-[1.5px] bg-[#ccff00]" />
                                    )}
                                </Link>
                            ))}
                        </div>
                    </div>

                </div>
            </nav>

            {/* --- MOBILE FULL-SCREEN MENU OVERLAY --- */}
            {mobileMenuOpen && (
                <div className="fixed inset-0 bg-black/95 backdrop-blur-md z-[90] flex flex-col items-center justify-center lg:hidden">
                    <div className="flex flex-col items-center gap-8 text-center">
                        {allLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className={`font-test-national text-3xl tracking-widest uppercase transition-colors duration-300 ${
                                    isActive(link.href) ? "text-[#ccff00]" : "text-white hover:text-[#ccff00]"
                                }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </>
    );
}