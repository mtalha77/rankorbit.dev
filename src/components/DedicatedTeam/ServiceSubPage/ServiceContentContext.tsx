"use client";

import { createContext, useContext, type ReactNode } from "react";
import { getProjectBySlug } from "@/lib/projects";
import type { ServiceSubPageContent } from "@/components/DedicatedTeam/ServiceSubPage/types";

const ServiceContentContext = createContext<ServiceSubPageContent | null>(null);

export function ServiceContentProvider({
  content,
  children,
}: {
  content: ServiceSubPageContent;
  children: ReactNode;
}) {
  return (
    <ServiceContentContext.Provider value={content}>
      {children}
    </ServiceContentContext.Provider>
  );
}

export function useServiceContent(): ServiceSubPageContent {
  const content = useContext(ServiceContentContext);
  if (!content) {
    throw new Error("useServiceContent must be used within ServiceContentProvider");
  }
  return content;
}

/** Dedicated-shaped adapters so subpage sections can mirror Dedicated/MVP UI. */
export function useServiceSectionData() {
  const c = useServiceContent();
  const faqItems = c.faqs.items;

  return {
    slug: c.slug,
    hero: c.hero,
    quickAnswer: {
      badge: "Quick Questions",
      title: c.quickAnswer.title,
      description: c.quickAnswer.description,
      items: (
        c.quickAnswer.items ?? [
          {
            question: c.quickAnswer.question,
            answer: c.quickAnswer.answer,
          },
          ...(faqItems[0]
            ? [{ question: faqItems[0].question, answer: faqItems[0].answer }]
            : []),
          ...(faqItems[1]
            ? [{ question: faqItems[1].question, answer: faqItems[1].answer }]
            : []),
          ...(faqItems[2]
            ? [{ question: faqItems[2].question, answer: faqItems[2].answer }]
            : []),
        ]
      ).slice(0, 4),
    },
    whatIs: {
      badge: c.about.badge,
      title: c.about.title,
      paragraphs: c.about.paragraphs,
      points: c.about.points,
    },
    whyService: {
      badge: c.whyChooseService.badge,
      title: c.whyChooseService.title,
      items: c.whyChooseService.items.slice(0, 4),
    },
    features: {
      badge: c.features.badge,
      title: c.features.title,
      items: c.features.items,
    },
    technologies: {
      badge: c.technologies.badge,
      title: c.technologies.title,
      description: c.technologies.description,
      groups: c.technologies.groups,
    },
    process: {
      badge: c.process.badge,
      title: c.process.title,
      steps: c.process.steps,
    },
    industries: {
      badge: c.industries.badge,
      title: c.industries.title,
      description: c.industries.description,
      items: c.industries.items.map((item) => ({
        title: item.title,
        detail: item.description,
      })),
    },
    engagement: {
      badge: c.engagement.badge,
      title: c.engagement.title,
      description: c.engagement.description,
      items: c.engagement.items.map((item, index) => ({
        label: item.title,
        href: `#engagement-${index}`,
        description: item.description,
      })),
    },
    pricing: {
      badge: c.pricing.badge,
      title: c.pricing.title,
      description: c.pricing.description,
      models: c.pricing.models,
    },
    caseStudies: {
      badge: c.caseStudies.badge,
      title: c.caseStudies.title,
      description: c.caseStudies.description,
      cta: { label: "See Our Work", href: "/projects" },
      items: c.caseStudies.items.map((item) => {
        const project = item.slug ? getProjectBySlug(item.slug) : undefined;
        return {
          title: item.title,
          // Real outcome from the published case study, shown after the summary.
          summary: item.outcome ? `${item.summary} ${item.outcome}` : item.summary,
          href: project ? `/projects/${project.slug}` : "/projects",
          image: project?.heroSrc as string | undefined,
        };
      }),
    },
    whyUs: {
      badge: c.whyChooseUs.badge,
      title: c.whyChooseUs.title,
      items: c.whyChooseUs.items,
    },
    faqs: c.faqs,
    relatedServices: {
      badge: c.relatedServices.badge,
      title: c.relatedServices.title,
      items: c.relatedServices.items.slice(0, 3),
    },
    resources: {
      badge: c.relatedBlogs.badge,
      title: c.relatedBlogs.title,
      description: c.relatedBlogs.description,
      items: c.relatedBlogs.items,
    },
  };
}
