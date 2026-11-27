import { FeaturedProject } from "@/components/sections/FeaturedProject";
import { Hero } from "@/components/sections/Hero";
import { ShortcutCards } from "@/components/sections/ShortcutCards";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProject />
      <ShortcutCards />
    </>
  );
}
