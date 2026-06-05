import ProjectHero from "@/components/marketing/portfolio/project-hero";
import ProjectDetails from "@/components/marketing/portfolio/project-details";
import { getProjects } from "@/actions/project-actions";

export const revalidate = 3600; // Revalidate every hour
export const dynamicParams = true; // Allow new projects to be generated on demand

export async function generateStaticParams() {
    const response = await getProjects({ publishedOnly: true });
    
    if (!response.success || !response.projects) {
        return [];
    }
    
    return response.projects.map((project: any) => ({
        slug: project.slug,
    }));
}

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