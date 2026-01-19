import { Suspense } from "react";
import { notFound } from "next/navigation";
import { careersData } from "@/data/careers";
import PageLoader2 from "@/components/global/PageLoader2";
import CareerDetails from "@/components/careers/CareerDetails";

// Site configuration
const SITE_URL = "https://tsecond.ai";
const OG_IMAGE = `${SITE_URL}/contactOPT/tsecond-office-1.webp`;

// Get job by ID from careersData array
function getJobById(id) {
  const idx = Number.isFinite(id) ? id : NaN;
  if (Number.isNaN(idx) || idx < 0 || idx >= careersData.length) {
    return null;
  }
  return careersData[idx];
}

// Build JSON-LD structured data for the job posting
function buildJobPostingSchema(job, url) {
  // Clean description by removing HTML tags and extra whitespace
  const cleanDescription = String(
    job.description || job.title || job.summary || ""
  )
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  return {
    "@context": "https://schema.org/",
    "@type": "JobPosting",
    title: job.title,
    description: cleanDescription,
    datePosted: job.datePosted || new Date().toISOString(),
    employmentType: job.jobType || "FULL_TIME",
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
  const id = parseInt(params?.id);
  const job = getJobById(id);

  if (!job) {
    return {
      title: "Career Details | Tsecond",
      description: "Job not found.",
      robots: { index: false, follow: false },
    };
  }

  const url = `${SITE_URL}/careers/details?id=${id}`;
  const title = `${job.title} | Careers at Tsecond`;
  const description = job.description || job.summary || job.title;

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
}


// Career Details Page Component
export default async function CareerDetailsPage({ searchParams }) {
  const params = await searchParams;
  const id = parseInt(params?.id);
  const job = getJobById(id);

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
        <CareerDetails />
      </Suspense>
    </main>
  );
}

