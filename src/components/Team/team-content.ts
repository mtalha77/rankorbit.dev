/**
 * Copy + member data for homepage “THE TEAM” (Figma Rank-Dev).
 */

import { TEAM_IMAGES } from "@/lib/media";

export const TEAM_HEADING_LEAD = "THE";
export const TEAM_HEADING_ACCENT = "TEAM";

export const TEAM_DESCRIPTION =
  "At Rank Orbit Dev, our team combines creativity and technical expertise to deliver exceptional design and development solutions. We work closely together to bring innovative ideas to life.";

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  quote: string;
  imageSrc: string;
  imageAlt: string;
  /** Show the static info panel (Figma featured card). */
  featured?: boolean;
};

export const TEAM_MEMBERS: readonly TeamMember[] = [
  {
    id: "muhammad-talha",
    name: "Muhammad Talha",
    role: "Co-founder",
    quote: "I set the technical direction that turns bold ideas into products that scale.",
    imageSrc: TEAM_IMAGES["muhammad-talha"],
    imageAlt: "Co-founder at Rank Orbit Dev",
    featured: true,
  },
  {
    id: "musa-raza",
    name: "Musa Raza",
    role: "Senior Full Stack Developer",
    quote: "I turn conversations into partnerships that last past the first launch.",
    imageSrc: TEAM_IMAGES["musa-raza"],
    imageAlt: "Senior Full Stack Developer at Rank Orbit Dev",
  },
  {
    id: "abdullah-akhtar",
    name: "Abdullah Akhtar",
    role: "Senior Full Stack Developer",
    quote: "I connect the right partners so every engagement starts with clear value.",
    imageSrc: TEAM_IMAGES["abdullah-akhtar"],
    imageAlt: "Senior Full Stack Developer at Rank Orbit Dev",
  },
  {
    id: "abdullah-sajjad",
    name: "Abdullah Sajjad",
    role: "Backend Engineer",
    quote: "I build reliable systems that stay clean as the product grows.",
    imageSrc: TEAM_IMAGES["abdullah-sajjad"],
    imageAlt: "Backend Engineer at Rank Orbit Dev",
  },
  {
    id: "ahsan-imam",
    name: "Ahsan Imam Sherdil",
    role: "Development Manager",
    quote: "I keep delivery sharp: clear priorities, solid process, and teams that ship.",
    imageSrc: TEAM_IMAGES["ahsan-imam"],
    imageAlt: "Development Manager at Rank Orbit Dev",
  },
  {
    id: "talha-arif",
    name: "Husnain Raza",
    role: "UI/UX Designer",
    quote: "I help clients find the right path from first conversation to a deal that sticks.",
    imageSrc: TEAM_IMAGES["talha-arif"],
    imageAlt: "UI/UX Designer at Rank Orbit Dev",
  },
] as const;
