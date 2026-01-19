"use client";

import { useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { IoPause, IoPlay } from "react-icons/io5";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import Breadcrumb from "../global/Breadcrumb";
import { blogData } from "@/data/blogs";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/autoplay";


// Swiper configuration
const SWIPER_CONFIG = {
  speed: 600,
  autoplayDelay: 5000,
  spaceBetween: 10,
  slideWidth: "min(400px, 90vw)",
};

// Height calculation delays
const HEIGHT_CALC_DELAYS = [100, 200, 300, 500, 600];

// Blog Header Component
const BlogHeader = ({ blog, onShare }) => (
  <div className="container-padding mx-auto py-6 sm:py-8 lg:py-12">
    {/* Back Button */}
    <Link
      href="/blog"
      className="flex items-center gap-2 mb-6 sm:mb-8 transition-colors fl4"
    >
      <ArrowLeft size={18} className="sm:w-5 sm:h-5" />
      <span>Back to Blogs</span>
    </Link>

    {/* Author Header */}
    <div className="flex items-center title-content-gap gap-2 justify-center flex-col">
      <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full overflow-hidden">
        <img
          src={blog.author.avatar}
          alt={blog.author.name}
          className="w-full h-full object-cover"
        />
      </div>
      <div>
        <p className="fl4 text-center">{blog?.author.name}</p>
        <p className="fl4 text-center">{blog?.date}</p>
      </div>
    </div>

    {/* Title & Description */}
    <div className="flex justify-center items-center flex-col title-content-gap">
      <h1 className="fl1 mb-4 w-full sm:w-[90%] md:w-[75%] lg:w-[80%] text-center">
        {blog.title}
      </h1>
      <p className="text-center fl3 w-full md:w-[70%]">{blog.description}</p>
    </div>

    {/* Featured Image */}
    <div className="relative w-full rounded-[12px] overflow-hidden mb-3 sm:mb-4">
      <div
        className="relative w-full"
        style={{ paddingBottom: "56.25%", maxHeight: "700px" }}
      >
        <Image
          src={blog.image}
          alt={blog.title}
          fill
          className="object-contain rounded-[10px]"
          priority
        />
      </div>
    </div>

    {/* Engagement Bar */}
    <div className="flex flex-col items-end justify-end pb-3 sm:py-4 border-b border-[var(--ebeb-gray)] mb-6 sm:mb-8 gap-4 sm:gap-0 md:pr-20 pr-4">
      <button
        className="flex flex-col items-center gap-1.5 sm:gap-2 text-[var(--muted)] hover:text-purple-600 transition-colors fl4"
        onClick={onShare}
      >
        <img src="/blog/forward.svg" alt="Share" className="size-7 md:size-10" />
        <span>Share</span>
      </button>
    </div>

    {/* Article Introduction */}
    <article className="prose prose-sm sm:prose-base lg:prose-lg max-w-none">
      {blog.content?.introduction?.map((paragraph, index) => (
        <p key={index} className="fl4 mb-4 sm:mb-6">
          {paragraph}
        </p>
      ))}
    </article>
  </div>
);

// Key Advantages Card Component
const AdvantageCard = ({ point, cardRef, cardHeight }) => (
  <div
    ref={cardRef}
    className="rounded-[10px] overflow-hidden shadow-global bg-[var(--card-bg)] border border-[#e0e0e0] transition-all duration-300 p-4 w-full flex flex-col"
    style={{
      height: cardHeight ? `${cardHeight}px` : "auto",
      minHeight: cardHeight ? `${cardHeight}px` : "auto",
      boxSizing: "border-box",
    }}
  >
    <div className="flex-shrink-0 pb-6">
      <p className="fl3 mb-2 md:mb-4">{point.title}</p>
      <p className="fl5">{point.description}</p>
    </div>
  </div>
);

// Key Advantages Section Component
const KeyAdvantagesSection = ({ keyAdvantages, isMounted }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [showControls, setShowControls] = useState(true);
  const [cardHeight, setCardHeight] = useState(null);
  const swiperRef = useRef(null);
  const paginationRef = useRef(null);
  const cardRefs = useRef([]);

  // Check if pagination is needed based on content width
  const checkIfPaginationNeeded = (swiper) => {
    if (!swiper || !swiper.slides) return;

    const containerWidth = swiper.wrapperEl?.clientWidth || 0;
    const totalSlidesWidth = Array.from(swiper.slides).reduce(
      (total, slide) => total + slide.offsetWidth,
      0
    );

    setShowControls(totalSlidesWidth > containerWidth);
  };

  // Calculate maximum height for all cards
  const calculateMaxHeight = () => {
    if (cardRefs.current.length === 0) return;

    // Reset heights
    cardRefs.current.forEach((card) => {
      if (card) {
        card.style.height = "auto";
        card.style.minHeight = "auto";
      }
    });

    // Force reflow
    void cardRefs.current[0]?.offsetHeight;

    // Calculate max height with double RAF for accurate measurement
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const heights = cardRefs.current
          .filter((card) => card !== null)
          .map((card) => card.getBoundingClientRect().height);

        if (heights.length > 0) {
          const maxHeight = Math.max(...heights);
          setCardHeight(maxHeight);

          // Apply height to all cards
          cardRefs.current.forEach((card) => {
            if (card) {
              card.style.height = `${maxHeight}px`;
              card.style.minHeight = `${maxHeight}px`;
            }
          });
        }
      });
    });
  };

  // Toggle autoplay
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

  // Initialize pagination
  const initializePagination = (swiper) => {
    if (paginationRef.current) {
      swiper.params.pagination.el = paginationRef.current;
      swiper.pagination.destroy();
      swiper.pagination.init();
      swiper.pagination.render();
      swiper.pagination.update();
    }
  };

  // Calculate heights on mount and resize
  useEffect(() => {
    if (!isMounted || !keyAdvantages) return;

    // Multiple delayed calculations to catch all rendering
    HEIGHT_CALC_DELAYS.forEach((delay) => {
      setTimeout(calculateMaxHeight, delay);
    });

    const handleResize = () => calculateMaxHeight();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isMounted, keyAdvantages]);

  return (
    <div className="bg-[#FAFAFA] section-block-padding transition-colors">
      <div className="container-padding mx-auto">
        <h2 className="fl1 text-center title-content-gap">
          {keyAdvantages?.title}
        </h2>

        <div className="w-full relative">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={SWIPER_CONFIG.spaceBetween}
            slidesPerView="auto"
            speed={SWIPER_CONFIG.speed}
            centeredSlides={false}
            centerInsufficientSlides={true}
            autoplay={{
              delay: SWIPER_CONFIG.autoplayDelay,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            pagination={{
              el: paginationRef.current,
              clickable: true,
              bulletClass: "swiper-pagination-bullet hero-bullet blog-cat-dot",
              bulletActiveClass:
                "swiper-pagination-bullet-active hero-bullet-active",
            }}
            touchEventsTarget="container"
            simulateTouch={true}
            allowTouchMove={true}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
              checkIfPaginationNeeded(swiper);
              initializePagination(swiper);
              setTimeout(calculateMaxHeight, 200);
              setTimeout(calculateMaxHeight, 500);
            }}
            onInit={(swiper) => {
              checkIfPaginationNeeded(swiper);
              if (isMounted) {
                initializePagination(swiper);
              }
            }}
            onResize={(swiper) => {
              checkIfPaginationNeeded(swiper);
              calculateMaxHeight();
            }}
            onSlideChange={calculateMaxHeight}
            className="overflow-hidden hero-swiper has-custom-pagination"
          >
            {keyAdvantages?.points.map((point, index) => (
              <SwiperSlide
                key={index}
                className="p-4 pr-0"
                style={{ width: SWIPER_CONFIG.slideWidth, height: "auto" }}
              >
                <AdvantageCard
                  point={point}
                  cardRef={(el) => (cardRefs.current[index] = el)}
                  cardHeight={cardHeight}
                />
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Play/Pause + Pagination Controls */}
          {showControls && (
            <div className="w-full flex justify-center items-center">
              <div className="flex justify-center items-center gap-0">
                <button
                  onClick={toggleAutoplay}
                  className="play-pause-btn"
                  aria-label={isPlaying ? "Pause" : "Play"}
                >
                  {isPlaying ? (
                    <IoPause className="w-4 h-4" />
                  ) : (
                    <IoPlay className="w-4 h-4" />
                  )}
                </button>
                <div className="h-6 items-center flex justify-center">
                  <div ref={paginationRef} className="custom-pagination" />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Article Footer Component
const ArticleFooter = ({ blog }) => (
  <div className="mx-auto">
    {blog.content?.continuation && (
      <article className="prose prose-sm sm:prose-base lg:prose-lg max-w-none container-padding section-block-padding">
        {blog.content.continuation.map((paragraph, index) => (
          <p key={index} className="fl4 md:text-left mb-4 sm:mb-6">
            {paragraph}
          </p>
        ))}
      </article>
    )}

    <section className="w-full">
      <div className="flex flex-col md:flex-row items-center md:justify-between gap-8">
        {/* Product CTA */}
        <div className="bg-[#EDEDED] rounded-[10px] p-8 md:p-13 flex-1">
          <h2 className="fl2">
            For more information about BRYCK Platform visit our{" "}
            <a href="/products" className="underline transition">
              Product Page
            </a>
            {blog?.whitepaperurl && (
              <>
                {" "}
                or{" "}
                <a
                  href={blog.whitepaperurl}
                  download
                  className="underline transition"
                >
                  Download Whitepaper
                </a>
              </>
            )}
          </h2>
        </div>

        {/* Author Info */}
        <div className="flex flex-col gap-4 border-l-2 border-[#232323] md:pr-14 px-6 mb-4 md:mb-0">
          <div className="fl3">
            {blog?.issource ? "Source:" : "Article Written by:"}
          </div>

          <div className="flex gap-3 items-center">
            <div className="w-12 h-12 md:w-14 md:h-14 rounded-full overflow-hidden flex-shrink-0">
              <img
                src={blog.author.avatar}
                alt={blog.author.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <p className="fl4">{blog.author.name}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
);

// Main Blog Detail Component
export default function BlogDetail() {
  const [isMounted, setIsMounted] = useState(false);
  const params = useParams();
  const slug = params.slug;

  // Get blog post from all sources
  const allBlogs = [
    ...blogData.blogmain,
    ...blogData.articles,
    ...blogData.topBlogs,
  ];
  const blog = allBlogs.find((b) => b.slug === slug);

  // Handle share functionality
  const handleShare = async () => {
    const shareData = {
      title: blog.title,
      text: blog.excerpt || "Check out this post!",
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        alert("Sharing is not supported on this browser.");
      }
    } catch (err) {
      console.error("Error sharing:", err);
    }
  };

  // Set mounted state
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Show 404 if blog not found
  if (!blog) {
    return (
      <div className="container-padding section-block-padding text-center">
        <h1 className="title">Blog not found</h1>
        <Link
          href="/blog"
          className="text-purple-600 hover:text-purple-700 mt-4 inline-block fl4"
        >
          Back to Blogs
        </Link>
      </div>
    );
  }

  const breadObj = {
    home: "/",
    Blog: "/blog",
    [blog.BreadcrumbTitle]: `/blog/${blog.slug}`,
  };

  return (
    <div className="min-h-screen bg-[var(--background)] transition-colors">
      <div className="pt-6">
        <Breadcrumb breadObj={breadObj} />
      </div>

      <BlogHeader blog={blog} onShare={handleShare} />

      {blog?.content?.keyAdvantages && (
        <KeyAdvantagesSection
          keyAdvantages={blog.content.keyAdvantages}
          isMounted={isMounted}
        />
      )}

      <ArticleFooter blog={blog} />
    </div>
  );
}
