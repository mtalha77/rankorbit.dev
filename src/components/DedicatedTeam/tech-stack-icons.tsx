import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function Svg({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
      {...props}
    >
      {children}
    </svg>
  );
}

/** Brand / stack glyphs — all use currentColor for hover inheritance. */
const ICONS = {
  react: (p: IconProps) => (
    <Svg {...p}>
      <circle cx="12" cy="12" r="2.2" fill="currentColor" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="currentColor" strokeWidth="1.4" />
      <ellipse
        cx="12"
        cy="12"
        rx="10"
        ry="4.2"
        stroke="currentColor"
        strokeWidth="1.4"
        transform="rotate(60 12 12)"
      />
      <ellipse
        cx="12"
        cy="12"
        rx="10"
        ry="4.2"
        stroke="currentColor"
        strokeWidth="1.4"
        transform="rotate(120 12 12)"
      />
    </Svg>
  ),
  nextjs: (p: IconProps) => (
    <Svg {...p}>
      <circle cx="12" cy="12" r="9.25" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M8.2 15.5V8.5h1.55l5.05 6.05V8.5H16.3v7h-1.5L9.75 9.5v6h-1.55Z"
        fill="currentColor"
      />
    </Svg>
  ),
  typescript: (p: IconProps) => (
    <Svg {...p}>
      <rect x="3" y="3" width="18" height="18" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M7.2 10.2h9.6M12 10.2V17"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </Svg>
  ),
  tailwind: (p: IconProps) => (
    <Svg {...p}>
      <path
        d="M6.5 13.5c1.8-4.5 4-6.75 6.5-6.75 1.9 0 3.25 1.05 4.5 3.15C18.3 7.8 20 6.75 22 6.75c-1.6 4.5-3.7 6.75-6.2 6.75-1.85 0-3.2-1-4.5-3 1.2 3 2.85 4.5 5 4.5-2.4 2.55-4.85 3.9-7.35 3.9-2.35 0-4.05-1.35-5.45-4.05C5.2 17.1 7.2 18.4 9.4 18.4c-1.7-2.05-2.75-3.55-2.9-4.9Z"
        fill="currentColor"
      />
    </Svg>
  ),
  framer: (p: IconProps) => (
    <Svg {...p}>
      <path
        d="M6 4h12v6.5H12L18 20h-6v-6.5H6V4Z"
        fill="currentColor"
      />
    </Svg>
  ),
  nodejs: (p: IconProps) => (
    <Svg {...p}>
      <path
        d="M12 2.8 19.5 7v10L12 21.2 4.5 17V7L12 2.8Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 10.2c0-1.4.9-2.2 2.5-2.2 1.3 0 2.2.6 2.5 1.6l-1.35.55c-.15-.45-.5-.7-1.1-.7-.65 0-1.05.3-1.05.8 0 1.55 4 1.1 4 3.55 0 1.4-.95 2.25-2.55 2.25-1.45 0-2.5-.7-2.8-1.85l1.4-.55c.2.55.65.9 1.4.9.7 0 1.1-.3 1.1-.85 0-1.55-4-1.05-4-3.5Z"
        fill="currentColor"
      />
    </Svg>
  ),
  python: (p: IconProps) => (
    <Svg {...p}>
      <path
        d="M12 3c-2.8 0-4.5.9-4.5 3.2V8.5h4.6v.4H7.4c-2.5 0-4.15 1.5-4.15 3.85S4.9 16.6 7.4 16.6H9v-2.4c0-2.1 1.8-3.9 3.95-3.9H16.5V8.2C16.5 5 14.8 3 12 3Zm-1.7 2.1a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8Z"
        fill="currentColor"
      />
      <path
        d="M12 21c2.8 0 4.5-.9 4.5-3.2V15.5h-4.6v-.4h4.7c2.5 0 4.15-1.5 4.15-3.85S19.1 7.4 16.6 7.4H15v2.4c0 2.1-1.8 3.9-3.95 3.9H7.5v2.1C7.5 19 9.2 21 12 21Zm1.7-2.1a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8Z"
        fill="currentColor"
      />
    </Svg>
  ),
  postgres: (p: IconProps) => (
    <Svg {...p}>
      <ellipse cx="12" cy="6.5" rx="6.5" ry="2.8" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M5.5 6.5v5.2c0 1.55 2.9 2.8 6.5 2.8s6.5-1.25 6.5-2.8V6.5"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M5.5 11.7v4.6c0 1.55 2.9 2.8 6.5 2.8s6.5-1.25 6.5-2.8v-4.6"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </Svg>
  ),
  redis: (p: IconProps) => (
    <Svg {...p}>
      <path
        d="M4.5 10.5 12 7l7.5 3.5L12 14 4.5 10.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M4.5 13.5 12 17l7.5-3.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M4.5 7.5 12 4l7.5 3.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </Svg>
  ),
  graphql: (p: IconProps) => (
    <Svg {...p}>
      <path
        d="M12 3.5 19.5 8v8L12 20.5 4.5 16V8L12 3.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="3.8" r="1.3" fill="currentColor" />
      <circle cx="19.2" cy="8" r="1.3" fill="currentColor" />
      <circle cx="19.2" cy="16" r="1.3" fill="currentColor" />
      <circle cx="12" cy="20.2" r="1.3" fill="currentColor" />
      <circle cx="4.8" cy="16" r="1.3" fill="currentColor" />
      <circle cx="4.8" cy="8" r="1.3" fill="currentColor" />
    </Svg>
  ),
  expo: (p: IconProps) => (
    <Svg {...p}>
      <path
        d="M7 7.5c1.8-2.2 3.6-3.3 5-3.3 1.4 0 2.4.7 3 2.1.7-1.2 1.9-1.8 3.5-1.8 0 3.4-1.5 6.4-4.4 9.1C11.6 16.2 9.3 18 7 19.5c.35-2.3.7-4.5 1.1-6.6C5.8 11 4.5 9.2 4.5 7.2 5.4 7.2 6.3 7.3 7 7.5Z"
        fill="currentColor"
      />
    </Svg>
  ),
  flutter: (p: IconProps) => (
    <Svg {...p}>
      <path
        d="M14.2 3.5 4.5 13.2l3.3 3.3 13-13H14.2Zm0 8.8L10.2 16.3l4 4.2H20.8l-4-4.2 4-4H14.2Z"
        fill="currentColor"
      />
    </Svg>
  ),
  apple: (p: IconProps) => (
    <Svg {...p}>
      <path
        d="M16.2 12.4c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.85-1.45-.15-2.85.85-3.55.85-.75 0-1.9-.85-3.15-.82-1.6.02-3.1.95-3.9 2.4-1.7 2.95-.45 7.3 1.2 9.7.8 1.15 1.75 2.45 3 2.4 1.2-.05 1.65-.78 3.1-.78s1.85.78 3.15.75c1.3-.02 2.1-1.15 2.9-2.3.9-1.3 1.25-2.55 1.25-2.62-.03-.01-2.4-.9-2.4-3.65ZM14.3 5.6c.65-.8 1.1-1.9.98-3-.95.04-2.15.65-2.85 1.45-.6.7-1.15 1.85-1 2.95 1.05.08 2.15-.5 2.87-1.4Z"
        fill="currentColor"
      />
    </Svg>
  ),
  android: (p: IconProps) => (
    <Svg {...p}>
      <path
        d="M7.2 9.5h9.6v7.2a2 2 0 0 1-2 2H9.2a2 2 0 0 1-2-2V9.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M9.2 6.8 7.5 4.5M14.8 6.8l1.7-2.3"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M8.5 12v4.5M15.5 12v4.5M5.5 10.5v4M18.5 10.5v4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="10" cy="11.5" r="0.7" fill="currentColor" />
      <circle cx="14" cy="11.5" r="0.7" fill="currentColor" />
    </Svg>
  ),
  aws: (p: IconProps) => (
    <Svg {...p}>
      <path
        d="M5 14.5c2.8 2.6 6.2 4 10.2 3.4 2-.3 3.8-1.1 5.3-2.3"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M7.5 8.5 12 6l4.5 2.5V13L12 15.5 7.5 13V8.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </Svg>
  ),
  vercel: (p: IconProps) => (
    <Svg {...p}>
      <path d="M12 4.5 20 19.5H4L12 4.5Z" fill="currentColor" />
    </Svg>
  ),
  docker: (p: IconProps) => (
    <Svg {...p}>
      <path
        d="M3.5 13.5h2.2v2.1H3.5v-2.1Zm2.7 0h2.2v2.1H6.2v-2.1Zm2.7 0h2.2v2.1H8.9v-2.1Zm2.7 0h2.2v2.1h-2.2v-2.1Zm-5.4-2.6h2.2v2.1H6.2v-2.1Zm2.7 0h2.2v2.1H8.9v-2.1Zm2.7 0h2.2v2.1h-2.2v-2.1Zm0-2.6h2.2v2.1h-2.2V8.3Z"
        fill="currentColor"
      />
      <path
        d="M3.2 16.2c.4 2.1 2.3 3.5 5.5 3.5 4.4 0 7.6-1.9 9.1-5.4 1.1.05 3.5-.15 4.5-2.35-2 .95-4.1.5-5.1.2-.55-1.55-2-3.55-4.55-3.55-.2 0-.4 0-.6.05"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </Svg>
  ),
  cicd: (p: IconProps) => (
    <Svg {...p}>
      <path
        d="M7 7a5 5 0 0 1 8.5-2.5M17 17a5 5 0 0 1-8.5 2.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M15.5 4.5 16 7.5l-3-.4M8.5 19.5 8 16.5l3 .4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  ),
  observability: (p: IconProps) => (
    <Svg {...p}>
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M3.5 12h4.2M16.3 12h4.2M12 3.5v4.2M12 16.3v4.2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.3" />
    </Svg>
  ),
  rest: (p: IconProps) => (
    <Svg {...p}>
      <path
        d="M7 8h10M7 12h10M7 16h6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <rect x="3.5" y="4.5" width="17" height="15" rx="2" stroke="currentColor" strokeWidth="1.4" />
    </Svg>
  ),
  openai: (p: IconProps) => (
    <Svg {...p}>
      <path
        d="M12 4.2c1.4-0.8 3.1-.8 4.5 0 .7.4 1.2 1 1.55 1.7M18.9 8.4c.8 1.4.8 3.1 0 4.5-.4.7-1 1.2-1.7 1.55M16.5 18.9c-1.4.8-3.1.8-4.5 0-.7-.4-1.2-1-1.55-1.7M5.1 15.6c-.8-1.4-.8-3.1 0-4.5.4-.7 1-1.2 1.7-1.55M7.5 5.1c1.4-.8 3.1-.8 4.5 0"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="2.2" fill="currentColor" />
    </Svg>
  ),
  push: (p: IconProps) => (
    <Svg {...p}>
      <path
        d="M12 4v2.5M8.5 6.2 10 8M15.5 6.2 14 8"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M7 10.5a5 5 0 0 1 10 0v3.2l1.5 2.3H5.5L7 13.7v-3.2Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M10.2 18.5a1.8 1.8 0 0 0 3.6 0" stroke="currentColor" strokeWidth="1.4" />
    </Svg>
  ),
  appstore: (p: IconProps) => (
    <Svg {...p}>
      <rect x="4" y="3.5" width="16" height="17" rx="3" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M8 14.5 12 7.5l4 7M9.2 12.5h5.6"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  ),
  vite: (p: IconProps) => (
    <Svg {...p}>
      <path d="M12 3.5 20.5 19H3.5L12 3.5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M12 8.5 15.5 16h-7L12 8.5Z" fill="currentColor" />
    </Svg>
  ),
  webpack: (p: IconProps) => (
    <Svg {...p}>
      <path d="M12 3 20 7.5v9L12 21 4 16.5v-9L12 3Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M12 8v8M8.5 9.5 12 12l3.5-2.5M8.5 14.5 12 12l3.5 2.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </Svg>
  ),
  eslint: (p: IconProps) => (
    <Svg {...p}>
      <path d="M12 3.2 19.5 7.5v9L12 20.8 4.5 16.5v-9L12 3.2Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M9 12h6M12 9v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </Svg>
  ),
  mongodb: (p: IconProps) => (
    <Svg {...p}>
      <path
        d="M12 3.5c2.5 2.2 4.5 5.2 4.5 8.6 0 3.2-1.8 5.5-4.5 8.4-2.7-2.9-4.5-5.2-4.5-8.4 0-3.4 2-6.4 4.5-8.6Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path d="M12 6.5v12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </Svg>
  ),
  kubernetes: (p: IconProps) => (
    <Svg {...p}>
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.3" strokeDasharray="3 3" />
    </Svg>
  ),
  jest: (p: IconProps) => (
    <Svg {...p}>
      <path d="M8 16.5c0-2.5 1.8-4 4-4s4 1.5 4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="9" cy="9" r="1.2" fill="currentColor" />
      <circle cx="15" cy="9" r="1.2" fill="currentColor" />
      <rect x="7" y="5.5" width="10" height="13" rx="2" stroke="currentColor" strokeWidth="1.4" />
    </Svg>
  ),
  playwright: (p: IconProps) => (
    <Svg {...p}>
      <circle cx="9" cy="11" r="3.2" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="16" cy="13.5" r="2.6" stroke="currentColor" strokeWidth="1.4" />
      <path d="M5 18.5h14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </Svg>
  ),
  storybook: (p: IconProps) => (
    <Svg {...p}>
      <rect x="5" y="3.5" width="14" height="17" rx="2" stroke="currentColor" strokeWidth="1.4" />
      <path d="M9 8h6M9 12h6M9 16h4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </Svg>
  ),
  github: (p: IconProps) => (
    <Svg {...p}>
      <path
        d="M12 3.5c-4.7 0-8.5 3.8-8.5 8.5 0 3.75 2.4 6.9 5.8 8.05.4.08.55-.18.55-.4v-1.45c-2.35.5-2.85-1.15-2.85-1.15-.4-.95-.95-1.2-.95-1.2-.8-.55.06-.54.06-.54.85.06 1.3.88 1.3.88.76 1.3 2 0.92 2.5.7.08-.55.3-.92.55-1.13-1.88-.21-3.85-.94-3.85-4.18 0-.92.33-1.68.88-2.27-.09-.22-.38-1.1.08-2.28 0 0 .72-.23 2.35.88a8.1 8.1 0 0 1 4.28 0c1.63-1.11 2.35-.88 2.35-.88.46 1.18.17 2.06.08 2.28.55.59.88 1.35.88 2.27 0 3.25-1.98 3.96-3.87 4.17.31.27.58.79.58 1.6v2.37c0 .22.15.48.55.4A8.52 8.52 0 0 0 20.5 12c0-4.7-3.8-8.5-8.5-8.5Z"
        fill="currentColor"
      />
    </Svg>
  ),
  sentry: (p: IconProps) => (
    <Svg {...p}>
      <path
        d="M4.5 18.5 12 5.5l7.5 13H4.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M9.2 18.5 12 13.5l2.8 5" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </Svg>
  ),
  nestjs: (p: IconProps) => (
    <Svg {...p}>
      <path d="M5 6.5h14v3H5v-3Zm0 5h14v3H5v-3Zm0 5h14v3H5v-3Z" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="8" cy="8" r="0.9" fill="currentColor" />
      <circle cx="8" cy="13" r="0.9" fill="currentColor" />
      <circle cx="8" cy="18" r="0.9" fill="currentColor" />
    </Svg>
  ),
  express: (p: IconProps) => (
    <Svg {...p}>
      <path d="M4.5 12h15M7 8.5 4.5 12 7 15.5M17 8.5l2.5 3.5L17 15.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  ),
  fastify: (p: IconProps) => (
    <Svg {...p}>
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M7 12h10M12 7v10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </Svg>
  ),
  django: (p: IconProps) => (
    <Svg {...p}>
      <path
        d="M10 5h2.2v9.2c0 1.9-.9 3-2.7 3-.6 0-1.2-.1-1.6-.3l.3-1.7c.25.08.55.15.9.15.7 0 1.1-.35 1.1-1.35V5Zm4.8 3.2c.85-.55 1.9-.85 2.95-.85 2.1 0 3.45 1.15 3.45 3.15v4.5H18.9v-4.1c0-1.1-.55-1.7-1.55-1.7-.8 0-1.4.35-2.05.9v5H13v-7.9c.55-.35 1.15-.6 1.8-.8Z"
        fill="currentColor"
      />
    </Svg>
  ),
  fastapi: (p: IconProps) => (
    <Svg {...p}>
      <path d="M5 16.5 12 4.5l7 12H5Z" fill="currentColor" />
      <path d="M12 11v5.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity="0.35" />
    </Svg>
  ),
  flask: (p: IconProps) => (
    <Svg {...p}>
      <path d="M10 4.5h4M12 4.5v4.5M8 20.5h8l-1.5-7.5h-5L8 20.5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M9.5 9h5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </Svg>
  ),
  prisma: (p: IconProps) => (
    <Svg {...p}>
      <rect x="4" y="5" width="16" height="14" rx="2" stroke="currentColor" strokeWidth="1.4" />
      <path d="M4 10h16" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="7" cy="7.5" r="0.7" fill="currentColor" />
      <circle cx="9.5" cy="7.5" r="0.7" fill="currentColor" />
    </Svg>
  ),
  elasticsearch: (p: IconProps) => (
    <Svg {...p}>
      <path d="M7 7h10v10H7V7Z" stroke="currentColor" strokeWidth="1.4" />
      <path d="M10 10h4v4h-4v-4Z" fill="currentColor" />
      <path d="M4.5 9.5H7M17 9.5h2.5M4.5 14.5H7M17 14.5h2.5M9.5 4.5V7M14.5 4.5V7M9.5 17v2.5M14.5 17v2.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </Svg>
  ),
  terraform: (p: IconProps) => (
    <Svg {...p}>
      <path d="M9 4.5h4.5v5H9v-5Zm5.5 5H19v5h-4.5v-5ZM9 9.5h4.5v5H9v-5Zm0 5h4.5v5H9v-5Z" fill="currentColor" />
    </Svg>
  ),
  kafka: (p: IconProps) => (
    <Svg {...p}>
      <circle cx="7" cy="12" r="2.2" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="17" cy="7" r="2.2" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="17" cy="17" r="2.2" stroke="currentColor" strokeWidth="1.4" />
      <path d="M9.2 12H14.5M15.2 8.5l-3.5 2.5M15.2 15.5l-3.5-2.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </Svg>
  ),
  rabbitmq: (p: IconProps) => (
    <Svg {...p}>
      <path d="M8 10.5c0-2.5 1.5-4.5 4-4.5s4 2 4 4.5" stroke="currentColor" strokeWidth="1.4" />
      <ellipse cx="12" cy="15" rx="5.5" ry="4" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="10" cy="14.5" r="0.7" fill="currentColor" />
      <circle cx="14" cy="14.5" r="0.7" fill="currentColor" />
    </Svg>
  ),
  grpc: (p: IconProps) => (
    <Svg {...p}>
      <path d="M6 8.5h12M6 12h12M6 15.5h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M9 6v12M15 6v12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </Svg>
  ),
  socketio: (p: IconProps) => (
    <Svg {...p}>
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M10 8.5 14.5 12 10 15.5" fill="currentColor" />
    </Svg>
  ),
  openapi: (p: IconProps) => (
    <Svg {...p}>
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 4.5v2.5M12 17v2.5M4.5 12h2.5M17 12h2.5M6.8 6.8l1.8 1.8M15.4 15.4l1.8 1.8M17.2 6.8l-1.8 1.8M8.6 15.4l-1.8 1.8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </Svg>
  ),
  remix: (p: IconProps) => (
    <Svg {...p}>
      <path d="M6 6.5h12v3.2c0 2-1.2 3.3-3.4 3.3H6V6.5Zm0 7.8h7.2c2.4 0 4.3 1.4 4.3 3.7V19H6v-4.7Z" fill="currentColor" />
    </Svg>
  ),
  redux: (p: IconProps) => (
    <Svg {...p}>
      <ellipse cx="12" cy="12" rx="8" ry="3.5" stroke="currentColor" strokeWidth="1.3" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="8" ry="3.5" stroke="currentColor" strokeWidth="1.3" transform="rotate(-60 12 12)" />
      <circle cx="12" cy="12" r="2" fill="currentColor" />
    </Svg>
  ),
  zustand: (p: IconProps) => (
    <Svg {...p}>
      <circle cx="12" cy="10" r="5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M8 16.5c1.2 1.5 2.5 2.2 4 2.2s2.8-.7 4-2.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="10" cy="9.5" r="0.8" fill="currentColor" />
      <circle cx="14" cy="9.5" r="0.8" fill="currentColor" />
    </Svg>
  ),
  zod: (p: IconProps) => (
    <Svg {...p}>
      <path d="M6.5 7h11L6.5 17h11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  ),
  cypress: (p: IconProps) => (
    <Svg {...p}>
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M9 12.5c.5 1.5 1.5 2.3 3 2.3s2.5-.8 3-2.3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="9.5" cy="10" r="0.9" fill="currentColor" />
      <circle cx="14.5" cy="10" r="0.9" fill="currentColor" />
    </Svg>
  ),
  vitest: (p: IconProps) => (
    <Svg {...p}>
      <path d="M12 3.5 20 8v8l-8 4.5L4 16V8l8-4.5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M9 12.2 11.1 14.5 15.2 9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  ),
  chromatic: (p: IconProps) => (
    <Svg {...p}>
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="12" cy="12" r="3.5" fill="currentColor" />
    </Svg>
  ),
  radix: (p: IconProps) => (
    <Svg {...p}>
      <circle cx="8.5" cy="8.5" r="3" fill="currentColor" />
      <rect x="13" y="5.5" width="5.5" height="13" rx="2.75" fill="currentColor" />
    </Svg>
  ),
  mui: (p: IconProps) => (
    <Svg {...p}>
      <path d="M4.5 16.5V7.5L9 12l3-3.5 3 3.5 4.5-4.5v9" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </Svg>
  ),
  websockets: (p: IconProps) => (
    <Svg {...p}>
      <path d="M5 10c2-3 4-4.5 7-4.5S17 7 19 10M7.5 13c1.4-2 2.8-3 4.5-3s3.1 1 4.5 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="12" cy="17" r="1.4" fill="currentColor" />
    </Svg>
  ),
  celery: (p: IconProps) => (
    <Svg {...p}>
      <path d="M12 4.5c3.5 0 6.5 2.2 6.5 5.5S15.5 15.5 12 15.5 5.5 13.2 5.5 10 8.5 4.5 12 4.5Z" stroke="currentColor" strokeWidth="1.4" />
      <path d="M8 15.5c0 2.2 1.8 3.8 4 3.8s4-1.6 4-3.8" stroke="currentColor" strokeWidth="1.4" />
    </Svg>
  ),
  airflow: (p: IconProps) => (
    <Svg {...p}>
      <path d="M5 16c2.5-5 5-7.5 7-7.5s4.5 2.5 7 7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="8" cy="10" r="1.5" fill="currentColor" />
      <circle cx="12" cy="7" r="1.5" fill="currentColor" />
      <circle cx="16" cy="10" r="1.5" fill="currentColor" />
    </Svg>
  ),
  pytorch: (p: IconProps) => (
    <Svg {...p}>
      <path d="M12 4.5c3.5 2 5.5 4.8 5.5 8.2 0 3.6-2.4 6.3-5.5 6.3S6.5 16.3 6.5 12.7c0-2 .7-3.8 2-5.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M12 4.5 14.5 7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="12" cy="12.5" r="2" fill="currentColor" />
    </Svg>
  ),
  pandas: (p: IconProps) => (
    <Svg {...p}>
      <path d="M8 4.5v15M16 4.5v15M8 8h8M8 12h8M8 16h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </Svg>
  ),
  numpy: (p: IconProps) => (
    <Svg {...p}>
      <path d="M6 18.5 12 5.5l6 13" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M8.5 13.5h7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </Svg>
  ),
  langchain: (p: IconProps) => (
    <Svg {...p}>
      <path d="M8 8.5a3 3 0 0 1 3-3h2a3 3 0 0 1 3 3v1H8v-1Zm0 6h10v1a3 3 0 0 1-3 3h-2a3 3 0 0 1-3-3v-1Z" stroke="currentColor" strokeWidth="1.4" />
      <path d="M12 9.5v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </Svg>
  ),
  snowflake: (p: IconProps) => (
    <Svg {...p}>
      <path d="M12 3.5v17M5.5 7.5l13 9M18.5 7.5l-13 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="12" cy="12" r="2" fill="currentColor" />
    </Svg>
  ),
  bigquery: (p: IconProps) => (
    <Svg {...p}>
      <ellipse cx="12" cy="7" rx="6" ry="2.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M6 7v5c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5V7M6 12v5c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-5" stroke="currentColor" strokeWidth="1.4" />
    </Svg>
  ),
  prefect: (p: IconProps) => (
    <Svg {...p}>
      <path d="M7 17.5 12 5.5l5 12" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M9 13h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </Svg>
  ),
  scikit: (p: IconProps) => (
    <Svg {...p}>
      <circle cx="8" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="16" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="12" cy="16" r="2.5" stroke="currentColor" strokeWidth="1.4" />
    </Svg>
  ),
  pydantic: (p: IconProps) => (
    <Svg {...p}>
      <path d="M7 7h10v3.5L12 17 7 10.5V7Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </Svg>
  ),
  default: (p: IconProps) => (
    <Svg {...p}>
      <rect x="4.5" y="4.5" width="15" height="15" rx="2.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M8 12h8M12 8v8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </Svg>
  ),
} as const;

type IconKey = keyof typeof ICONS;

const ALIASES: Record<string, IconKey> = {
  react: "react",
  "react 18": "react",
  "react native": "react",
  "next.js": "nextjs",
  nextjs: "nextjs",
  typescript: "typescript",
  "tailwind css": "tailwind",
  tailwind: "tailwind",
  "framer motion": "framer",
  framer: "framer",
  "node.js": "nodejs",
  nodejs: "nodejs",
  node: "nodejs",
  python: "python",
  postgresql: "postgres",
  postgres: "postgres",
  redis: "redis",
  graphql: "graphql",
  expo: "expo",
  flutter: "flutter",
  ios: "apple",
  android: "android",
  aws: "aws",
  vercel: "vercel",
  docker: "docker",
  "ci/cd": "cicd",
  cicd: "cicd",
  observability: "observability",
  rest: "rest",
  openai: "openai",
  vite: "vite",
  webpack: "webpack",
  eslint: "eslint",
  mongodb: "mongodb",
  kubernetes: "kubernetes",
  jest: "jest",
  playwright: "playwright",
  storybook: "storybook",
  "github actions": "github",
  github: "github",
  sentry: "sentry",
  nestjs: "nestjs",
  express: "express",
  fastify: "fastify",
  django: "django",
  fastapi: "fastapi",
  flask: "flask",
  remix: "remix",
  "redux toolkit": "redux",
  redux: "redux",
  zustand: "zustand",
  zod: "zod",
  cypress: "cypress",
  vitest: "vitest",
  chromatic: "chromatic",
  "radix ui": "radix",
  radix: "radix",
  mui: "mui",
  websockets: "websockets",
  websocket: "websockets",
  celery: "celery",
  airflow: "airflow",
  pytorch: "pytorch",
  pandas: "pandas",
  numpy: "numpy",
  langchain: "langchain",
  snowflake: "snowflake",
  bigquery: "bigquery",
  prefect: "prefect",
  "scikit-learn": "scikit",
  scikit: "scikit",
  pydantic: "pydantic",
  "django rest framework": "django",
  prisma: "prisma",
  elasticsearch: "elasticsearch",
  datadog: "observability",
  terraform: "terraform",
  kafka: "kafka",
  rabbitmq: "rabbitmq",
  grpc: "grpc",
  "socket.io": "socketio",
  socketio: "socketio",
  openapi: "openapi",
  "tanstack query": "rest",
  "react hook form": "react",
  "testing library": "jest",
  "push notifications": "push",
  "app store delivery": "appstore",
};

const KEYWORD_RULES: ReadonlyArray<{ match: RegExp; key: IconKey }> = [
  { match: /react\s*native|react/i, key: "react" },
  { match: /next\.?\s*js/i, key: "nextjs" },
  { match: /type\s*script/i, key: "typescript" },
  { match: /tailwind/i, key: "tailwind" },
  { match: /framer/i, key: "framer" },
  { match: /node/i, key: "nodejs" },
  { match: /python/i, key: "python" },
  { match: /postgres/i, key: "postgres" },
  { match: /redis/i, key: "redis" },
  { match: /graphql/i, key: "graphql" },
  { match: /expo/i, key: "expo" },
  { match: /flutter/i, key: "flutter" },
  { match: /\bios\b/i, key: "apple" },
  { match: /android/i, key: "android" },
  { match: /\baws\b/i, key: "aws" },
  { match: /vercel/i, key: "vercel" },
  { match: /docker/i, key: "docker" },
  { match: /ci\s*\/?\s*cd|github actions/i, key: "cicd" },
  { match: /observab|opentelemetry|sentry/i, key: "observability" },
  { match: /openai|llm/i, key: "openai" },
  { match: /push notif/i, key: "push" },
  { match: /app store/i, key: "appstore" },
  { match: /\brest\b/i, key: "rest" },
  { match: /mongo/i, key: "mongodb" },
  { match: /kubernetes|k8s/i, key: "kubernetes" },
  { match: /terraform/i, key: "terraform" },
  { match: /kafka/i, key: "kafka" },
  { match: /vite/i, key: "vite" },
  { match: /jest/i, key: "jest" },
  { match: /playwright/i, key: "playwright" },
  { match: /storybook/i, key: "storybook" },
  { match: /nestjs/i, key: "nestjs" },
  { match: /fastify/i, key: "fastify" },
  { match: /prisma/i, key: "prisma" },
  { match: /elastic/i, key: "elasticsearch" },
  { match: /datadog/i, key: "observability" },
  { match: /django/i, key: "django" },
  { match: /fastapi/i, key: "fastapi" },
  { match: /flask/i, key: "flask" },
  { match: /pytorch/i, key: "pytorch" },
  { match: /langchain/i, key: "langchain" },
];

function resolveIconKey(name: string): IconKey {
  const normalized = name.trim().toLowerCase();
  if (ALIASES[normalized]) return ALIASES[normalized];

  for (const rule of KEYWORD_RULES) {
    if (rule.match.test(name)) return rule.key;
  }

  return "default";
}

type TechStackIconProps = {
  name: string;
  className?: string;
};

/** Resolves a brand/stack glyph for a technology label. */
export function TechStackIcon({ name, className = "size-3.5" }: TechStackIconProps) {
  const Icon = ICONS[resolveIconKey(name)] ?? ICONS.default;
  return <Icon className={`shrink-0 ${className}`} />;
}
