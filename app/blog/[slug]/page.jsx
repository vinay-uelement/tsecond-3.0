import { Suspense } from "react";
import { notFound } from "next/navigation";
import { blogData } from "@/data/blogs";
import BlogDetail from "@/components/blog/BlogDetails";
import PageLoader2 from "@/components/global/PageLoader2";

// Site configuration
const SITE_URL = "https://tsecond.ai";
const DEFAULT_OG_IMAGE = `${SITE_URL}/blogOPT/blog-image.webp`;
const PUBLISHER_LOGO = `${SITE_URL}/contact/tsecond-office-1.webp`;

// Blog post data sources
const BLOG_SOURCES = ["blogmain", "articles", "topBlogs", "recommendations"];

// Find blog post by slug across all data sources
function getPostBySlug(slug) {
  const sources = BLOG_SOURCES.map((key) => blogData[key]).filter(Boolean);

  for (const arr of sources) {
    const found = arr.find((p) => p.slug === slug);
    if (found) return found;
  }

  return null;
}

// Build JSON-LD structured data for blog post
function buildBlogPostingSchema(post) {
  const postUrl = `${SITE_URL}/blog/${post.slug}`;
  const imageUrl = post.image ? `${SITE_URL}${post.image}` : DEFAULT_OG_IMAGE;

  const publishedDate = new Date(post.date).toISOString();
  const modifiedDate = post.content?.updatedAt
    ? new Date(post.content.updatedAt).toISOString()
    : publishedDate;

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": postUrl,
    },
    headline: post.title,
    description: post.description,
    image: imageUrl,
    author: {
      "@type": "Person",
      name: post.author?.name || "Tsecond",
    },
    publisher: {
      "@type": "Organization",
      name: "Tsecond",
      logo: {
        "@type": "ImageObject",
        url: PUBLISHER_LOGO,
      },
    },
    datePublished: publishedDate,
    dateModified: modifiedDate,
  };
}

// Generate metadata for SEO
export async function generateMetadata({ params }) {
  const { slug } = await params;

  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: "Not found | Tsecond",
      robots: { index: false, follow: false },
    };
  }

  const url = `${SITE_URL}/blog/${post.slug}`;
  const ogImage = post.image ? `${SITE_URL}${post.image}` : DEFAULT_OG_IMAGE;

  const description =
    post.description ||
    (post.content?.introduction?.[0] || "").slice(0, 160);

  const publishedTime = new Date(post.date).toISOString();
  const modifiedTime = post.content?.updatedAt
    ? new Date(post.content.updatedAt).toISOString()
    : publishedTime;

  return {
    title: `${post.title} | Tsecond`,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${post.title} | Tsecond`,
      description,
      url,
      siteName: "Tsecond",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
      locale: "en_US",
      type: "article",
      article: {
        publishedTime,
        modifiedTime,
        authors: [post.author?.name || "Tsecond"],
        tags: post.tags || [],
      },
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} | Tsecond`,
      description,
      images: [ogImage],
    },
    robots: post.draft
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}


// Blog Detail Page Component
export default async function BlogDetailPage({ params }) {
  const { slug } = await params;

  const post = getPostBySlug(slug);

  if (!post) {
    return notFound();
  }

  const blogPostingSchema = buildBlogPostingSchema(post);

  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)] transition-colors">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingSchema) }}
      />

      <Suspense fallback={<PageLoader2 />}>
        <BlogDetail post={post} />
      </Suspense>
    </main>
  );
}
