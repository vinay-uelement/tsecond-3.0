import { Suspense } from "react";
import Solutions from "@/components/solutions/Solutions";
import PageLoader2 from "@/components/global/PageLoader2";

export const metadata = {
  title: "Defense & Intelligence Applications | Tsecond Use Cases",
  description:
    "Explore how Tsecond's AI-driven platforms power distributed command, autonomous navigation and mission-critical intelligence at the edge — across air, land, sea, space and cyber domains.",
  alternates: {
    canonical: "https://tsecond.ai/solutions",
  },
  openGraph: {
    title: "Defense & Intelligence Applications | Tsecond Use Cases",
    description:
      "Explore how Tsecond's AI-driven platforms power distributed command, autonomous navigation and mission-critical intelligence at the edge — across air, land, sea, space and cyber domains.",
    url: "https://tsecond.ai/solutions",
    siteName: "Tsecond",
    images: [
      {
        url: "https://tsecond.ai/applications/Autonomousguidanceandnavi.webp",
        width: 1200,
        height: 630,
        alt: "Tsecond Defense and AI Applications",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Defense & Intelligence Applications | Tsecond Use Cases",
    description:
      "Explore how Tsecond's AI-driven platforms power distributed command, autonomous navigation and mission-critical intelligence at the edge.",
    images: ["https://tsecond.ai/applications/Autonomousguidanceandnavi.webp"],
  },
};

export default function Page() {
  return (
    <Suspense fallback={<PageLoader2 />}>
      <Solutions />
    </Suspense>
  );
}
