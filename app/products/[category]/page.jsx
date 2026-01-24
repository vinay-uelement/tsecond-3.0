import { Suspense } from "react";
import ProductDetail from "@/components/products/ProductDetail";
import PageLoader2 from "@/components/global/PageLoader2";

const productsData = {
  "ai-drive": {
    title: "AI Drive | Tsecond",
    description:
      "U.2 form-factor AI accelerator built for rugged, real-time edge inferencing.",
    image: "https://tsecond.ai/ai-drive-front.png",
    url: "https://tsecond.ai/products/edge-ai?tab=ai-drive",
  },
  "bryck-ai-cube": {
    title: "BRYCK AI Cube | Tsecond",
    description:
      "Ruggedized GPU compute platform for mission-critical edge AI workloads.",
    image: "https://tsecond.ai/products/bryck-ai-cube.jpeg",
    url: "https://tsecond.ai/products/edge-ai?tab=bryck-ai-cube",
  },
  "bryck-ai-mini": {
    title: "BRYCK AI Mini | Tsecond",
    description:
      "Compact and energy-efficient AI compute system for autonomous edge devices.",
    image: "https://tsecond.ai/BRYCK-Mini.png",
    url: "https://tsecond.ai/products/edge-ai?tab=bryck-ai-mini",
  },
  "bryck-ai-mini-gpu": {
    title: "BRYCK AI Mini GPU | Tsecond",
    description:
      "High-performance GPU server optimized for real-time AI inferencing at the tactical edge.",
    image: "https://tsecond.ai/products/BRYCK-AI-Mini-GPU.png",
    url: "https://tsecond.ai/products/edge-ai?tab=bryck-ai-mini-gpu",
  },
  "bryck-ai": {
    title: "BRYCK AI | Tsecond",
    description:
      "High-speed, rugged storage solution built for AI pipelines and edge data capture.",
    image: "https://tsecond.ai/BRYCK_isolated.png",
    url: "https://tsecond.ai/products/edge-ai?tab=bryck-ai",
  },
};

const defaultMeta = {
  title: "Edge AI Products | Tsecond",
  description:
    "Rugged edge AI devices for real-time inferencing. Explore AI Drive, BRYCK AI Cube, BRYCK AI Mini and more.",
  image: "https://tsecond.ai/ai-drive-front.png",
  url: "https://tsecond.ai/products/edge-ai",
};

export async function generateMetadata({ searchParams }) {
  const { tab } = await searchParams; // ✅ matches URL
  const product = productsData[tab] || defaultMeta;

  return {
    title: product.title,
    description: product.description,
    alternates: {
      canonical: product.url,
    },
    openGraph: {
      title: product.title,
      description: product.description,
      url: product.url,
      siteName: "Tsecond",
      images: [
        {
          url: product.image,
          width: 1200,
          height: 630,
          alt: product.title,
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: product.title,
      description: product.description,
      images: [product.image],
    },
  };
}

export default async function Page({ params, searchParams }) {
  const { category } = await params;
  const { tab } = await searchParams;

  //   console.log("SERVER category:", category);
  //   console.log("SERVER tab:", tab);

  return (
    <Suspense fallback={<PageLoader2 />}>
      <ProductDetail category={category} tab={tab} />
    </Suspense>
  );
}
