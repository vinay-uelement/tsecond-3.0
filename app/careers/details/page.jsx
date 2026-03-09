import { Suspense } from "react";
import { cache } from "react";
import { notFound } from "next/navigation";
import PageLoader2 from "@/components/global/PageLoader2";
import CareerDetails from "@/components/careers/CareerDetails";
import { fetchPublicCareerById } from "@/services/publicCareersService";

// Site configuration
const SITE_URL = "https://tsecond.ai";
const OG_IMAGE = `${SITE_URL}/contactOPT/tsecond-office-1.webp`;

const getJobById = cache(async (id) => fetchPublicCareerById(id));

function buildJobPostingSchema(job, url) {
  // Parse description if it's JSON
  try {
    const desc =
      typeof job.description === "string"
        ? JSON.parse(job.description)
        : job.description;
    description = desc.summary || job.title;
  } catch {
    description = job.description || job.title;
  }

  // Clean description by removing HTML tags
  const cleanDescription = String(description)
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  return {
    "@context": "https://schema.org/",
    "@type": "JobPosting",
    title: job.title,
    description: cleanDescription,
    datePosted: job.createdAt || new Date().toISOString(),
    employmentType:
      job.employmentType?.toUpperCase().replace("-", "_") || "FULL_TIME",
    hiringOrganization: {
      "@type": "Organization",
      name: "Tsecond",
      sameAs: SITE_URL,
      logo: OG_IMAGE,
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: job.location || "",
        addressCountry: job.country || "",
      },
    },
    url,
  };
}

// Generate metadata for SEO
export async function generateMetadata({ searchParams }) {
  const params = await searchParams; // unwraping the promise
  const id = params?.id ? String(params.id) : "";
  const job = await getJobById(id);

  if (!id) {
    return {
      title: "Career Details | Tsecond",
      description: "Job details not available.",
      robots: { index: false, follow: false },
    };
  }

  try {
    const job = await fetchCareerById(id);

    const url = `${SITE_URL}/careers/details?id=${id}`;
    const title = `${job.title} | Careers at Tsecond`;

    // Parse description
    let description = job.title;
    try {
      const desc =
        typeof job.description === "string"
          ? JSON.parse(job.description)
          : job.description;
      description = desc.summary || job.title;
    } catch {
      description = job.description || job.title;
    }

    return {
      title,
      description,
      openGraph: {
        title,
        description,
        url,
        siteName: "Tsecond",
        images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: title }],
        locale: "en_US",
        type: "article",
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: [OG_IMAGE],
      },
      robots: { index: true, follow: true },
    };
  } catch (error) {
    console.error("Error generating metadata:", error);
    return {
      title: "Career Details | Tsecond",
      description: "Job not found.",
      robots: { index: false, follow: false },
    };
  }
}

// Career Details Page Component
export default async function CareerDetailsPage({ searchParams }) {
  const params = await searchParams;
  const id = params?.id ? String(params.id) : "";
  const job = await getJobById(id);

  if (!job) {
    return notFound();
  }

  const url = `${SITE_URL}/careers/details?id=${id}`;
  const jobPostingSchema = buildJobPostingSchema(job, url);

  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)] transition-colors">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jobPostingSchema) }}
      />

      <Suspense fallback={<PageLoader2 />}>
        <CareerDetails jobData={job} />
      </Suspense>
    </main>
  );
}
