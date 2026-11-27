import type { Profile } from "@/types/content";

export const profile: Profile = {
  firstName: "Ibrahim",
  lastName: "Murtaza",
  greeting: "Hello, I'm",
  descriptors: [
    "Computer Science Graduate",
    "Front-End Developer",
    "AI-Assisted Builder",
  ],
  intro:
    "I build thoughtful, useful web experiences with modern front-end tools and AI-assisted development.",
  // Drawn from Ibrahim's own background notes (docs/SPEC.md §5).
  bio: [
    "I got into Computer Science through an interest in apps and how they're made. Games and digital products made me curious about what happens behind the screen, and I've always enjoyed creating something of my own.",
    "Front-end development is where that comes together for me: visual design, creativity, problem-solving and functionality in one place. I like turning an idea into something people can actually use, and I'm motivated by building things with a real purpose, including tools for myself, friends and family. I use AI-assisted tools to experiment and turn those ideas into working software.",
    "My ambition is to grow into a versatile developer, combining front-end expertise with full-stack development and the integration of AI into modern applications.",
  ],
  approach: [
    {
      id: "intentional",
      title: "Intentional",
      description: "I think before building and focus on purpose.",
    },
    {
      id: "hands-on",
      title: "Hands-on",
      description: "I learn by creating, experimenting and improving.",
    },
    {
      id: "adaptable",
      title: "Adaptable",
      description: "I adjust when requirements or circumstances change.",
    },
    {
      id: "organised",
      title: "Organised",
      description: "I value structure, planning and attention to detail.",
    },
  ],
  musicNote:
    "Good code. Good music. Usually building with hip hop or UK rap in the background.",
  contactIntro:
    "I'm looking for graduate and junior roles in software and front-end development. If you'd like to talk about an opportunity, a project or anything on this site, I'd be glad to hear from you.",
  footerLine: "Designed with purpose. Built with curiosity.",
  aboutMeCode: {
    stack: ["react", "typescript", "tailwindcss"],
    mindset: "Build, learn and improve.",
    openTo: "Graduate & junior roles",
  },
};

export const fullName = `${profile.firstName} ${profile.lastName}`;
