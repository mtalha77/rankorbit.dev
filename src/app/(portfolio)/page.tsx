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
import { Testimonials } from "@/components/Testimonials/Testimonials";
import { FeaturedIn } from "@/components/FeaturedIn/FeaturedIn";
import { FAQs } from "@/components/FAQs/FAQs";
import { HERO_VIDEO_SRC } from "@/lib/media";
import { preload } from "react-dom";

export const metadata: Metadata = {
  alternates: canonical("/"),
  title: "Trusted Digital Solution Experts for Business Growth Today",
  description:
    "Get reliable digital solutions, web development, branding, and growth-focused services designed to help businesses scale faster. Contact Us Today",
};

export default function Home() {
  preload(HERO_VIDEO_SRC, { as: "video" });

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
