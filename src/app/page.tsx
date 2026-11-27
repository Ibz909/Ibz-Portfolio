import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { FeaturedProject } from "@/components/sections/FeaturedProject";
import { Hero } from "@/components/sections/Hero";
import { ProjectExplorer } from "@/components/sections/ProjectExplorer";
import { ShortcutCards } from "@/components/sections/ShortcutCards";
import { Technologies } from "@/components/sections/Technologies";

export default function HomePage() {
  return (
    <>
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
