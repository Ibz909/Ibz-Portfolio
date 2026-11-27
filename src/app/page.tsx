import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { FeaturedProject } from "@/components/sections/FeaturedProject";
import { Hero } from "@/components/sections/Hero";
import { ProjectExplorer } from "@/components/sections/ProjectExplorer";
import { ShortcutCards } from "@/components/sections/ShortcutCards";
import { Technologies } from "@/components/sections/Technologies";
import { canonical } from "@/lib/metadata";
import { personJsonLd, serializeJsonLd } from "@/lib/structured-data";
import type { Metadata } from "next";

export const metadata: Metadata = { alternates: canonical("/") };

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        // Built from typed data and escaped by serializeJsonLd.
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(personJsonLd()) }}
      />
      <Hero />
      <FeaturedProject />
      <ShortcutCards />
      <About />
      <Technologies />
      <ProjectExplorer />
      <Experience />
      <Contact />
    </>
  );
}
