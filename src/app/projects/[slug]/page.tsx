import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/case-study/CaseStudy";
import { site } from "@/config/site";
import { projects } from "@/data/projects";
import { canonical } from "@/lib/metadata";
import { assertUniqueProjects, getProjectBySlug } from "@/lib/projects";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  assertUniqueProjects(projects);
  return projects
    .filter((project) => project.status !== "planned")
    .map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(projects, slug);
  if (!project) return {};

  const path = `/projects/${project.slug}`;
  const image = project.screenshots?.find(
    (shot) => shot.src === project.thumbnail,
  );
  return {
    title: `${project.title} case study`,
    description: project.summary,
    alternates: canonical(path),
    openGraph: {
      type: "article",
      siteName: site.name,
      url: path,
      title: `${project.title} · ${project.category}`,
      description: project.summary,
      images: image
        ? [
            {
              url: image.src,
              width: image.width,
              height: image.height,
              alt: image.alt,
            },
          ]
        : undefined,
    },
  };
}

/**
 * Known slugs are prerendered by generateStaticParams. Any other slug
 * renders on request, and awaiting params before anything streams lets
 * notFound() send a real 404 status. That makes this route "blocking"
 * for unknown slugs, which is what we want, so opt out of the instant
 * navigation check.
 */
export const instant = false;

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(projects, slug);
  if (!project || project.status === "planned") notFound();
  return <CaseStudy project={project} />;
}
