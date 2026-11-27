import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { projects } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => new URL(path, site.url).toString();
  return [
    { url: url("/"), changeFrequency: "monthly", priority: 1 },
    ...projects
      .filter((project) => project.status !== "planned")
      .map((project) => ({
        url: url(`/projects/${project.slug}`),
        changeFrequency: "monthly" as const,
        priority: 0.8,
      })),
    { url: url("/cv"), changeFrequency: "monthly", priority: 0.6 },
    { url: url("/changelog"), changeFrequency: "monthly", priority: 0.3 },
  ];
}
