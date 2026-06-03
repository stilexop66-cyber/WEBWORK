import ContactHero from "@/components/marketing/contact/contact-hero";
import ContactForm from "@/components/marketing/contact/contact-form";

export const metadata = {
    title: "Contact Us | Webworks Studio",
    description: "Have an idea? Let's connect. Fill out the form and our team will get in touch.",
};

export default function ContactPage() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-start w-full bg-white">
            <ContactHero />
            <ContactForm />
            {/* Footer component handles the bottom of the page automatically if it's in your layout.tsx */}
        </main>
    );
}