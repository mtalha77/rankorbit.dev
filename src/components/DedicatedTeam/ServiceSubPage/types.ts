import type { FaqItem } from "@/components/FAQs/faq-data";

export type ServiceSubPageSlug =
  | "hire-react-developers"
  | "hire-full-stack-developers"
  | "next-js-development"
  | "react-development"
  | "node-js-development"
  | "react-native-development"
  | "python-development"
  | "healthcare-software-development"
  | "telehealth-app-development"
  | "ai-mvp-development";

export type ServiceCardItem = {
  title: string;
  description: string;
};

export type ServiceProcessStep = {
  number: string;
  title: string;
  description: string;
};

export type ServiceTechGroup = {
  title: string;
  items: readonly string[];
};

export type ServicePricingModel = {
  title: string;
  detail: string;
  note: string;
};

export type ServiceCaseStudy = {
  /** Published case study slug. When set, the card links to it and uses its cover image. */
  slug?: string;
  title: string;
  summary: string;
  outcome: string;
};

export type ServiceTestimonial = {
  quote: string;
  name: string;
  role: string;
};

export type ServiceRelatedLink = {
  label: string;
  href: string;
  description: string;
};

export type ServiceBlogLink = {
  label: string;
  href: string;
  meta: string;
};

export type ServiceSubPageContent = {
  slug: ServiceSubPageSlug;
  meta: {
    title: string;
    description: string;
  };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
  };
  quickAnswer: {
    badge: string;
    question: string;
    answer: string;
    /** Optional Section 2 heading override. */
    title?: string;
    description?: string;
    /** When set, Section 2 uses these instead of FAQ fallbacks. */
    items?: readonly { question: string; answer: string }[];
  };
  about: {
    badge: string;
    title: string;
    paragraphs: readonly string[];
    points: readonly string[];
  };
  whyChooseService: {
    badge: string;
    title: string;
    description: string;
    items: readonly ServiceCardItem[];
  };
  features: {
    badge: string;
    title: string;
    description: string;
    items: readonly ServiceCardItem[];
  };
  technologies: {
    badge: string;
    title: string;
    description: string;
    groups: readonly ServiceTechGroup[];
  };
  process: {
    badge: string;
    title: string;
    description: string;
    steps: readonly ServiceProcessStep[];
  };
  industries: {
    badge: string;
    title: string;
    description: string;
    items: readonly ServiceCardItem[];
  };
  engagement: {
    badge: string;
    title: string;
    description: string;
    items: readonly ServiceCardItem[];
  };
  pricing: {
    badge: string;
    title: string;
    description: string;
    models: readonly ServicePricingModel[];
  };
  caseStudies: {
    badge: string;
    title: string;
    description: string;
    items: readonly ServiceCaseStudy[];
  };
  testimonials: {
    badge: string;
    title: string;
    description: string;
    items: readonly ServiceTestimonial[];
  };
  whyChooseUs: {
    badge: string;
    title: string;
    description: string;
    items: readonly ServiceCardItem[];
  };
  faqs: {
    badge: string;
    title: string;
    items: readonly FaqItem[];
  };
  relatedServices: {
    badge: string;
    title: string;
    items: readonly ServiceRelatedLink[];
  };
  relatedBlogs: {
    badge: string;
    title: string;
    description: string;
    items: readonly ServiceBlogLink[];
  };
  contactCta: {
    badge: string;
    title: string;
    description: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
  };
};
