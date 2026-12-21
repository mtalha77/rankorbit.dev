import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Preloader } from "@/components/Preloader/Preloader";
import { isPreloaderEnabled } from "@/components/Preloader/preloader-enabled";
import {
  PRELOADER_BOOT_SCRIPT,
  PRELOADER_BOOT_SCRIPT_DISABLED,
  PRELOADER_CRITICAL_CSS,
} from "@/components/Preloader/preloader-boot";
import { Providers } from "./providers";
import { GlobalMotion } from "@/components/motion/GlobalMotion";
import { BRAND, SHARE_IMAGE, SITE_URL } from "@/lib/seo/site";
import "@/components/Preloader/Preloader.css";
import "@/styles/index.css";

const enablePreloader = isPreloaderEnabled();

const ambient = localFont({
  variable: "--font-ambient",
  src: [
    { path: "../../public/Ambient-Regular.ttf", weight: "400", style: "normal" },
    { path: "../../public/Ambient-Medium.ttf", weight: "500", style: "normal" },
    { path: "../../public/Ambient-Bold.ttf", weight: "700", style: "normal" },
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Rank Orbit Dev",
  description: "Build faster. Convert more. Look premium.",
  verification: {
    google: "DpHBZF_P0EwfL4l5TmN3q2D9DZxF_W4vUURS8j0UV4o",
  },
  openGraph: {
    siteName: BRAND.name,
    locale: "en_US",
    type: "website",
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    images: [SHARE_IMAGE.url],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700;800&family=Geist+Mono:wght@400;500;600;700&family=Geist:wght@400;500;600;700&family=Glory:wght@300;400;500;600;700;800&family=Merriweather:wght@300;400;700&family=Source+Serif+4:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
        {/* Google Tag Manager; skipped on /admin so blog editing is not counted as site traffic. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){if(w.location.pathname.indexOf('/admin')===0)return;w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-TT7MVLNZ');`,
          }}
        />
        {enablePreloader ? (
          <>
            <style dangerouslySetInnerHTML={{ __html: PRELOADER_CRITICAL_CSS }} />
            <script
              dangerouslySetInnerHTML={{ __html: PRELOADER_BOOT_SCRIPT }}
            />
          </>
        ) : (
          <script
            dangerouslySetInnerHTML={{ __html: PRELOADER_BOOT_SCRIPT_DISABLED }}
          />
        )}
      </head>
      <body
        suppressHydrationWarning
        className={`${ambient.variable} min-h-full h-full overflow-hidden font-sans antialiased bg-zinc-100 text-zinc-900 dark:bg-black dark:text-[#ededed]`}
      >
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-TT7MVLNZ"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {enablePreloader ? <Preloader homeOnly /> : null}
        <div id="app-shell" suppressHydrationWarning>
          <Providers>{children}</Providers>
          <GlobalMotion />
        </div>
      </body>
    </html>
  );
}
