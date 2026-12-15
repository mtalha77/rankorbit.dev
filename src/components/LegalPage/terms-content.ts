import type { LegalDocument } from "@/components/LegalPage/types";

/** Terms & Conditions copy for /terms. */
export const TERMS_AND_CONDITIONS: LegalDocument = {
  title: "Terms and Conditions",
  subtitle:
    "These Terms and Conditions govern your use of rankorbit.dev, operated by Rank Orbit Dev (“we,” “us,” or “our”). They cover browsing the website, sending a project inquiry, and booking a consultation. If you hire us for a project, the agreement for that project governs the work.",
  updated: "December 8, 2026",
  highlights: [
    { label: "Inquiries and bookings start a conversation, not paid work" },
    { label: "Signed project agreements control project terms" },
    { label: "Website content and branding are protected" },
    { label: "Contact: hello@rankorbit.dev" },
  ],
  sections: [
    {
      id: "website-use",
      title: "1. Website Use",
      paragraphs: [
        "You may browse our website, review our services and portfolio, and contact us about a potential project. If you submit an inquiry on behalf of a business, you must have permission to share the information you provide.",
        "Use the website lawfully. Do not impersonate another person or business, submit misleading information, send spam or harmful files, interfere with the website, or attempt to access restricted systems or information.",
      ],
    },
    {
      id: "inquiries",
      title: "2. Project Inquiries and Consultations",
      paragraphs: [
        "Submitting an inquiry or booking a call starts a conversation about your project. A booking reserves a consultation time and does not commit either party to paid work.",
        "To help us assess the project, provide accurate information about what you want to build, your budget, and your target timeline. Any scope, estimate, or delivery date discussed during an initial call is preliminary and may change after we review your requirements.",
      ],
    },
    {
      id: "agreements",
      title: "3. Project Agreements, Fees, and Deliverables",
      paragraphs: [
        "Before work begins, we confirm the project terms in a separate agreement. That agreement sets out the scope, deliverables, fees, payment schedule, milestones, and responsibilities. It also governs any applicable revisions, cancellations, refunds, support, and ownership of project deliverables.",
        "If these website terms and a signed project agreement differ on a matter relating to the project, the signed project agreement controls.",
      ],
    },
    {
      id: "ip",
      title: "4. Website Content and Intellectual Property",
      paragraphs: [
        "Rank Orbit Dev or its licensors own the website content, including original text, graphics, designs, and branding. Client names, logos, and materials shown in our portfolio may belong to their respective owners.",
        "You may view and share links to our public pages. Obtain permission from the relevant rights holder before copying, republishing, or commercially using protected website content, unless applicable law permits your use. Ownership and licensing of work we create for clients are determined by the relevant project agreement.",
      ],
    },
    {
      id: "information-you-submit",
      title: "5. Information You Submit",
      paragraphs: [
        "Only submit information and materials you have permission to share. We may use the details you provide to review your inquiry, respond to you, and discuss a potential project.",
        "Keep passwords, payment card numbers, confidential source code, and sensitive client information out of the public contact form. If we need sensitive materials to assess a project, we can agree on how to share them.",
      ],
    },
    {
      id: "third-party",
      title: "6. Third-Party Services and Links",
      paragraphs: [
        "We use third-party services for some website functions, including HubSpot for consultation bookings. When you use a third-party service or follow an external link, the provider’s terms and privacy policy may apply. Each provider is responsible for operating its own service.",
      ],
    },
    {
      id: "availability",
      title: "7. Website Availability and Information",
      paragraphs: [
        "We may update website content, change how a feature works, or temporarily restrict access for maintenance or security. We aim to keep our service descriptions and portfolio current, but information may change, and website access may be interrupted.",
        "Portfolio examples describe past work. Any commitments about your project’s deliverables, schedule, or performance are set out in your project agreement.",
      ],
    },
    {
      id: "liability",
      title: "8. Limitation of Liability",
      paragraphs: [
        "To the extent permitted by applicable law, Rank Orbit Dev is not liable for indirect or consequential losses arising from the use of this website or a temporary interruption in access. Any liability relating to client work is governed by the relevant project agreement and applicable law. These terms preserve any rights and remedies that applicable law protects.",
      ],
    },
    {
      id: "privacy",
      title: "9. Privacy",
      paragraphs: [
        "Our Privacy Policy explains what personal information we collect through rankorbit.dev, how we use it, and how to contact us about privacy requests.",
      ],
    },
    {
      id: "changes",
      title: "10. Changes to These Terms",
      paragraphs: [
        "We may update these Terms and Conditions as our website or business practices change. We will post the revised terms on this page and update the effective date. Changes to a signed project agreement follow the process set out in that agreement.",
      ],
    },
    {
      id: "contact",
      title: "11. Contact Us",
      paragraphs: [
        "For questions about these Terms and Conditions, contact Rank Orbit Dev.",
        "Contact Number: (929) 506-9779",
        "Email: hello@rankorbit.dev",
      ],
    },
  ],
} as const;
