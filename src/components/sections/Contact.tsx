import { ArrowUpRight, Mail } from "lucide-react";
import { siGithub } from "simple-icons";
import type { ReactNode } from "react";
import { ContactForm } from "@/components/contact/ContactForm";
import { Section } from "@/components/layout/Section";
import { LinkedInIcon } from "@/components/ui/LinkedInIcon";
import { site } from "@/config/site";
import { profile } from "@/data/profile";
import { socials } from "@/data/socials";
import { isContactConfigured } from "@/lib/contact-config";

function ContactLink({
  href,
  icon,
  label,
  detail,
  external,
}: {
  href: string;
  icon: ReactNode;
  label: string;
  detail: string;
  external: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group flex items-center gap-4 py-4"
    >
      <span className="grid size-10 shrink-0 place-items-center rounded-md border border-line-strong bg-surface text-fg transition-colors group-hover:text-accent-text">
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-medium text-fg">{label}</span>
        <span className="block truncate text-sm text-fg-muted">{detail}</span>
      </span>
      <ArrowUpRight
        aria-hidden="true"
        className="size-4 text-fg-muted transition-[color,transform] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-text"
      />
      {external ? <span className="sr-only">(opens in a new tab)</span> : null}
    </a>
  );
}

/**
 * Contact links that always work (email, LinkedIn, GitHub). The message
 * form only appears once email sending is configured (see
 * `isContactConfigured`), so visitors never meet a form that can't send.
 */
export function Contact() {
  const email = site.contact.email;
  const formEnabled = isContactConfigured();

  const links = (
    <ul className="max-w-md divide-y divide-line border-y border-line">
      {email ? (
        <li>
          <ContactLink
            href={`mailto:${email}`}
            icon={<Mail aria-hidden="true" className="size-5" />}
            label="Email"
            detail={email}
            external={false}
          />
        </li>
      ) : null}
      <li>
        <ContactLink
          href={socials.linkedin.href}
          icon={<LinkedInIcon className="size-5" />}
          label="LinkedIn"
          detail="Connect or send me a message"
          external
        />
      </li>
      <li>
        <ContactLink
          href={socials.github.href}
          icon={
            <svg
              viewBox="0 0 24 24"
              className="size-5"
              aria-hidden="true"
              focusable="false"
            >
              <path fill="currentColor" d={siGithub.path} />
            </svg>
          }
          label="GitHub"
          detail={socials.github.href.replace(/^https?:\/\//, "")}
          external
        />
      </li>
    </ul>
  );

  return (
    <Section id="contact" eyebrow="Contact" heading="Let's connect.">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
        {formEnabled ? (
          <>
            <div>
              <p className="max-w-md text-lead text-fg-secondary">
                {profile.contactIntro}
              </p>
              <div className="mt-8">{links}</div>
            </div>
            <div className="rounded-xl border border-line-strong bg-surface/70 p-5 sm:p-8">
              <h3 className="text-lg font-semibold">Send a message</h3>
              <div className="mt-6">
                <ContactForm enabled linkedinUrl={socials.linkedin.href} />
              </div>
            </div>
          </>
        ) : (
          <>
            <p className="max-w-md text-lead text-fg-secondary">
              {profile.contactIntro}
            </p>
            {links}
          </>
        )}
      </div>
    </Section>
  );
}
