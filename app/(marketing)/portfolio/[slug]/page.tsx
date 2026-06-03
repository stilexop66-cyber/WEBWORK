import ProjectHero from "@/components/marketing/portfolio/project-hero";
import ProjectDetails from "@/components/marketing/portfolio/project-details";

interface ProjectDetailPageProps {
    params: Promise<{ slug: string }>;
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
    const { slug } = await params;

    return (
        <main className="flex min-h-screen flex-col items-center justify-start w-full bg-white">
            <ProjectHero slug={slug} />
            <ProjectDetails slug={slug} />
        </main>
    );
}