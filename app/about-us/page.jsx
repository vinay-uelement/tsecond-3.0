import { Suspense } from "react";

import AboutUs from "@/components/aboutUs/AboutUs";
import PageLoader2 from "@/components/global/PageLoader2";


// SEO Metadata
export const metadata = {
  title: "About Us | Tsecond",
  description: "Know More about Tsecond, our mission and our team.",
  alternates: {
    canonical: "https://tsecond.ai/about-us",
  },
  openGraph: {
    title: "About Us | Tsecond",
    description: "Know More about Tsecond, our mission and our team.",
    url: "https://tsecond.ai/about-us",
    siteName: "Tsecond",
    images: [
      {
        url: "https://tsecond.ai/aboutUs/tsec-team-main-web.webp",
        width: 1200,
        height: 630,
        alt: "About Tsecond",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | Tsecond",
    description: "Know More about Tsecond, our mission and our team.",
    images: ["https://tsecond.ai/aboutUs/tsec-team-main-web.webp"],
  },
};

export default function AboutUsPage() {
  return (
    <Suspense fallback={<PageLoader2 />}>
      <AboutUs />
    </Suspense>
  );
}
