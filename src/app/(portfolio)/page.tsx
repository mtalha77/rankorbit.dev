import type { Metadata } from "next";
import { canonical } from "@/lib/seo/metadata";
import { HomeJsonLd } from "@/components/HomeJsonLd/HomeJsonLd";
import { FinalCTA } from "@/components/FinalCTA/FinalCTA";
import { Footer } from "@/components/Footer/Footer";
import { About } from "@/components/About/About";
import { Hero } from "@/components/Hero/Hero";
import { VideoSection } from "@/components/VideoSection/VideoSection";
import { TrustedCompanies } from "@/components/TrustedCompanies/TrustedCompanies";
import { TechnologyServices } from "@/components/TechnologyServices/TechnologyServices";
import { Innovation } from "@/components/Innovation/Innovation";
import { Industries } from "@/components/Industries/Industries";
import { Figma } from "@/components/Figma/Figma";
import { HowItWorks } from "@/components/HowItWorks/HowItWorks";
import { Team } from "@/components/Team/Team";
import { FeaturedIn } from "@/components/FeaturedIn/FeaturedIn";
import { Testimonials } from "@/components/Testimonials/Testimonials";
import { FAQs } from "@/components/FAQs/FAQs";
import { HERO_VIDEO_POSTER, HERO_VIDEO_POSTER_MOBILE } from "@/lib/media";
import { preload } from "react-dom";

export const metadata: Metadata = {
  alternates: canonical("/"),
  title: "Custom Software for Startups & Healthcare | Rank Orbit Dev",
  description:
    "Rank Orbit Dev builds custom software, healthcare SaaS, AI products and marketplaces for US startups, with senior engineers from scope to launch.",
};

export default function Home() {
  // Preload the hero's first frame (an image) at high priority. The video
  // itself loads behind it, so the hero is visible without waiting for it.
  preload(HERO_VIDEO_POSTER, {
    as: "image",
    fetchPriority: "high",
    imageSrcSet: `${HERO_VIDEO_POSTER_MOBILE} 720w, ${HERO_VIDEO_POSTER} 1280w`,
    imageSizes: "100vw",
  });

  return (
    <>
      <HomeJsonLd />
      <div className="relative min-h-0 sm:min-h-[70vh]">
        <Hero />
      </div>
      <About />
      <VideoSection />
      <TrustedCompanies />
      <TechnologyServices />
      <Innovation />
      <Industries />
      <Figma />
      <HowItWorks />
      <Team />
      <Testimonials />
      <FeaturedIn />
      <FAQs />
      <FinalCTA />
      <Footer />
    </>
  );
}
