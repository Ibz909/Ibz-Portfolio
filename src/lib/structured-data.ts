import { site } from "@/config/site";
import { education } from "@/data/education";
import { fullName } from "@/data/profile";
import { socials } from "@/data/socials";

/** schema.org Person for the homepage. Public, confirmed details only. */
export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: fullName,
    url: site.url,
    description: site.description,
    sameAs: Object.values(socials).map((social) => social.href),
    alumniOf: education.map((entry) => ({
      "@type": "CollegeOrUniversity",
      name: entry.institution,
    })),
  };
}

/**
 * Serialises JSON-LD for a script tag. Escaping `<` stops any value from
 * closing the tag early.
 */
export function serializeJsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
