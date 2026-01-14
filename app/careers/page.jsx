import Careers from "@/components/careers/Careers";
import PageLoader2 from "@/components/global/PageLoader2";
import { Suspense } from "react";

export const metadata = {
  title: "Careers | Tsecond",
  description:
    "Join Tsecond and be part of a team shaping the future of innovation. Explore open positions and grow your career with us.",
  alternates: {
    canonical: "https://tsecond.ai/careers",
  },
  openGraph: {
    title: "Careers | Tsecond",
    description:
      "Join Tsecond and be part of a team shaping the future of innovation. Explore open positions and grow your career with us.",
    url: "https://tsecond.ai/careers",
    siteName: "Tsecond",
    images: [
      {
        url: "https://tsecond.ai/contact/tsecond-office-1.webp",
        width: 1200,
        height: 630,
        alt: "Careers at Tsecond",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Careers | Tsecond",
    description:
      "Join Tsecond and be part of a team shaping the future of innovation. Explore open positions and grow your career with us.",
    images: ["https://tsecond.ai/contact/tsecond-office-1.webp"],
  },
};

export default function Page() {
  return (
    <Suspense fallback={<PageLoader2 />}>
      <Careers />
    </Suspense>
  );
}
