import CareersHero from "@/components/marketing/careers/careers-hero";
import JobApplicationForm from "@/components/marketing/careers/job-application-form";

interface JobApplyPageProps {
    params: Promise<{ slug: string }>;
}

export default async function JobApplyPage({ params }: JobApplyPageProps) {
    const { slug } = await params;

    return (
        <main className="flex min-h-screen flex-col items-center justify-start w-full bg-[#fafafa]">
            <div className="w-full h-24 bg-black"></div>
            <CareersHero />
            <JobApplicationForm jobSlug={slug} />
        </main>
    );
}