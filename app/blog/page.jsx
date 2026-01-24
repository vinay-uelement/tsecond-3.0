import { Suspense } from "react";
import { blogData } from "@/data/blogs";
import Blog from "@/components/blog/Blog";
import PageLoader2 from "@/components/global/PageLoader2";


// Site configuration
const SITE_URL = "https://tsecond.ai";
const OG_IMAGE = `${SITE_URL}/blogOPT/blog-image.webp`;

// SEO metadata
export const metadata = {
  title: "Blog | Tsecond",
  description:
    "Insights on edge computing, NVMe storage, AI infrastructure and enterprise data strategy from Tsecond.",
  alternates: {
    canonical: `${SITE_URL}/blog`,
  },
  openGraph: {
    title: "Blog | Tsecond",
    description:
      "Insights on edge computing, NVMe storage, AI infrastructure and enterprise data strategy from Tsecond.",
    url: `${SITE_URL}/blog`,
    siteName: "Tsecond",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Tsecond Blog",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog | Tsecond",
    description:
      "Insights on edge computing, NVMe storage, AI infrastructure and enterprise data strategy from Tsecond.",
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
  },
};

// Blog listing page
export default function BlogPage() {
  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)] transition-colors">
      <Suspense fallback={<PageLoader2 />}>
        <Blog data={blogData} />
      </Suspense>
    </main>
  );
}
