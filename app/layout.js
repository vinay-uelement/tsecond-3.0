import "./globals.css";
import { Suspense } from "react";
import Script from "next/script";
import { Toaster } from "react-hot-toast";
// import Footer from "@components/Footer/Footer";
import RecaptchaProvider from "./RecaptchaProvider";
import ClientLayoutWrapper from "@/components/global/ClientLayoutWrapper";
import ScrollToTop from "@/components/global/ScrollToTop";
import LayoutPaddingController from "@/components/global/LayoutPaddingController";
import CookieBanner from "@/components/global/CookieBanner";
import Navbar from "@/components/global/Navbar2";
import LandingLoader from "@/components/global/LandingLoader";
import { ThemeProvider } from "@/components/global/ThemeProvider";
import { CountryProvider } from "@/utils/CountryContext";
import Footer from "@/components/global/Footer";
import { getActiveTheme } from "@/services/themeService";

// Site configuration
const DEFAULT_SITE_URL = "https://tsecond.ai";

const siteBaseUrl = (
  process.env.NEXT_PUBLIC_API_BASE_URL || DEFAULT_SITE_URL
).replace(/\/+$/, "");

const withOrigin = (path = "") => {
  if (!path) return siteBaseUrl;
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${siteBaseUrl}${normalizedPath}`;
};

// SEO Metadata
export const metadata = {
  title:
    "Tsecond | World's First AI and Storage Infrastructure in a Compact Form Factor",
  description:
    "Discover Tsecond — the world's first AI and storage infrastructure engineered in a compact, high-performance form factor. Combining compute, storage and intelligence at the edge, Tsecond empowers real-time analytics, autonomous systems and mission-critical applications anywhere.",
  keywords:
    "edge AI, compact AI infrastructure, AI storage, real-time analytics, edge computing, mission-critical intelligence, autonomous systems, defense technology, data storage innovation, Tsecond",
  authors: [{ name: "Tsecond Inc." }],
  creator: "Tsecond Inc.",
  publisher: "Tsecond Inc.",
  openGraph: {
    title:
      "Tsecond | World's First AI and Storage Infrastructure in a Compact Form Factor",
    description:
      "Discover Tsecond — the world's first AI and storage infrastructure built for performance, portability and intelligence at the edge.",
    url: withOrigin("/"),
    siteName: "Tsecond",
    images: [
      {
        url: withOrigin("/landing/fnd2.jpeg"),
        width: 1200,
        height: 630,
        alt: "Tsecond — Compact AI and Storage Infrastructure",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Tsecond | World's First AI and Storage Infrastructure in a Compact Form Factor",
    description:
      "Experience Tsecond — the world's first AI and storage infrastructure delivering intelligence, storage and compute in one compact device.",
    images: [withOrigin("/landing/fnd2.jpeg")],
    creator: "@tsecondinc",
    site: "@tsecondinc",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

// Structured Data - Organization Schema
const getOrganizationSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Tsecond Inc.",
  legalName: "Tsecond Inc.",
  url: withOrigin("/"),
  logo: withOrigin("/tsecond-logo-lable.png"),
  foundingDate: "2020",
  description:
    "Tsecond designs advanced AI and data infrastructure systems that deliver real-time intelligence and analytics at the edge.",
  sameAs: [
    "https://www.linkedin.com/company/tsecondinc/",
    "http://x.com/tsecondinc",
    "https://www.youtube.com/@TsecondTechnology",
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "Customer Support",
      email: "info@tsecond.ai",
      telephone: "+1 6123 4567",
      areaServed: ["US", "IN", "Global"],
      availableLanguage: ["English"],
    },
  ],
  department: [
    {
      "@type": "Organization",
      name: "Tsecond Inc. — San Jose Office",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Suite #110, 1735 N 1st St",
        addressLocality: "San Jose",
        addressRegion: "CA",
        postalCode: "95112",
        addressCountry: "US",
      },
      telephone: "+1 6123 4567",
      email: "info@tsecond.ai",
      geo: {
        "@type": "GeoCoordinates",
        latitude: 37.3685054,
        longitude: -121.9179914,
      },
      hasMap:
        "https://www.google.com/maps/place/Tsecond+Inc/@37.3685054,-121.9179914,17z",
    },
    {
      "@type": "Organization",
      name: "Tsecond India — Bangalore Office",
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "3rd Floor, B Wing 20, Salarpuria Sattva Knowledge Court, 21, 7th Cross Rd, Green Domain Layout, EPIP Zone, Brookefield",
        addressLocality: "Bengaluru",
        addressRegion: "Karnataka",
        postalCode: "560048",
        addressCountry: "IN",
      },
      telephone: "+91 11-2345-6789",
      email: "info@tsecond.ai",
      geo: {
        "@type": "GeoCoordinates",
        latitude: 12.9743013,
        longitude: 77.70724,
      },
      hasMap:
        "https://www.google.com/maps/place/Tsecond/@12.9743013,77.7072400,17z",
    },
  ],
});

// Structured Data - Website Schema
const getWebsiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Tsecond",
  url: withOrigin("/"),
  potentialAction: {
    "@type": "SearchAction",
    target: withOrigin("/search?q={search_term_string}"),
    "query-input": "required name=search_term_string",
  },
});

// Structured Data - Site Navigation Schema
const getSiteNavigationSchema = () => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: [
    {
      "@type": "SiteNavigationElement",
      position: 1,
      name: "Products",
      url: withOrigin("/products/edge-ai?tab=ai-drive"),
    },
    {
      "@type": "SiteNavigationElement",
      position: 2,
      name: "Solutions",
      url: withOrigin("/solutions/partners"),
    },
    {
      "@type": "SiteNavigationElement",
      position: 3,
      name: "Industries",
      url: withOrigin("/industries/federal-defence"),
    },
    {
      "@type": "SiteNavigationElement",
      position: 4,
      name: "About Us",
      url: withOrigin("/about-us"),
    },
    {
      "@type": "SiteNavigationElement",
      position: 5,
      name: "Contact",
      url: withOrigin("/contact"),
    },
  ],
});

export default async function RootLayout({ children }) {

  const activeTheme = await getActiveTheme();
  const themeName = activeTheme?.name || "light";      
  
  // console.log("Theme name applied:", themeName);

  // Runtime environment variables for client-side access
  const runtimeEnv = {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || "",
    NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL || "",
    NEXT_PUBLIC_INTERNAL_SECRET:
      process.env.NEXT_PUBLIC_INTERNAL_SECRET ||
      process.env.INTERNAL_SECRET ||
      "",
    NEXT_PUBLIC_RECAPTCHA_SITE_KEY:
      process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || "",
    NEXT_PUBLIC_TENANT_SLUG: process.env.NEXT_PUBLIC_TENANT_SLUG || "",
    NEXT_PUBLIC_TENANT_ID: process.env.NEXT_PUBLIC_TENANT_ID || "",
  };

  const runtimeEnvScript = `window.__ENV__ = Object.assign({}, window.__ENV__, ${JSON.stringify(
    runtimeEnv,
  )});`;

  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />

        {/* Organization Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(getOrganizationSchema()),
          }}
        />

        {/* Website Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(getWebsiteSchema()),
          }}
        />

        {/* Site Navigation Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(getSiteNavigationSchema()),
          }}
        />
      </head>

      <body>
        <RecaptchaProvider>
          <CountryProvider>
            <ClientLayoutWrapper>
              <ThemeProvider initialTheme={themeName}>
                {/* Navigation */}
                <LandingLoader />
                <Suspense fallback={<div style={{ height: "64px" }} />}>
                  <Navbar />
                </Suspense>

                {/* Scroll to Top Button */}
                <Suspense fallback={null}>
                  <ScrollToTop />
                </Suspense>

                {/* Main Content */}
                <LayoutPaddingController>{children}</LayoutPaddingController>

                {/* Footer */}
                <Suspense fallback={null}>{/* <Footer /> */}</Suspense>

                <Suspense fallback={null}>
                  <Footer />
                </Suspense>

                {/* Cookie Consent Banner */}
                <CookieBanner />

                {/* Toast Notifications */}
                <Toaster
                  position="top-right"
                  toastOptions={{
                    duration: 3000,
                    style: {
                      background: "#333",
                      color: "#fff",
                      borderRadius: "8px",
                    },
                  }}
                />
              </ThemeProvider>
            </ClientLayoutWrapper>
          </CountryProvider>
        </RecaptchaProvider>

        {/* Runtime Environment Variables */}
        <Script
          id="runtime-env"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: runtimeEnvScript }}
        />
        <Script src="/env-config.js" strategy="beforeInteractive" />
      </body>
    </html>
  );
}
