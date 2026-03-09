// app/blog/page.js

import { Suspense } from "react";
import Blog from "@/components/blog/Blog";
import PageLoader2 from "@/components/global/PageLoader2";
import { fetchBlogPage } from "@/services/publicBlogService";

const SITE_URL = "https://tsecond.ai";
const OG_IMAGE = `${SITE_URL}/blogOPT/blog-image.webp`;

export const metadata = {
  title: "Blog | Tsecond",
  description:
    "Insights on edge computing, NVMe storage, AI infrastructure and enterprise data strategy from Tsecond.",
  alternates: { canonical: `${SITE_URL}/blog` },
  openGraph: {
    title: "Blog | Tsecond",
    description:
      "Insights on edge computing, NVMe storage, AI infrastructure and enterprise data strategy from Tsecond.",
    url: `${SITE_URL}/blog`,
    siteName: "Tsecond",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Tsecond Blog" }],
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
  robots: { index: true, follow: true },
};

// Maps API response shape → shape Blog.jsx already expects
const transformBlog = (blog) => ({
  id: blog.id,
  slug: blog.slug,
  title: blog.title || "",
  description: blog.excerpt || "",
  image: blog.cover_image_url || "",
  date: blog.published_at
    ? new Date(blog.published_at).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "",
  author: {
    name: blog.author_name || "",
    role: blog.author_role || "",
    avatar: blog.author_avatar || "",
  },
  tags: blog.tags || [],
  reading_time: blog.reading_time || "",
});

// Fallback empty shape so Blog never crashes
const EMPTY_DATA = { blogmain: [], topBlogs: [], articles: [] };

export default async function BlogPage() {
  let blogData = EMPTY_DATA;

  try {
    const raw = await fetchBlogPage();

    blogData = {
      blogmain: raw.hero ? [transformBlog(raw.hero)] : [],
      topBlogs: (raw.topBlogs || []).map(transformBlog),
      articles: (raw.articles || []).map(transformBlog),
    };
  } catch (err) {
    console.error("[BlogPage] Failed to fetch blog data:", err.message);
    // Renders with empty arrays — Blog handles empty gracefully
  }

  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)] transition-colors">
      <Suspense fallback={<PageLoader2 />}>
        <Blog data={blogData} />
      </Suspense>
    </main>
  );
}
