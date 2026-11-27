import { ArrowRight } from "lucide-react";
import { LinkButton } from "@/components/ui/LinkButton";
import { sectionHref } from "@/config/navigation";
import { getAboutMeFacts } from "@/lib/about-me-code";
import { profile } from "@/data/profile";
import { CodeWindow } from "./CodeWindow";
import { RotatingDescriptor } from "./RotatingDescriptor";

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="container-site pt-16 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28"
    >
      <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-16">
        <div className="animate-rise-visible">
          <p className="flex items-center gap-3 text-sm font-medium text-accent-text">
            <span aria-hidden="true" className="h-px w-8 bg-accent" />
            {profile.greeting}
          </p>
          <h1 id="hero-heading" className="mt-4 text-display font-bold">
            {profile.firstName}{" "}
            <span className="text-accent-text">{profile.lastName}</span>
          </h1>
          <div className="mt-5">
            <RotatingDescriptor items={profile.descriptors} />
          </div>
          <p className="mt-5 max-w-xl text-lead text-fg-secondary">
            {profile.intro}
          </p>
          <div className="mt-9">
            <LinkButton
              href={sectionHref("projects")}
              icon={<ArrowRight className="size-4" />}
            >
              Explore My Work
            </LinkButton>
          </div>
        </div>

        <div className="animate-rise [animation-delay:120ms] lg:pl-4">
          <CodeWindow facts={getAboutMeFacts()} />
        </div>
      </div>
    </section>
  );
}
