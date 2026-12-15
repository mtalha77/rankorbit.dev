import type { LegalDocument } from "@/components/LegalPage/types";

/** Privacy Policy copy for /privacy. */
export const PRIVACY_POLICY: LegalDocument = {
  title: "Privacy Policy",
  subtitle:
    "Rank Orbit Dev (“we,” “us,” or “our”) operates rankorbit.dev. This Privacy Policy explains what personal information we collect, how we use it, and how you can contact us about it. It applies when you visit our website, submit a project inquiry, book a consultation, or contact us by phone or email.",
  updated: "December 8, 2026",
  highlights: [
    { label: "Project inquiries and consultation bookings" },
    { label: "You can request access, correction, or deletion" },
    { label: "Cookies managed via Google Tag Manager" },
    { label: "Contact: hello@rankorbit.dev" },
  ],
  sections: [
    {
      id: "information-we-collect",
      title: "Information We Collect",
      paragraphs: [
        "Project inquiries. When you fill out our contact form, we receive the details you provide, including your name, email address, company name, project description, budget range, and timeline.",
        "Consultation bookings. We use HubSpot to schedule consultations. When you book a call, we receive the contact and appointment details you provide so we can arrange the meeting and follow up with you.",
        "Phone and email communications. If you contact us directly, we may keep your contact details and the information you share so we can respond and refer back to the conversation.",
        "Website activity. Our website and its service providers may receive technical information when you visit, such as your IP address, browser type, device information, referring page, pages visited, and the date and time of your visit.",
      ],
    },
    {
      id: "how-we-use",
      title: "How We Use Your Information",
      paragraphs: [
        "We use personal information to:",
        "Respond to questions and project inquiries.",
        "Schedule consultations and send appointment details.",
        "Review your requirements and prepare a proposed scope, estimate, or timeline.",
        "Follow up about your inquiry or a potential project.",
        "Operate and secure the website, troubleshoot issues, and understand how visitors use it.",
        "Maintain business records and meet applicable legal obligations.",
      ],
    },
    {
      id: "cookies",
      title: "Cookies and Website Tags",
      paragraphs: [
        "We use Google Tag Manager to manage tags on our website. Depending on which tags and third-party features are active, the site may use cookies or similar technologies to support website features or measure how visitors interact with pages.",
        "You can manage or delete cookies in your browser settings. Blocking some cookies may affect how certain website features work.",
        "Browser privacy signals and third-party tracking. [Insert how the site responds to Do Not Track and Global Privacy Control signals, and disclose whether third parties collect personal information about visitors’ activity across websites over time.]",
      ],
    },
    {
      id: "sharing",
      title: "How We Share Information",
      paragraphs: [
        "We may share personal information with providers that help us host and operate the website, manage inquiries, send communications, schedule appointments, or measure website activity. HubSpot processes the information you enter when you book a consultation through our scheduling page.",
        "We may also disclose information when required by law, in response to a valid legal request, or when necessary to investigate misuse or protect our rights and website.",
        "[If applicable, describe any sale or sharing of personal information for targeted advertising and explain how visitors can opt out.]",
      ],
    },
    {
      id: "retention",
      title: "How Long We Keep Your Information",
      paragraphs: [
        "We keep personal information for as long as reasonably needed for the purpose we collected it. For example, we may keep a project inquiry while we discuss the scope or follow up with you. We may retain records longer when necessary to manage an ongoing business relationship, resolve a dispute, or meet legal obligations.",
      ],
    },
    {
      id: "your-choices",
      title: "Your Privacy Choices",
      paragraphs: [
        "You can contact us to request access to, correction of, or deletion of personal information we hold about you. Your rights depend on the laws that apply where you live. We may ask you to verify your identity before completing a request.",
      ],
    },
    {
      id: "third-party",
      title: "Third-Party Websites and Services",
      paragraphs: [
        "Our website may link to other websites or use services provided by other companies. Those companies explain how they handle personal information in their own privacy policies.",
      ],
    },
    {
      id: "changes",
      title: "Changes to This Policy",
      paragraphs: [
        "We will post updates on this page and revise the effective date above. If we make a material change, we will post a notice on this page and provide any additional notice required by applicable law.",
      ],
    },
    {
      id: "contact",
      title: "Contact Us",
      paragraphs: [
        "If you have questions about this Privacy Policy or want to submit a privacy request, contact Rank Orbit Dev.",
        "Number: (929) 506-9779",
        "Email: hello@rankorbit.dev",
      ],
    },
  ],
} as const;
