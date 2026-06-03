import JobDetails from "@/components/marketing/careers/job-details";
import CareersHero from "@/components/marketing/careers/careers-hero";

interface JobPostingPageProps {
    params: Promise<{ slug: string }>;
}

export default async function JobPostingPage({ params }: JobPostingPageProps) {
    const { slug } = await params;

    return (
        <main className="flex min-h-screen flex-col items-center justify-start w-full bg-[#fafafa]">
            <div className="w-full h-24 bg-black"></div>
            <CareersHero />
            <JobDetails slug={slug} />
        </main>
    );
}