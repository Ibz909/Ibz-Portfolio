import type { Social, SocialId } from "@/types/content";

export const socials: Record<SocialId, Social> = {
  github: {
    id: "github",
    label: "GitHub",
    href: "https://github.com/Ibz909",
    description: "View my projects and source code.",
  },
  linkedin: {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ibrahim-murtaza-159775218/",
    description: "Connect with me professionally.",
  },
};
