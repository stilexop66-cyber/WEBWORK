import JobDetails from "@/components/marketing/careers/job-details";
import CareersHero from "@/components/marketing/careers/careers-hero";
import { getJobs } from "@/actions/job-actions";

export const revalidate = 3600; // Revalidate every hour
export const dynamicParams = true; // Allow new jobs to be generated on demand

export async function generateStaticParams() {
    const response = await getJobs({ activeOnly: true });
    
    if (!response.success || !response.jobs) {
        return [];
    }
    
    return response.jobs.map((job: any) => ({
        slug: job.slug,
    }));
}

interface JobPostingPageProps {
    params: Promise<{ slug: string }>;
}

export default async function JobPostingPage({ params }: JobPostingPageProps) {
    const { slug } = await params;

    return (
        <main className="flex min-h-screen flex-col items-center justify-start w-full bg-[#050505]">
            <CareersHero />
            <JobDetails slug={slug} />
        </main>
    );
}