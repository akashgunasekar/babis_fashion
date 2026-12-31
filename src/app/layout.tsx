import { NewYear } from "@/components/layout/NewYear";
import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bodoni-moda";
import "@fontsource-variable/bodoni-moda/wght-italic.css";
import "@fontsource-variable/jost";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { AnalyticsScripts } from "@/components/analytics/AnalyticsScripts";

export const viewport: Viewport = {
  themeColor: "#FAF7F2",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Western & Traditional Women’s Wear`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — Style Beyond Occasions`,
    description: siteConfig.description,
    images: [
      {
        url: "/images/hero/hero-desktop.webp",
        width: 1344,
        height: 756,
        alt: "Babi's Fashion — Western and Traditional Women's Wear Campaign",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Style Beyond Occasions`,
    description: siteConfig.description,
    images: ["/images/hero/hero-desktop.webp"],
  },
  robots: {
    index: siteConfig.live,
    follow: siteConfig.live,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/images/brand/new_dark_logo.png`,
    sameAs: siteConfig.instagramUrl ? [siteConfig.instagramUrl] : undefined,
    contactPoint: !siteConfig.email ? undefined : {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: siteConfig.email,
    },
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
  };

  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)] font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-[var(--foreground)] focus:text-[#FAF7F2] focus:px-4 focus:py-2 focus:text-[12px] focus:uppercase focus:tracking-[0.16em]"
        >
          Skip to content
        </a>

        <MotionProvider>
          <NewYear />
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer year={new Intl.DateTimeFormat("en-IN", { year: "numeric", timeZone: "Asia/Kolkata" }).format(new Date())} />
          <WhatsAppButton />
        </MotionProvider>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        {siteConfig.live && <AnalyticsScripts />}
      </body>
    </html>
  );
}
