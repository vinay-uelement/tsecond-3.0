"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { IoPause, IoPlay } from "react-icons/io5";
import "swiper/css";
import "swiper/css/pagination";
import { testimonialService } from "@/services/testimonialService";
import { transformTestimonialData } from "@/utils/testimonialDataTransformer";

const TENANT_ID =
  process.env.NEXT_PUBLIC_TENANT_ID || "ed32881f-8736-4411-afc7-812b8fdf421a";

// Fallback static testimonials (used if API fails or returns no data)
const FALLBACK_TESTIMONIALS = [
  {
    id: 1,
    name: "Jeff Goodman",
    designation: "VP (Product Management) - RED Digital Cinema",
    text: "BRYCK's integration with RED Connect streamlines workflows and enables high-resolution, high-framerate multicamera, line-to-tape volumetric projects.",
    logo: "/landing/testimonials/red.png",
  },
  {
    id: 2,
    name: "Hayden Shea",
    designation: "Sr. Manager (Supply Chain) - Boeing",
    text: "Data is obviously critical to how companies operate today and we can differentiate several products by accelerating our access to data from edge environments.",
    logo: "/landing/testimonials/boeing.png",
  },
  {
    id: 3,
    name: "Michael Lohnert",
    designation: "Partner - AEI HorizonX",
    text: "The velocity at which BRYCK gets all data into the hands of customers will change industries. I'm excited that AEI HorizonX is going to be along for the ride.",
    logo: "/landing/testimonials/horizon.webp",
  },
  {
    id: 4,
    name: "David Waters",
    designation: "Managing Director - Picture Shop",
    text: "BRYCK Platform enables parallel dailies management workflow (QC, Sound, Color Correction) along with ingestion; reducing processing time by 50%.",
    logo: "/landing/testimonials/picture.png",
  },
  {
    id: 5,
    name: "Peters",
    designation: "Global VP (Financial Solutions) - TD Synnex",
    text: "TD Synnex Capital is thrilled to support the launch of BRYCK in our channel by offering extended payment solutions that match how customers want to purchase.",
    logo: "/landing/testimonials/td.png",
  },
  {
    id: 6,
    name: "Mathieu Leclercq",
    designation: "Be4Post, Workflow Specialist",
    text: "RED Connect, the BRYCK storage and RED Control App allowed instant access to R3D files, speeding up rendering and post production tasks in Chile.",
    logo: "/landing/testimonials/be4post.png",
  },
];

// Swiper configuration
const SWIPER_CONFIG = {
  autoplayDelay: 3000,
  spaceBetween: 10,
  slideWidth: "min(480px, 90vw)",
};

// Gradient divider style
const GRADIENT_DIVIDER_STYLE = {
  background: "linear-gradient(92.9deg, #aa00f8 -5.94%, #2080f9 102.61%)",
};

// Testimonial Card Component
const TestimonialCard = ({ testimonial }) => (
  <div className="border-[0.5px] border-secondary/50 bg-surface/10 backdrop-blur-xl rounded-[10px] p-6 flex flex-col gap-6 w-full h-full md:min-h-[300px] transition-all hover-glow-card">
    {/* Header with Name & Designation */}
    <div className="flex items-start justify-between flex-shrink-0 pb-6 relative">
      <div className="flex items-center gap-3">
        <div>
          <h3 className="fl2-1 !text-white">{testimonial.name}</h3>
          <p className="fl4 !text-white">{testimonial.designation}</p>
        </div>
      </div>

      {/* Gradient Divider */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[3px]"
        style={GRADIENT_DIVIDER_STYLE}
      />
    </div>

    {/* Testimonial Content */}
    <div className="flex-1 flex flex-col justify-between min-h-0">
      <p className="fl4 leading-relaxed !text-white">{testimonial.text}</p>

      {/* Company Logo */}
      <div className="w-full flex justify-end mt-6 flex-shrink-0">
        <Image
          loading="lazy"
          src={testimonial.logo}
          alt={`${testimonial.name} company logo`}
          width={200}
          height={60}
          className="md:w-[50%] 3xl:w-[45%] w-[60%] object-contain max-h-[60px]"
          style={{ height: "auto" }}
        />
      </div>
    </div>
  </div>
);

// Playback Controls Component
const PlaybackControls = ({ isPlaying, onToggle, paginationRef }) => (
  <div className="w-full flex justify-center items-center mt-4">
    <div className="flex justify-center items-center gap-0">
      <button
        onClick={onToggle}
        className="play-pause-btn"
        aria-label={isPlaying ? "Pause" : "Play"}
      >
        {isPlaying ? (
          <IoPause className="md:w-4 w-3 h-3 md:h-4 text-[#c0c0c0]" />
        ) : (
          <IoPlay className="md:w-4 w-3 h-3 md:h-4 text-[#c0c0c0]" />
        )}
      </button>
      <div className="h-6 items-center flex justify-center">
        <div ref={paginationRef} className="custom-pagination" />
      </div>
    </div>
  </div>
);

// Main Component
export default function Testimonials2() {
  const swiperRef = useRef(null);
  const paginationRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMounted, setIsMounted] = useState(false);
  const [testimonials, setTestimonials] = useState(FALLBACK_TESTIMONIALS);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch testimonials from API on mount
  useEffect(() => {
    setIsMounted(true);

    const fetchTestimonials = async () => {
      try {
        const apiData =
          await testimonialService.getActiveTestimonials(TENANT_ID); // Pass tenant ID
        const transformed = transformTestimonialData(apiData);

        if (transformed.length > 0) {
          setTestimonials(transformed);
          console.log("✅ Using API testimonials:", transformed.length);
        } else {
          console.log("⚠️ No API data, using fallback testimonials");
          setTestimonials(FALLBACK_TESTIMONIALS);
        }
      } catch (error) {
        console.error("❌ Error loading testimonials, using fallback:", error);
        setTestimonials(FALLBACK_TESTIMONIALS);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTestimonials();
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

  if (isLoading) {
    return (
      <section
        className="container-padding section-block-padding relative bg-[var(--default)]"
        id="testimonials"
        style={{ color: "var(--foreground)" }}
      >
        <div className="fl1 text-left title-content-gap !text-white">
          Testimonials
        </div>
        <div className="text-white text-center py-10">
          Loading testimonials...
        </div>
      </section>
    );
  }

  return (
    <section
      className="container-padding section-block-padding relative bg-surfaceAlt"
      id="testimonials"
      style={{ color: "var(--foreground)" }}
    >
      {/* Section Title */}
      <div className="fl1 text-left title-content-gap !text-white">
        Testimonials
      </div>

      {/* Testimonials Carousel */}
      <div className="w-full relative">
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={SWIPER_CONFIG.spaceBetween}
          slidesPerView="auto"
          autoplay={{
            delay: SWIPER_CONFIG.autoplayDelay,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          pagination={{
            el: paginationRef.current,
            clickable: true,
            bulletClass: "swiper-pagination-bullet hero-bullet",
            bulletActiveClass:
              "swiper-pagination-bullet-active hero-bullet-active",
          }}
          touchEventsTarget="container"
          simulateTouch={true}
          allowTouchMove={true}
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
          className="overflow-hidden hero-swiper has-custom-pagination"
        >
          {testimonials.map((testimonial) => (
            <SwiperSlide
              key={testimonial.id}
              className="!h-auto p-4 pt-0 pr-0 pb-6"
              style={{ width: SWIPER_CONFIG.slideWidth }}
            >
              <TestimonialCard testimonial={testimonial} />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Playback Controls */}
        <PlaybackControls
          isPlaying={isPlaying}
          onToggle={toggleAutoplay}
          paginationRef={paginationRef}
        />
      </div>
    </section>
  );
}
