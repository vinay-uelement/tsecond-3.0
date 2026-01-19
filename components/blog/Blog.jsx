"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import Breadcrumb from "../global/Breadcrumb";

// Glassmorphism styles
const GLASSMORPHISM_STYLES = {
  background: "rgba(255, 255, 255, 0.1)",
  backdropFilter: "blur(12px)",
  WebkitBackdropFilter: "blur(12px)",
  boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
};

// Swiper configuration
const SWIPER_CONFIG = {
  speed: 600,
  autoplayDelay: 5000,
  spaceBetween: 10,
};

// Hero Section Component
const HeroSection = ({ mainhero, breadObj }) => (
  <div
    className="w-full relative transition-colors container-padding section-block-breadcrumb"
    style={{
      backgroundColor: "#050816",
      backgroundImage: "url('/dashboarddemo/dashboardnew.svg')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    }}
  >
    <div className="absolute md:top-10 top-3 left-1/2 -translate-x-1/2 z-20">
      <Breadcrumb breadObj={breadObj} />
    </div>

    <Link href={mainhero?.redirectUrl ?? `/blog/${mainhero.slug}`} className="block w-full">
      <div className="flex flex-col lg:flex-row items-center gap-4 md:gap-8 p-10 rounded-[10px] border-[0.5px] border-white/60 bg-[#16183450] backdrop-blur-lg">
        {/* Image - Right on desktop, First on mobile */}
        <div className="flex-1 flex justify-center order-1 md:order-2 w-full">
          <div className="relative w-full sm:w-[560px] xl:w-[616px] rounded-[10px] border-[0.5px] border-white/60 bg-[rgba(212,212,212,0.08)] backdrop-blur-[40px] shadow-[0_14px_35px_rgba(0,0,0,0.8)] p-2 flex items-center justify-center overflow-hidden">
            <div className="relative w-full aspect-[16/9] rounded-[8px] overflow-hidden">
              <Image
                src={mainhero.image}
                alt={mainhero.title}
                fill
                loading="lazy"
                className="object-cover"
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 50vw, 616px"
              />
            </div>
          </div>
        </div>

        {/* Content - Left on desktop, Second on mobile */}
        <div className="flex-1 text-center md:text-left pl-2 order-2 md:order-1">
          <div className="w-full space-y-6">
            <h1 className="fl2 !text-white text-center md:leading-[42px] md:text-left">
              {mainhero.title}
            </h1>

            <p className="fl3 text-center !text-white lg:text-left line-clamp-3">
              {mainhero.description}
            </p>

            <div className="flex items-center justify-center lg:justify-start gap-3">
              <img
                src={mainhero.author.avatar}
                alt={mainhero.author.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <p className="fl4 text-gray-900 !text-white">
                  {mainhero.author.name}
                </p>
                <p className="fl5 mt-1 text-gray-500 !text-white">
                  {mainhero.date}
                </p>
              </div>
            </div>

            <div className="flex w-full justify-center lg:justify-start">
              <button className="gradient-bg-btn mt-4 !min-w-[200px] !font-poppins text-[14px] sm:text-[16px] md:text-[18px]">
                Know More
              </button>
            </div>
          </div>
        </div>
      </div>
    </Link>
  </div>
);

// Top Blogs Section Component
const TopBlogsSection = ({ blogs, hoveredArticle, onHover }) => (
  <section className="container-padding section-block-padding bg-[var(--background)]">
    {/* Header */}
    <div className="title-content-gap text-center">
      <h2 className="fl1 !text-center mb-5 md:mb-7">Dive into Our Top Blogs</h2>
      <p className="md:w-[70%] mx-auto fl3 text-center md:pb-[25px] px-[8px] md:px-0">
        Your go-to resource for architecture, implementation and strategy in
        cloud-native network functions and mission-critical systems.
      </p>
    </div>

    {/* Desktop Grid Layout */}
    <div className="hidden md:grid grid-cols-1 lg:grid-cols-3 gap-[16px] md:gap-[24px]">
      {/* Main Large Blog (Left - 2 columns) */}
      <div className="lg:col-span-2 flex flex-col h-full">
        {blogs.map(
          (blog, idx) =>
            idx === 0 && (
              <Link
                key={blog.id}
                href={blog?.redirectUrl ?? `/blog/${blog.slug}`}
                className="block h-full"
                onMouseEnter={() => onHover(blog.id)}
                onMouseLeave={() => onHover(null)}
              >
                <div
                  className={`rounded-[10px] overflow-hidden flex flex-col h-full bg-[#f3f3f3] transition-all duration-300 px-[8px] md:px-0 ${
                    hoveredArticle === blog.id ? "scale-[1.01]" : ""
                  }`}
                >
                  {/* Title & Description */}
                  <div className="px-4 py-4 sm:px-6 sm:pt-8">
                    <h3 className="fl3 mb-[8px]">{blog.title}</h3>
                    <p className="fl4 mb-4">{blog.description}</p>
                  </div>

                  {/* Image */}
                  <div className="px-4 sm:px-6 pb-4 flex-1 flex flex-col">
                    <div className="relative w-full flex-1 overflow-hidden rounded-[10px] bg-gray-100">
                      <Image
                        src={blog.image}
                        alt={blog.title}
                        fill
                        className="object-contain transition-transform duration-500"
                        quality={85}
                      />
                    </div>
                  </div>

                  {/* Author */}
                  <div className="flex justify-between px-4 sm:px-6 pb-5">
                    <div className="flex items-center gap-3">
                      <div className="relative size-7 md:size-9 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex-shrink-0 overflow-hidden">
                        {blog.author?.avatar ? (
                          <Image
                            src={blog.author.avatar}
                            alt={blog.author.name}
                            fill
                            className="object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-white text-[14px] font-bold">
                            {blog.author?.name?.charAt(0) || "T"}
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="fl4">
                          {blog.author?.name || "Dr. Bhakti Reddy"}
                        </p>
                        <p className="fl5">{blog.date || "Jan 24, 2025"}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            )
        )}
      </div>

      {/* Side Blogs (Right - 1 column) */}
      <div className="flex flex-col gap-[16px] md:gap-[24px]">
        {blogs.map((blog, idx) => {
          // Horizontal Cards (2nd & 3rd blogs)
          if (idx === 1 || idx === 2) {
            return (
              <Link
                key={blog.id}
                href={blog?.redirectUrl ?? `/blog/${blog.slug}`}
                className="block flex-1"
                onMouseEnter={() => onHover(`side-${blog.id}`)}
                onMouseLeave={() => onHover(null)}
              >
                <div
                  className={`rounded-[8px] overflow-hidden h-full flex transition-all duration-300 bg-[#f3f3f3] px-[8px] md:px-0 ${
                    hoveredArticle === `side-${blog.id}` ? "scale-[1.01]" : ""
                  }`}
                >
                  {/* Image - Left */}
                  <div className="p-[12px] sm:p-[14px] md:p-[16px] w-[128px] sm:w-[144px] md:w-[160px] flex-shrink-0">
                    <div className="relative w-full h-full bg-gradient-to-br from-purple-900/20 to-blue-900/20 overflow-hidden rounded-[6px]">
                      {blog.image ? (
                        <Image
                          src={blog.image}
                          alt={blog.title}
                          fill
                          className={`object-cover transition-transform duration-500 rounded-[0px] flex-shrink-0 ${
                            hoveredArticle === `side-${blog.id}`
                              ? "scale-[1.01]"
                              : "scale-100"
                          }`}
                          quality={75}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-xl opacity-50">
                          📝
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-3 md:p-4 flex-1 flex flex-col">
                    <h3 className="fl3 mb-2">{blog.title}</h3>
                    <p className="fl4 mb-4 line-clamp-2">{blog.description}</p>

                    <div className="flex items-center justify-between fl4 mt-auto pt-[8px]">
                      <span className="truncate flex-1">
                        {blog.author?.name || "Dr. Bhakti Reddy"}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            );
          }

          // Vertical Card (4th blog)
          if (idx === 3) {
            return (
              <Link
                key={blog.id}
                href={`/blog/${blog.slug}`}
                className="block flex-1"
                onMouseEnter={() => onHover(`side-${blog.id}`)}
                onMouseLeave={() => onHover(null)}
              >
                <div
                  className={`rounded-[8px] overflow-hidden h-full flex flex-col transition-all duration-300 bg-[#f3f3f3] px-[8px] md:px-0 ${
                    hoveredArticle === `side-${blog.id}` ? "scale-[1.01]" : ""
                  }`}
                >
                  {/* Image - Top */}
                  <div className="p-[12px] sm:p-[14px] md:p-[16px] flex-1 flex flex-col">
                    <div className="relative w-full aspect-video bg-gradient-to-br from-purple-900/20 to-blue-900/20 overflow-hidden rounded-[6px] flex-1">
                      {blog.image ? (
                        <Image
                          src={blog.image}
                          alt={blog.title}
                          fill
                          className={`object-cover transition-transform duration-500 flex-shrink-0 ${
                            hoveredArticle === `side-${blog.id}`
                              ? "scale-[1.01]"
                              : "scale-100"
                          }`}
                          quality={75}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-xl opacity-50">
                          📝
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="px-[12px] sm:px-[14px] md:px-[16px] pb-[12px] sm:pb-[14px] md:pb-[16px] flex flex-col">
                    <h3 className="fl3 mb-2 line-clamp-2">{blog.title}</h3>
                    <p className="fl4 line-clamp-2 mb-4">{blog.description}</p>

                    <div className="flex items-center justify-between fl4 mt-auto pt-[8px]">
                      <span className="truncate flex-1">
                        {blog.author?.name || "Dr. Bhakti Reddy"}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            );
          }
        })}
      </div>
    </div>

    {/* Mobile Swiper */}
    <div className="md:hidden">
      <Swiper
        modules={[Pagination, Autoplay]}
        spaceBetween={20}
        slidesPerView={1}
        autoplay={{
          delay: SWIPER_CONFIG.autoplayDelay,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
          bulletClass: "swiper-pagination-bullet hero-bullet blog-cat-dot",
          bulletActiveClass: "swiper-pagination-bullet-active hero-bullet-active",
        }}
        className="hero-swiper"
      >
        {blogs.map((blog) => (
          <SwiperSlide key={blog.id}>
            <Link href={blog?.redirectUrl ?? `/blog/${blog.slug}`} className="block">
              <div className="rounded-[10px] overflow-hidden p-5 flex flex-col bg-[#f3f3f3] transition-all duration-300">
                {/* Content */}
                <div className="flex flex-col">
                  <h3 className="fl3 text-center mb-[8px] line-clamp-2">
                    {blog.title}
                  </h3>
                  <p className="fl4 text-center line-clamp-2 mb-4 flex-1">
                    {blog.description}
                  </p>
                </div>

                {/* Image */}
                <div className="flex-grow flex flex-col py-2">
                  <div className="relative aspect-video overflow-hidden rounded-[6px]">
                    <Image
                      src={blog.image}
                      alt={blog.title}
                      fill
                      className="object-cover transition-transform duration-500"
                      quality={75}
                    />
                  </div>
                </div>

                {/* Author */}
                <div className="flex justify-between items-center py-4 mt-auto">
                  <div className="flex items-center gap-[12px]">
                    <div className="relative size-7 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex-shrink-0 overflow-hidden">
                      {blog.author?.avatar ? (
                        <Image
                          src={blog.author.avatar}
                          alt={blog.author.name}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-white fl4">
                          {blog.author?.name?.charAt(0) || "T"}
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="fl4 truncate">
                        {blog.author?.name || "Dr. Bhakti Reddy"}
                      </p>
                      <p className="fl4">{blog.date || "Jan 24, 2025"}</p>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  </section>
);

// Articles Section Component
const ArticlesSection = ({ articles, hoveredArticle, onHover }) => {
  const prevArticlesRef = useRef(null);
  const nextArticlesRef = useRef(null);
  const prevArticlesMobileRef = useRef(null);
  const nextArticlesMobileRef = useRef(null);

  const [articlesIsBeginning, setArticlesIsBeginning] = useState(true);
  const [articlesIsEnd, setArticlesIsEnd] = useState(false);

  const needsDesktopNavigation = articles.length > 4;
  const needsMobileNavigation = articles.length > 1;

  return (
    <section className="container-padding section-block-bottom bg-white">
      {/* Header with Navigation */}
      <div className="flex items-center justify-between title-content-gap">
        <h2 className="fl1">Articles</h2>

        {/* Desktop Navigation Arrows */}
        {needsDesktopNavigation && (
          <div className="hidden md:flex items-center gap-[16px]">
            <button
              ref={prevArticlesRef}
              className={`p-[8px] md:p-[12px] rounded-full w-[40px] h-[40px] md:w-[48px] md:h-[48px] flex items-center justify-center bg-white shadow-md hover:shadow-lg transition-all hover:scale-[1.01] ${
                articlesIsBeginning ? "opacity-0 pointer-events-none" : "opacity-100"
              }`}
              aria-label="Previous"
            >
              <FiChevronLeft className="w-[20px] h-[20px] text-gray-800" />
            </button>
            <button
              ref={nextArticlesRef}
              className={`p-[8px] md:p-[12px] rounded-full w-[40px] h-[40px] md:w-[48px] md:h-[48px] flex items-center justify-center bg-white shadow-md hover:shadow-lg transition-all hover:scale-[1.01] ${
                articlesIsEnd ? "opacity-0 pointer-events-none" : "opacity-100"
              }`}
              aria-label="Next"
            >
              <FiChevronRight className="w-[20px] h-[20px] text-gray-800" />
            </button>
          </div>
        )}
      </div>

      {/* Swiper Container */}
      <div className="relative">
        {/* Mobile Navigation Buttons */}
        {needsMobileNavigation && (
          <div className="md:hidden">
            <button
              ref={prevArticlesMobileRef}
              className={`absolute left-2 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full w-8 h-8 flex items-center justify-center bg-white shadow-md hover:shadow-lg transition-all pointer-events-auto ${
                articlesIsBeginning ? "opacity-0 pointer-events-none" : "opacity-100"
              }`}
              aria-label="Previous"
            >
              <FiChevronLeft className="w-4 h-4 text-gray-800" />
            </button>
            <button
              ref={nextArticlesMobileRef}
              className={`absolute right-2 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full w-8 h-8 flex items-center justify-center bg-white shadow-md hover:shadow-lg transition-all pointer-events-auto ${
                articlesIsEnd ? "opacity-0 pointer-events-none" : "opacity-100"
              }`}
              aria-label="Next"
            >
              <FiChevronRight className="w-4 h-4 text-gray-800" />
            </button>
          </div>
        )}

        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={SWIPER_CONFIG.spaceBetween}
          slidesPerView="auto"
          speed={SWIPER_CONFIG.speed}
          loop={false}
          breakpoints={{
            0: {
              slidesPerView: 1.1,
              spaceBetween: 15,
              centeredSlides: true,
            },
            640: {
              slidesPerView: 2,
              centeredSlides: false,
              spaceBetween: 15,
            },
            1024: {
              slidesPerView: 3.2,
              spaceBetween: 15,
              centeredSlides: false,
            },
            1280: {
              slidesPerView: 4.2,
              spaceBetween: 15,
              centeredSlides: false,
            },
          }}
          onBeforeInit={(swiper) => {
            swiper.params.navigation.prevEl = [
              prevArticlesRef.current,
              prevArticlesMobileRef.current,
            ];
            swiper.params.navigation.nextEl = [
              nextArticlesRef.current,
              nextArticlesMobileRef.current,
            ];
          }}
          onSlideChange={(swiper) => {
            setArticlesIsBeginning(swiper.isBeginning);
            setArticlesIsEnd(swiper.isEnd);
          }}
          onInit={(swiper) => {
            swiper.navigation.init();
            swiper.navigation.update();
            setArticlesIsBeginning(swiper.isBeginning);
            setArticlesIsEnd(swiper.isEnd);
          }}
          navigation={{
            prevEl: [prevArticlesRef.current, prevArticlesMobileRef.current],
            nextEl: [nextArticlesRef.current, nextArticlesMobileRef.current],
          }}
          pagination={{
            clickable: true,
            bulletClass: "swiper-pagination-bullet hero-bullet",
            bulletActiveClass: "swiper-pagination-bullet-active hero-bullet-active",
          }}
          className="hero-swiper category-swiper-mobile py-20 !pb-[25px]"
        >
          {articles.map((article) => (
            <SwiperSlide
              key={article.id}
              className="!transition-opacity !duration-500 !h-auto p-4 pr-0 pb-6 my-10 md:my-0"
              style={{ width: "min(400px, 90vw)" }}
            >
              <Link
                href={`/blog/${article.slug}`}
                onMouseEnter={() => onHover(article.id)}
                onMouseLeave={() => onHover(null)}
              >
                <div
                  className={`rounded-[10px] overflow-hidden shadow-global h-[500px] flex flex-col transition-all duration-300 bg-[var(--card-bg)] ${
                    hoveredArticle === article.id ? "scale-[1.01]" : ""
                  }`}
                >
                  {/* Image Section */}
                  <div className="p-4 bg-[#EFEFEF]">
                    <div className="h-48 bg-white flex items-center justify-center p-4 flex-shrink-0 rounded-[4px]">
                      <div className="relative w-full md:h-full h-[125px] overflow-hidden rounded-[4px]">
                        {article.image ? (
                          <Image
                            src={article.image}
                            alt={article.title}
                            fill
                            className={`object-cover transition-transform duration-500 ${
                              hoveredArticle === article.id
                                ? "scale-[1.01]"
                                : "scale-100"
                            }`}
                            quality={75}
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <div className="text-[40px] md:text-[50px] opacity-50">
                              📄
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="p-6 flex-1 flex flex-col bg-[#EFEFEF] justify-between transition-colors">
                    <div>
                      <h3 className="fl3 text-center line-clamp-2 mb-4">
                        {article.title}
                      </h3>

                      <p className="fl5 text-center line-clamp-3 mb-4">
                        {article.description}
                      </p>
                    </div>

                    {/* Author Section */}
                    <div className="flex items-center justify-center gap-[8px] md:gap-[12px] mt-auto">
                      <div className="relative size-7 md:size-9 rounded-full overflow-hidden bg-gradient-to-br from-purple-600 to-blue-600 flex-shrink-0">
                        {article.author?.avatar ? (
                          <Image
                            src={article.author.avatar}
                            alt={article.author.name}
                            fill
                            className="object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-white text-[14px] font-bold">
                            {article.author?.name?.charAt(0) || "T"}
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="fl4">
                          {article.author?.name || "Dr. Bhakti Reddy"}
                        </p>
                        <p className="fl5">{article.date || "Jan 24, 2025"}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

// Main Blog Component
export default function Blog({ data }) {
  const [hoveredArticle, setHoveredArticle] = useState(null);

  const breadObj = {
    home: "/",
    Blog: "/blog",
  };

  const mainhero = data.blogmain[0];

  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)] transition-colors">
      {mainhero && <HeroSection mainhero={mainhero} breadObj={breadObj} />}
      
      <TopBlogsSection
        blogs={data.topBlogs}
        hoveredArticle={hoveredArticle}
        onHover={setHoveredArticle}
      />
      
      <ArticlesSection
        articles={data.articles}
        hoveredArticle={hoveredArticle}
        onHover={setHoveredArticle}
      />
    </main>
  );
}
