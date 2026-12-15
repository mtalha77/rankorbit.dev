/**
 * Internal catalog of existing components that should become project standards
 * when recreating Figma. Do NOT rewrite these yet — document only.
 *
 * Two design systems remain separate until a deliberate unification pass.
 */

export const designStandards = {
  portfolio: {
    primaryCta: {
      component: "PrimaryCtaLink",
      path: "src/components/PrimaryCtaLink/PrimaryCtaLink.tsx",
      notes:
        "Outline rounded-full CTA with ArrowIcon; variants default | compact. Hover #04E885.",
    },
    secondaryCta: {
      component: "ContactSection submit / Header social chips",
      path: "src/components/ContactSection/ContactSection.tsx",
      notes:
        "Same outline language as PrimaryCtaLink; no dedicated SecondaryCta component yet.",
    },
    inputs: {
      component: "ContactSection underline fields",
      path: "src/components/ContactSection/ContactSection.tsx",
      notes:
        "border-b zinc underline inputs — portfolio-only. Not shared with CSD boxed fields.",
    },
    cards: {
      component: "ModelsCards / PortfolioSection cards",
      path: "src/components/ModelsCards/ModelsCards.tsx",
      notes: "rounded-2xl + border zinc + shadow-lg + dark variants.",
    },
    sectionContainer: {
      pattern: "mx-auto max-w-[120rem] px-4 sm:px-6 md:px-8",
      token: "sectionShell.portfolioWide",
      notes: "Portfolio wide rail used across home/models/projects sections.",
    },
    maxWidthWrapper: {
      token: "containers.portfolioMax",
      value: "max-w-[120rem]",
    },
    header: {
      component: "Header",
      path: "src/components/Header/Header.tsx",
    },
    footer: {
      component: "Footer",
      path: "src/components/Footer/Footer.tsx",
    },
    scroll: {
      component: "SmoothScroll",
      path: "src/components/SmoothScroll/SmoothScroll.tsx",
    },
  },
  customSoftware: {
    primaryCta: {
      component: "OpenConnectButton / OpenScopeButton / OpenHireConnectButton",
      path: "src/components/custom-software/open-connect-button.tsx",
      notes:
        "Headless buttons — styling via className. Dominant filled pill: bg #0C1013 → hover #05FF85.",
    },
    secondaryCta: {
      notes:
        "CSD secondary = white/outline chips rounded-[10px] border #555555/20 (scope-form).",
    },
    inputs: {
      token: "csdHireFieldClass | csdScopeFieldClass",
      path: "src/lib/design/classes.ts",
      notes: "Boxed rounded-[14px] white fields with #05FF85 focus ring.",
    },
    cards: {
      component: "service-cards / case-studies articles / vibe-rescue cards",
      path: "src/components/custom-software/service-cards.tsx",
      notes: "rounded-[24px]|[28px], soft CSD shadows, light surfaces.",
    },
    sectionContainer: {
      pattern: "mx-auto max-w-7xl (+ px-4 sm:px-8 on sections)",
      token: "sectionShell.customSoftwareWide",
    },
    maxWidthWrapper: {
      token: "containers.customSoftwareMax",
      value: "max-w-7xl",
    },
    header: {
      component: "SiteHeader",
      path: "src/components/custom-software/site-header.tsx",
    },
    footer: {
      component: "SiteFooter",
      path: "src/components/custom-software/site-footer.tsx",
    },
    scrollReveal: {
      component: "ScrollReveal",
      path: "src/components/custom-software/scroll-reveal.tsx",
    },
    landingShell: {
      component: "LandingShell / landing.css csd-root",
      path: "src/components/custom-software/landing-shell.tsx",
    },
  },
  shared: {
    themeToggle: {
      component: "ThemeToggle",
      path: "src/components/ThemeToggle/ThemeToggle.tsx",
      notes: "Portfolio chrome; CSD landings force light via html.csd-active.",
    },
    isoWidget: {
      component: "Iso27001FloatingWidget",
      path: "src/components/Iso27001Widget/Iso27001FloatingWidget.tsx",
    },
  },
} as const;

/** Future Figma reference (do not implement in this pass) */
export const figmaSource = {
  file: "Rank-Dev",
  url: "https://www.figma.com/design/lLMm33KBcJbV3VOaBR9w1c/Rank-Dev?node-id=211-7694",
  nodeId: "211-7694",
} as const;
