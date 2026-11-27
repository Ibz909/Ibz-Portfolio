import type { Metadata } from "next";
import { site } from "@/config/site";

/** Canonical URL metadata for a path, once the site has a real domain. */
export function canonical(path: string): Metadata["alternates"] {
  return site.hasDomain ? { canonical: path } : undefined;
}
