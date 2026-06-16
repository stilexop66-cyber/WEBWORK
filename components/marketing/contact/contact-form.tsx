"use client";

import { useState } from "react";
import { ArrowUpRight, Phone, Mail, Clock, MapPin, Loader2, CheckCircle2 } from "lucide-react";
import { submitContactForm } from "@/actions/message-actions";

export default function ContactForm() {
    const [isLoading, setIsLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState("");
    const [errorMessage, setErrorMessage] = useState("");

    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        service: "",
        message: ""
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setErrorMessage("");
        setSuccessMessage("");

        const res = await submitContactForm(formData);
        
        if (res.success) {
            setSuccessMessage(res.message || "Message sent!");
            setFormData({ firstName: "", lastName: "", email: "", phone: "", service: "", message: "" });
        } else {
            setErrorMessage(res.error || "Failed to send message");
        }
        setIsLoading(false);
    };
    // Array for the bottom info cards to keep the JSX clean
    const contactInfo = [
        {
            icon: <Phone className="w-5 h-5 text-black" />,
            title: "Phone",
            detail: "+91-9051819976",
        },
        {
            icon: <Mail className="w-5 h-5 text-black" />,
            title: "Email",
            detail: "webworksstudio986@gmail.com",
        },
        {
            icon: <Clock className="w-5 h-5 text-black" />,
            title: "Timing",
            detail: "10 A.M. - 9:00 P.M.",
        },
        {
            icon: <MapPin className="w-5 h-5 text-black" />,
            title: "Location",
            detail: "Kolkata",
        }
    ];

    return (
        <section className="w-full bg-[#fafafa] text-black py-20 lg:py-15 flex flex-col items-center">
            <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 md:px-12 flex flex-col items-center">

                {/* ========================================================
                    1. HEADER SECTION
                ======================================================== */}
                <div className="flex flex-col items-center text-center w-full mb-12 sm:mb-16">
                    {/* Eyebrow */}
                    <div className="flex items-center gap-4 mb-6">
                        <span className="h-[2px] w-8 md:w-12 bg-[#ccff00]"></span>
                        <span className="text-zinc-500 tracking-[0.2em] text-[11px] sm:text-[13px] font-jetbrains-mono font-bold uppercase">
                            CONTACT US FORM
                        </span>
                    </div>

                    {/* Massive Headline */}
                    <h2 className="font-test-national font-black text-[2.5rem] sm:text-[3.5rem] md:text-[4.5rem] lg:text-[6rem] leading-[1.1] uppercase tracking-wide scale-y-[1.1] origin-top flex flex-col items-center">
                        <span>FILL THE FORM & WE WILL</span>
                        <span className="flex items-center gap-4 mt-1 sm:mt-2">
                            GET
                            <span className="inline-block bg-[#ccff00] text-black px-4 sm:px-6 pt-2 pb-0 sm:pt-3 sm:pb-1 -rotate-[3deg] shadow-sm">
                                IN TOUCH
                            </span>
                        </span>
                    </h2>
                </div>

                {/* ========================================================
                    2. FORM CARD
                ======================================================== */}
                <div className="w-full max-w-242 bg-white shadow-[0_8px_40px_rgba(0,0,0,0.06)] border border-zinc-100 flex flex-col mb-16 lg:mb-24 gap-8 lg:p-8">

                    {/* Form Header Image */}
                    <div className="w-full  h-[200px] sm:h-[280px] md:h-[350px] bg-zinc-200 overflow-hidden">
                        {/* Replace with the actual image of the guy on the phone */}
                        <img
                            src="/contact-form-header.png"
                            alt="Customer Support"
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* Form Inputs Container */}
                    <div className="p-6 sm:p-10 md:p-14 lg:p-2 w-full relative">
                        {successMessage && (
                            <div className="mb-8 p-6 bg-[#ccff00]/10 border border-[#ccff00] flex flex-col items-center justify-center text-center gap-3">
                                <CheckCircle2 className="w-10 h-10 text-[#aacc00]" />
                                <div>
                                    <h3 className="font-test-national font-black text-2xl uppercase">Thank You!</h3>
                                    <p className="font-tenor-sans text-zinc-600">{successMessage}</p>
                                </div>
                            </div>
                        )}
                        
                        {errorMessage && (
                            <div className="mb-8 p-4 bg-red-50 border border-red-200 text-red-600 font-tenor-sans text-center">
                                {errorMessage}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className={`flex flex-col gap-8 w-full ${successMessage ? 'opacity-50 pointer-events-none' : ''}`}>

                            {/* First Row: First & Last Name */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                                <div className="flex flex-col gap-3">
                                    <label htmlFor="firstName" className="font-test-national font-black text-lg sm:text-4xl uppercase tracking-wide scale-y-[1.1] origin-left">
                                        FIRST NAME
                                    </label>
                                    <input
                                        type="text"
                                        id="firstName"
                                        required
                                        value={formData.firstName}
                                        onChange={handleChange}
                                        placeholder="First Name"
                                        className="w-full border border-zinc-200 px-4 py-3 sm:py-4 font-serif text-sm focus:border-black focus:outline-none transition-colors"
                                    />
                                </div>
                                <div className="flex flex-col gap-3">
                                    <label htmlFor="lastName" className="font-test-national font-black text-lg sm:text-4xl uppercase tracking-wide scale-y-[1.1] origin-left">
                                        LAST NAME
                                    </label>
                                    <input
                                        type="text"
                                        id="lastName"
                                        required
                                        value={formData.lastName}
                                        onChange={handleChange}
                                        placeholder="Last Name"
                                        className="w-full border border-zinc-200 px-4 py-3 sm:py-4 font-serif text-sm focus:border-black focus:outline-none transition-colors"
                                    />
                                </div>
                            </div>

                            {/* Email */}
                            <div className="flex flex-col gap-3">
                                <label htmlFor="email" className="font-test-national font-black text-lg sm:text-4xl uppercase tracking-wide scale-y-[1.1] origin-left">
                                    EMAIL
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="abc@gmail.com"
                                    className="w-full border border-zinc-200 px-4 py-3 sm:py-4 font-serif text-sm focus:border-black focus:outline-none transition-colors"
                                />
                            </div>

                            {/* Phone */}
                            <div className="flex flex-col gap-3">
                                <label htmlFor="phone" className="font-test-national font-black text-lg sm:text-4xl uppercase tracking-wide scale-y-[1.1] origin-left">
                                    PHONE
                                </label>
                                <input
                                    type="tel"
                                    id="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="+91 9051819976"
                                    className="w-full border border-zinc-200 px-4 py-3 sm:py-4 font-serif text-sm focus:border-black focus:outline-none transition-colors"
                                />
                            </div>

                            {/* Service Interested In */}
                            <div className="flex flex-col gap-3">
                                <label htmlFor="service" className="font-test-national font-black text-lg sm:text-4xl uppercase tracking-wide scale-y-[1.1] origin-left">
                                    SERVICE INTERESTED IN ?
                                </label>
                                <div className="relative">
                                    <select
                                        id="service"
                                        value={formData.service}
                                        onChange={handleChange}
                                        className="w-full border border-zinc-200 px-4 py-3 sm:py-4 font-serif text-sm focus:border-black focus:outline-none transition-colors appearance-none bg-transparent"
                                    >
                                        <option value="" disabled className="text-zinc-400">Select a service</option>
                                        <option value="website">Website Building</option>
                                        <option value="app">App Building</option>
                                        <option value="marketing">Marketing</option>
                                        <option value="software">Software Building</option>
                                        <option value="branding">Branding</option>
                                        <option value="ux-audit">UX Audit Consultation</option>
                                    </select>
                                    {/* Custom Dropdown Arrow */}
                                    <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                                        <svg className="w-4 h-4 text-zinc-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                    </div>
                                </div>
                            </div>

                            {/* Textarea */}
                            <div className="flex flex-col gap-3">
                                <label htmlFor="message" className="font-test-national font-black text-lg sm:text-4xl uppercase tracking-wide scale-y-[1.1] origin-left">
                                    ANYTHING YOU WANT TO SHARE
                                </label>
                                <textarea
                                    id="message"
                                    required
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Tell us about your project..."
                                    rows={5}
                                    className="w-full border border-zinc-200 px-4 py-3 sm:py-4 font-serif text-sm focus:border-black focus:outline-none transition-colors resize-y"
                                ></textarea>
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="group bg-[#ccff00] text-black font-test-national font-black text-2xl sm:text-3xl tracking-widest uppercase px-8 py-3.5 flex items-center gap-3 hover:bg-black hover:text-[#ccff00] transition-colors shadow-sm self-start mt-2 disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                {isLoading ? (
                                    <>SENDING <Loader2 className="w-5 h-5 animate-spin" /></>
                                ) : (
                                    <>SUBMIT <ArrowUpRight className="w-5 h-5 stroke-[2.5] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /></>
                                )}
                            </button>

                        </form>
                    </div>
                </div>

                {/* ========================================================
                    3. BOTTOM INFO CARDS
                ======================================================== */}
                <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                    {contactInfo.map((info, index) => (
                        <div
                            key={index}
                            className="bg-white shadow-[0_4px_20px_rgba(0,0,0,0.04)] border border-zinc-100 p-6 sm:p-8 flex flex-col items-start gap-4 hover:-translate-y-1 transition-transform duration-300"
                        >
                            <div className="mb-2">
                                {info.icon}
                            </div>
                            <div className="flex flex-col gap-1.5">
                                <h4 className="font-test-national font-black text-[1.1rem] sm:text-[2rem] uppercase tracking-wide scale-y-[1.1] origin-left">
                                    {info.title}
                                </h4>
                                <p className="font-tenor-sans text-zinc-500 text-xs sm:text-[15px] tracking-wide break-all">
                                    {info.detail}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}