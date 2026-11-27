import { NextResponse, type NextRequest } from "next/server";
import { projects } from "@/data/projects";

const published = new Set(
  projects
    .filter((project) => project.status !== "planned")
    .map((project) => project.slug),
);

/**
 * Unknown project slugs get a real 404 status. Without this, the first
 * request for an unknown slug is answered with the route's prerendered
 * shell (status 200) before the page can call notFound().
 */
export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2] ?? "";
  if (published.has(decodeURIComponent(slug))) return NextResponse.next();
  // Rewriting to a path with no route renders the custom 404 page.
  return NextResponse.rewrite(new URL("/_unknown-project", request.url), {
    status: 404,
  });
}

export const config = {
  matcher: "/projects/:slug",
};
