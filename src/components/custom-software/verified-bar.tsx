const items = [
  {
    title: "250+ Global Clients",
    subtitle: "Trusted worldwide",
    icon: UsersIcon,
  },
  {
    title: "600+ Engineers",
    subtitle: "AI, cloud & software",
    icon: GearsIcon,
  },
  {
    title: "14+ Years",
    subtitle: "Proven delivery experience",
    icon: DocumentIcon,
  },
  {
    title: "SOC 2 Type II, ISO 9001, ISO 27001",
    subtitle: "Compliant",
    icon: CertificateIcon,
  },
  {
    title: "Top Rated",
    subtitle: "On Clutch, G2, Trustpilot",
    icon: MedalIcon,
  },
] as const;

export function VerifiedBar() {
  return (
    <section id="brands" className="relative bg-white">
      <div className="h-px bg-[#0C1013]" />
      <ul className="mx-auto grid w-full max-w-7xl grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
        {items.map(({ title, subtitle, icon: Icon }) => (
          <li
            key={title}
            className="flex items-center gap-3.5 border-[#555555]/20 border-b px-5 py-5 last:border-b-0 sm:px-6 sm:odd:border-r lg:border-r-0 lg:border-b-0 lg:border-l lg:first:border-l-0"
          >
            <Icon />
            <div className="min-w-0">
              <p className="font-heading text-[15px] leading-tight font-bold text-[#0C1013]">
                {title}
              </p>
              <p className="mt-1 text-[11px] font-medium tracking-[0.12em] text-[#555555] uppercase">
                {subtitle}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function IconFrame({ children }: { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden
      className="size-10 shrink-0 text-[#0C1013]"
    >
      {children}
    </svg>
  );
}

function UsersIcon() {
  return (
    <IconFrame>
      <circle cx="14" cy="13" r="3.2" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="25.5" cy="14" r="2.6" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M7.5 27.5c.6-3.4 3.2-5.2 6.5-5.2s5.9 1.8 6.5 5.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M22.5 22.6c2.2-.3 4.2.8 5.1 3.1"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </IconFrame>
  );
}

function GearsIcon() {
  return (
    <IconFrame>
      <circle cx="16" cy="17" r="3.2" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M16 11.2v1.6M16 21.2v1.6M10.2 17h1.6M20.2 17h1.6M12 13l1.1 1.1M18.9 19.9 20 21M20 13l-1.1 1.1M13.1 19.9 12 21"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="26.5" cy="24.5" r="2.4" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M26.5 20.2v1.2M26.5 27.6v1.2M22.2 24.5h1.2M29.6 24.5h1.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </IconFrame>
  );
}

function DocumentIcon() {
  return (
    <IconFrame>
      <path
        d="M13 8.5h10.2L29 14.2V31.5H13V8.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M23 8.8V14h5.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M16.5 19.5h8M16.5 23.5h8M16.5 27.5h5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </IconFrame>
  );
}

function CertificateIcon() {
  return (
    <IconFrame>
      <rect
        x="10"
        y="9"
        width="20"
        height="16"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M15 14.5h10M15 18.5h7"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M17 25v6l3-1.6L23 31v-6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </IconFrame>
  );
}

function MedalIcon() {
  return (
    <IconFrame>
      <circle cx="20" cy="18" r="6.2" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="m20 15.2.8 1.7 1.8.2-1.3 1.3.3 1.8L20 19.3l-1.6.9.3-1.8-1.3-1.3 1.8-.2.8-1.7Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M15.2 23.2 13 32l7-2.4L27 32l-2.2-8.8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </IconFrame>
  );
}
