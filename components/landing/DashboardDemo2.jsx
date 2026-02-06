"use client";

import { useRef, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { IoPause, IoPlay } from "react-icons/io5";
import "swiper/css";
import "swiper/css/pagination";
import { defenceText } from "@/utils/textProcessor";
import { solutionHighlightService } from "@/services/solutionHighlightService";
import { transformSolutionHighlightData } from "@/utils/solutionHighlightDataTransformer";

// Fallback products data (used if API fails or returns no data)
const FALLBACK_PRODUCTS = [
  {
    id: 1,
    title: "/products/white_logo/DATA DART_Logo.png",
    subtitle: "The fastest, efficient and cost-effective last-mile solution",
    shortDescription:
      "Data Dart delivers the flexibility to transport any capacity between edges, clouds and data centers.",
    description: `Tsecond DataDart is a hyperconverged, high-capacity data transport service that enables organizations to migrate any volume of data (up to petabytes) without network limitations. Using rugged BRYCK hardware, DataDart securely moves data to and from any cloud or on-premise location, with end-to-end management, encryption and seamless integration for rapid, reliable and physically secure transfers across enterprise, government and ${defenceText()} operations.`,
    image: "/landing/dashboardDemo/datadart.webp",
    primaryBtn: "Know More",
    redirectlink: "https://datadart.services/",
    secondaryBtn: "Schedule a Demo",
    highlights: [
      "Migrate Multiple Petabytes of data simultaneously",
      "Cloud Agnostic",
      "Move 1PB daily",
    ],
  },
  {
    id: 2,
    title: "/products/white_logo/BRONTO STOR_Logo.png",
    subtitle: "Made For Exabyte Capability",
    shortDescription:
      "Scalable, software-defined data platform built for exabyte-level AI/ML, cloud and enterprise workloads—offering unified storage, self-healing protection and multi-protocol access with cloud-native flexibility.",
    description:
      "BRONTO STOR is a scale-out software-defined storage platform designed for exabyte-level capacity and high-performance access at enterprise scale. It features hyperconverged storage architecture, self-healing data protection, multi-protocol access and strong data security, making it ideal for modern AI/ML workloads, HPC, data analytics and containerized deployments. Its cloud-native design, Kubernetes support, multi-site WAN replication and simplified management enable robust and flexible solutions for demanding applications across various industries.",
    image: "/landing/dashboardDemo/bronto-stor.webp",
    primaryBtn: "Know More",
    redirectlink: "/products/data-center?tab=bronto-stor",
    secondaryBtn: "Schedule a Demo",
    highlights: [
      "Up to 3 PB NVMe storage per server",
      "Up to 8000 server nodes",
      "Up to 30 GB/s",
    ],
  },
  {
    id: 3,
    title: "/products/white_logo/bryck-oslogo.png",
    subtitle: "Edge Computing Platform",
    shortDescription:
      "Hyperconverged edge computing platform that combines storage and AI to deliver real-time, autonomous intelligence at scale.",
    description:
      "BRYCK OS is an advanced edge computing platform from Tsecond, designed to bring large-scale data processing and AI inferencing directly to the edge. It integrates storage and AI processing into a single unit, enabling real-time decision-making without reliance on cloud infrastructure, thereby overcoming network limitations and the challenges of enormous data volumes. Empowering enterprises by transforming edge data into immediate, actionable intelligence, ensuring low latency, data privacy and autonomy.",
    image: "/landing/dashboardDemo/bryck-os.webp",
    primaryBtn: "Know More",
    redirectlink: "/products/data-center?tab=bronto-stor",
    secondaryBtn: "Schedule a Demo",
    highlights: [
      "Eliminating cloud dependency",
      "Low latency",
      "Data security",
    ],
  },
];

// Swiper configuration
const SWIPER_CONFIG = {
  speed: 1400,
  autoplayDelay: 5000,
  spaceBetween: 10,
};

// Glassmorphism card styles
const GLASSMORPHISM_CARD_STYLES = {
  background: "rgba(255, 255, 255, 0.1)",
  backdropFilter: "blur(12px)",
  WebkitBackdropFilter: "blur(12px)",
  boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
};

// Product Image Component (Desktop)
const ProductImageDesktop = ({ src, alt }) => (
  <div className="w-full">
    <div className="relative w-full">
      {/* Glow effect */}
      <div className="absolute inset-0 rounded-[10px] blur-3xl opacity-60 bg-gradient-to-l from-[#aa00f8] via-purple-500 to-[#008dff]" />

      {/* Image card */}
      <div className="relative overflow-hidden rounded-[6px] border-[0.5px] border-white/60 bg-black/10 backdrop-blur-[1px] p-4 w-full">
        <div className="relative w-full aspect-[16/9]">
          <Image
            src={src}
            alt={alt}
            fill
            className="object-cover rounded-[6px]"
            loading="lazy"
            quality={95}
          />
        </div>
      </div>
    </div>
  </div>
);

// Product Image Component (Mobile)
const ProductImageMobile = ({ src, alt }) => (
  <div className="flex-1 flex lg:hidden items-center justify-center w-full md:h-[55vh]">
    <div className="w-full">
      <div className="relative overflow-hidden rounded-[8px] border-[0.5px] border-white/60 bg-[rgba(212,212,212,0.08)] backdrop-blur-[40px] shadow-[0_14px_35px_rgba(0,0,0,0.8)] p-2 w-full">
        <Image
          src={src}
          alt={alt}
          width={900}
          height={540}
          className="w-full h-auto object-cover rounded-[6px]"
          loading="lazy"
          quality={95}
        />
      </div>
    </div>
  </div>
);

// Product Highlights Component
const ProductHighlights = ({ highlights }) => (
  <div className="flex flex-row items-center gap-4 sm:gap-6 text-xs md:text-sm !text-gray-100 h-[80px] py-4">
    {highlights.map((highlight, idx) => (
      <div key={idx} className="flex items-center gap-4 sm:gap-6">
        <span className="fl4 px-2 text-center w-full md:w-auto !text-gray-100">
          {highlight}
        </span>
        {idx < highlights.length - 1 && (
          <div className="block w-px h-6 !bg-white/90" />
        )}
      </div>
    ))}
  </div>
);

// Product Slide Component
const ProductSlide = ({ product, onKnowMore, onScheduleDemo }) => (
  <div className="pb-8 mx-auto">
    <div
      className="relative overflow-hidden rounded-[6px] border-[0.5px] border-white/60 min-h-[720px] md:min-h-[1040px] lg:min-h-[600px]"
      style={GLASSMORPHISM_CARD_STYLES}
    >
      {/* Inner gradient overlay */}
      <div className="absolute inset-0 pointer-events-none" />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-[#0f1727]/50" />

      <div className="relative z-10 flex flex-col md:flex-row items-stretch gap-8 md:gap-14 section-block-padding container-padding">
        {/* Left: Content */}
        <div className="flex-1 flex flex-col justify-between gap-6 md:gap-8 lg:w-1/2">
          {/* Logo */}
          <div className="w-full flex lg:block justify-center lg:justify-start">
            <div className=" h-10 md:h-12 w-full">
              <div className="relative h-full w-full">
                <Image
                  src={product.title}
                  alt={product.subtitle}
                  fill
                  loading="lazy"
                  className="object-contain object-center md:object-left"
                  sizes="(max-width: 768px) 90vw, 45vw"
                />
              </div>
            </div>
          </div>

          {/* Mobile Image */}
          <ProductImageMobile src={product.image} alt={product.subtitle} />

          {/* Heading & Description */}
          <div className="space-y-3 md:space-y-4 text-center lg:text-start">
            <h2 className="fl1 !text-white">{product.subtitle}</h2>
            <p className="fl4 !text-gray-200 leading-relaxed lg:text-left text-center">
              {product.shortDescription}
            </p>
          </div>

          {/* Highlights */}
          {product.highlights && product.highlights.length > 0 && (
            <ProductHighlights highlights={product.highlights} />
          )}

          {/* Action Buttons */}
          <div className="flex flex-col md:flex-row lg:justify-start justify-center items-center gap-4 pt-2 md:pt-4">
            <button
              className="gradient-bg-btn w-[200px]"
              onClick={() => onKnowMore(product)}
            >
              {product.primaryBtn}
            </button>

            <div className="gradient-btn-wrapper ">
              <button
                className="gradient-btn w-[200px]"
                onClick={() => onScheduleDemo(product)}
              >
                {product.secondaryBtn}
              </button>
            </div>
          </div>
        </div>

        {/* Right: Desktop Image */}
        <div className="flex-1 hidden lg:flex items-center justify-center w-full lg:w-1/2">
          <ProductImageDesktop src={product.image} alt={product.subtitle} />
        </div>
      </div>
    </div>
  </div>
);

// Main Component
export default function DashboardDemo2() {
  const router = useRouter();
  const swiperRef = useRef(null);
  const paginationRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMounted, setIsMounted] = useState(false);
  const [products, setProducts] = useState(FALLBACK_PRODUCTS);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch solution highlights from API on mount
  useEffect(() => {
    setIsMounted(true);

    const fetchSolutionHighlights = async () => {
      try {
        const apiData = await solutionHighlightService.getActiveSolutionHighlights();
        const transformed = transformSolutionHighlightData(apiData);

        if (transformed.length > 0) {
          setProducts(transformed);
          console.log("✅ Using API solution highlights:", transformed.length);
        } else {
          console.log("⚠️ No API data, using fallback products");
          setProducts(FALLBACK_PRODUCTS);
        }
      } catch (error) {
        console.error("❌ Error loading solution highlights, using fallback:", error);
        setProducts(FALLBACK_PRODUCTS);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSolutionHighlights();
  }, []);

  const toggleAutoplay = () => {
    if (swiperRef.current?.autoplay) {
      if (isPlaying) {
        swiperRef.current.autoplay.stop();
      } else {
        swiperRef.current.autoplay.start();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleKnowMore = (product) => {
    if (!product.redirectlink) return;

    if (product.redirectlink.startsWith("http")) {
      window.open(product.redirectlink, "_blank");
    } else {
      router.push(product.redirectlink);
    }
  };

  const handleScheduleDemo = (product) => {
    const link = product.secondaryLink || "/contact#footer";
    
    if (link.startsWith("http")) {
      window.open(link, "_blank");
    } else {
      router.push(link);
    }
  };

  if (isLoading) {
    return (
      <section
        className="w-full relative pt-12 pb-2 px-4 bg-[var(--default)]"
        id="dashboard"
      >
        <div className="container-padding section-block-padding text-center">
          <p className="text-white">Loading solution highlights...</p>
        </div>
      </section>
    );
  }

  return (
    <section
      className="w-full relative pt-12 pb-2 px-4 bg-[var(--default)]"
      id="dashboard"
    >
      <div className="relative container-padding section-block-padding">
        {/* Product Carousel */}
        <Swiper
          modules={[Pagination, Autoplay]}
          slidesPerView={1}
          spaceBetween={SWIPER_CONFIG.spaceBetween}
          loop
          speed={SWIPER_CONFIG.speed}
          autoplay={{
            delay: SWIPER_CONFIG.autoplayDelay,
            disableOnInteraction: false,
          }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
            if (paginationRef.current) {
              swiper.params.pagination.el = paginationRef.current;
              swiper.pagination.destroy();
              swiper.pagination.init();
              swiper.pagination.render();
              swiper.pagination.update();
            }
          }}
          onInit={(swiper) => {
            if (paginationRef.current && isMounted) {
              swiper.params.pagination.el = paginationRef.current;
              swiper.pagination.destroy();
              swiper.pagination.init();
              swiper.pagination.render();
              swiper.pagination.update();
            }
          }}
          pagination={{
            el: paginationRef.current,
            clickable: true,
            bulletClass: "swiper-pagination-bullet hero-bullet",
            bulletActiveClass:
              "swiper-pagination-bullet-active hero-bullet-active",
          }}
          className="hero-swiper has-custom-pagination"
        >
          {products.map((product) => (
            <SwiperSlide key={product.id}>
              <ProductSlide
                product={product}
                onKnowMore={handleKnowMore}
                onScheduleDemo={handleScheduleDemo}
              />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Play/Pause + Pagination Controls */}
        <div className="w-full flex justify-center items-center">
          <div className="flex justify-center items-center gap-0">
            <button
              onClick={toggleAutoplay}
              className="play-pause-btn"
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? (
                <IoPause className="md:w-4 w-3 h-3 md:h-4 text-[#fff] " />
              ) : (
                <IoPlay className="md:w-4 w-3 h-3 md:h-4 text-[#fff]" />
              )}
            </button>
            <div className="h-6 items-center flex justify-center">
              <div ref={paginationRef} className="custom-pagination" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
