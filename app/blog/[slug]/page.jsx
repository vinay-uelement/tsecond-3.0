import { Suspense } from "react";
import { notFound } from "next/navigation";
import { fetchBlogBySlug } from "@/services/publicBlogService";
import BlogDetail from "@/components/blog/BlogDetails";
import PageLoader2 from "@/components/global/PageLoader2";

const SITE_URL = "https://tsecond.ai";
const DEFAULT_OG_IMAGE = `${SITE_URL}/blogOPT/blog-image.webp`;
const PUBLISHER_LOGO = `${SITE_URL}/contact/tsecond-office-1.webp`;

// Maps API shape → shape BlogDetail expects
const transformBlogDetail = (blog) => ({
  id: blog.id,
  slug: blog.slug,
  title: blog.title || "",
  description: blog.excerpt || "",
  image: blog.cover_image_url || "",
  BreadcrumbTitle: blog.breadcrumb_title || blog.title || "",
  tags: blog.tags || [],
  reading_time: blog.reading_time || "",
  whitepaperurl: blog.whitepaperurl || null,
  issource: blog.issource || false,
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
  content: {
    introduction: blog.introduction || [],
    keyAdvantages: blog.key_advantages
      ? {
          title: blog.key_advantages.title || "",
          points:
            blog.key_advantages.features || 
            blog.key_advantages.points || 
            [],
        }
      : null,
    continuation: blog.continuation || [],
  },
});

function buildBlogPostingSchema(post) {
  const postUrl = `${SITE_URL}/blog/${post.slug}`;
  const imageUrl = post.image || DEFAULT_OG_IMAGE;
  const publishedDate = post.date
    ? new Date(post.date).toISOString()
    : new Date().toISOString();

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    mainEntityOfPage: { "@type": "WebPage", "@id": postUrl },
    headline: post.title,
    description: post.description,
    image: imageUrl,
    author: { "@type": "Person", name: post.author?.name || "Tsecond" },
    publisher: {
      "@type": "Organization",
      name: "Tsecond",
      logo: { "@type": "ImageObject", url: PUBLISHER_LOGO },
    },
    datePublished: publishedDate,
    dateModified: publishedDate,
  };
}

export async function generateMetadata({ params }) {
  const { slug } = await params;

  try {
    const raw = await fetchBlogBySlug(slug);
    const post = transformBlogDetail(raw);

    const url = `${SITE_URL}/blog/${post.slug}`;
    const ogImage = post.image || DEFAULT_OG_IMAGE;
    const description =
      post.description || post.content?.introduction?.[0]?.slice(0, 160) || "";

    return {
      title: `${post.title} | Tsecond`,
      description,
      alternates: { canonical: url },
      openGraph: {
        title: `${post.title} | Tsecond`,
        description,
        url,
        siteName: "Tsecond",
        images: [{ url: ogImage, width: 1200, height: 630, alt: post.title }],
        locale: "en_US",
        type: "article",
        article: {
          publishedTime: post.date ? new Date(post.date).toISOString() : "",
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
      robots: { index: true, follow: true },
    };
  } catch {
    return {
      title: "Not found | Tsecond",
      robots: { index: false, follow: false },
    };
  }
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;

  let post;
  try {
    const raw = await fetchBlogBySlug(slug);
    if (!raw) return notFound();
    post = transformBlogDetail(raw);
  } catch {
    return notFound();
  }

  const schema = buildBlogPostingSchema(post);

  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)] transition-colors">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Suspense fallback={<PageLoader2 />}>
        <BlogDetail post={post} />
      </Suspense>
    </main>
  );
}
