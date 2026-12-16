import type { ExperienceEntry } from "@/types/content";

// Taken from Ibrahim's CV (Dec 2026), newest first. Kept short on purpose:
// the full detail lives in the CV. School-era placements are left to the CV.
export const experience: ExperienceEntry[] = [
  {
    id: "masthaven",
    organisation: "Masthaven Finance",
    role: "Servicing & Collections Administrator",
    location: "London",
    dates: { start: "2025-09", end: "2026-11" },
    description:
      "Managed mortgage accounts through their lifecycle, handled high-volume correspondence and customer queries, and supported customers in financial difficulty in line with Consumer Duty requirements.",
    achievements: [
      "Trained and supported three new hires on internal systems, procedures and day-to-day tasks.",
    ],
  },
  {
    id: "res-group",
    organisation: "RES Group",
    role: "IT Intern",
    type: "Summer internships",
    location: "Kings Langley",
    dates: { start: "2022-08", end: "2024-09" },
    description:
      "Three summer placements in IT at a renewable energy company. I built a SharePoint request form that automated site requests for the IT team, worked on Azure access reviews and a Stream migration, built ServiceNow dashboards and reports, and practised front-end development in React with a product team.",
    achievements: [
      "RES Group PACE Award for collaboration, nominated by my team.",
    ],
    technologies: ["servicenow", "sharepoint", "azure", "react"],
  },
];
