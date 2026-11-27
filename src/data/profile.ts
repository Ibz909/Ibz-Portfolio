import type { Profile } from "@/types/content";

export const profile: Profile = {
  firstName: "Ibrahim",
  lastName: "Murtaza",
  greeting: "Hello, I'm",
  descriptors: [
    "Computer Science Graduate",
    "Aspiring Software Developer",
    "Front-End Development Enthusiast",
    "AI-Assisted Development Enthusiast",
  ],
  intro:
    "Building thoughtful digital experiences through modern front-end development, practical problem-solving and AI-assisted software development.",
  bio: [
    "I'm a Computer Science graduate with a passion for creating digital experiences that are both visually engaging and genuinely useful. I'm particularly drawn to front-end development, where creativity, design and technical problem-solving come together.",
    "I enjoy taking an idea and turning it into something practical that people can use. I'm exploring AI-assisted development as a way to experiment with new approaches, improve my development process and bring ideas to life.",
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
    role: "Computer Science Graduate",
    focus: [
      "Front-End Development",
      "Useful Digital Products",
      "AI-Assisted Development",
    ],
    mindset: "Build, learn and improve.",
  },
};

export const fullName = `${profile.firstName} ${profile.lastName}`;
