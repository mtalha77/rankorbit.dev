import { About } from "@/components/About/About";
import { AboutBeliefs } from "@/components/AboutPage/AboutBeliefs";
import { AboutFounders } from "@/components/AboutPage/AboutFounders";
import { AboutFeaturedWork } from "@/components/AboutPage/AboutFeaturedWork";
import { AboutHero } from "@/components/AboutPage/AboutHero";
import { AboutStoryline } from "@/components/AboutPage/AboutStoryline";
import { AboutWhoFor } from "@/components/AboutPage/AboutWhoFor";
import { ABOUT_PAGE } from "@/components/AboutPage/content";
import { FinalCTA } from "@/components/FinalCTA/FinalCTA";
import { Team } from "@/components/Team/Team";
import { TrustedCompanies } from "@/components/TrustedCompanies/TrustedCompanies";

/**
 * /about — SS-inspired structure in Rank Orbit chrome:
 * hero → who we are → storyline → team → platforms → featured work → beliefs → fit → CTA.
 */
export function AboutPage() {
  const { whoWeAre } = ABOUT_PAGE;

  return (
    <>
      <AboutHero />
      <About
        heading={whoWeAre.heading}
        description={whoWeAre.description}
        sectionId="who-we-are"
        headingId="who-we-are-heading"
      />
      <AboutStoryline />
      <Team
        spacing="standalone"
        description={ABOUT_PAGE.team.description}
      />
      <AboutFounders />
      <TrustedCompanies />
      <AboutFeaturedWork />
      <AboutBeliefs />
      <AboutWhoFor />
      <FinalCTA />
    </>
  );
}
