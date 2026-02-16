"use client";

import { useState, useRef, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import Image from "next/image";
import "swiper/css";
import "swiper/css/navigation";

// Configuration
const SWIPER_CONFIG = {
  spaceBetween: 10,
  slidesPerView: "auto",
  speed: 1400,
  slideWidth: "min(480px, 90vw)",
};

// Certificates and Awards Data
const CERTIFICATES_DATA = [
  {
    id: 8,
    img: "/aboutUs/certificates/bigbear-ai.webp",
    alt: "BigBear.ai Partnership",
    desc: "Proudly announcing Tsecond's collaboration with BigBear.ai to dominate the edge computing space. Get Ready to Dominate the Edge The Future of Edge AI Starts Now",
  },
  {
    id: 7,
    img: "/aboutUs/certificates/tsecond-sosa2.webp",
    alt: "SOSA Consortium Member",
    desc: "Tsecond is now a member of SOSA Consortium, driving open standards and powering innovation at the edge with AI DATA. UNBOUNDED solutions.",
  },
  {
    id: 9,
    img: "/aboutUs/certificates/the-open-group-logo.webp",
    alt: "The Open Group Member",
    desc: "Tsecond is a proud member of The Open Group, contributing to open standards and enterprise architecture excellence.",
  },
  {
    id: 10,
    img: "/aboutUs/certificates/xma.webp",
    alt: "xMach Alliance Member",
    desc: "Tsecond is a member of xMach Alliance (XMA), advancing modular open systems approach for next-generation computing architectures.",
  },
  {
    id: 1,
    img: "/aboutUs/certificates/g20.webp",
    alt: "G20 Digital Innovation Award",
    desc: "Tsecond won Best Audience Choice Award at G20 Digital Innovation Alliance Summit 2023 in Secured Digital Infrastructure domain",
  },
  {
    id: 2,
    img: "/aboutUs/certificates/sv.webp",
    alt: "TiECon Silicon Valley Award",
    desc: "TiECon 2023 Silicon Valley recognized Tsecond as one of the Top 50 Innovative Companies for 2023",
  },
  {
    id: 3,
    img: "/aboutUs/certificates/confederation.webp",
    alt: "CII Top 50 Award",
    desc: "Confederation of Indian Industry (CII) recognized Tsecond as one of the Top 50 Innovative Companies - 2022",
  },
  {
    id: 4,
    img: "/aboutUs/certificates/leaders.webp",
    alt: "ET Now Leaders Award",
    desc: "Tsecond won Company of the Year Award at ET Now Leaders of Tomorrow Awards in Electrical and Electronics segment.",
  },
  {
    id: 5,
    img: "/aboutUs/certificates/coffee.webp",
    alt: "Visionaries of Vidarbha",
    desc: "Tsecond was honoured as Visionaries of Vidarbha in the Coffee Table Book revealed at Advantage Vidarbha 2024, Nagpur, India.",
  },
  {
    id: 6,
    img: "/aboutUs/certificates/crn.webp",
    alt: "CRN Hottest Startups",
    desc: "Recognized as one of the 10 Hottest Data Storage Startups of 2021 by CRN. Listed amongst top Emerging vendors 2022 by CRN",
  },
];

// Certificate Card Component
const CertificateCard = ({ cert }) => (
  <div className="bg-[var(--card-bg)] shadow-global w-full h-[250px] 2xl:h-[300px] md:min-h-[300px] transition-all transform rounded-[10px] p-4 group flex items-center justify-center text-center">
    <div className="flex flex-col items-center justify-start h-full">
      {/* Certificate Image */}
      <div className="md:h-[120px] h-[100px] flex items-center justify-center">
        <Image
          src={cert.img}
          alt={cert.alt}
          width={300}
          height={120}
          className="md:max-h-[120px] max-h-[100px] w-auto object-contain"
          loading="lazy"
          quality={75}
        />
      </div>

      {/* Certificate Description */}
      <p className="fl5 mt-4 leading-snug">{cert.desc}</p>
    </div>
  </div>
);

// Navigation Button Component
const NavigationButton = ({ direction, onClick, isHidden }) => {
  if (isHidden) return null;

  const Icon = direction === "prev" ? FiChevronLeft : FiChevronRight;

  return (
    <button
      onClick={onClick}
      className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-white shadow-lg text-gray-800 text-xl md:text-2xl cursor-pointer hover:scale-110 transition flex-shrink-0"
      aria-label={direction === "prev" ? "Previous slide" : "Next slide"}
    >
      <Icon />
    </button>
  );
};

// Progress Bar Component
const ProgressBar = ({ progress }) => (
  <div className="flex-1 h-2 bg-gray-300 rounded-full overflow-hidden">
    <div
      className="h-full rounded-full transition-all duration-300 ease-out"
      style={{
        width: `${progress}%`,
        background: "linear-gradient(90deg, #7214FF, #14B7FF)",
      }}
    />
  </div>
);

// Main Component
export default function CertificatesAndAwards() {
  const [progress, setProgress] = useState(0);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const swiperRef = useRef(null);

  // Calculate progress based on current slide
  const calculateProgress = (swiper) => {
    const totalSlides = swiper.slides.length;
    const slidesPerView =
      swiper.params.slidesPerView === "auto"
        ? swiper.slidesPerViewDynamic()
        : swiper.params.slidesPerView;

    const currentIndex = swiper.activeIndex;
    const maxIndex = totalSlides - slidesPerView;

    const progressPercentage =
      maxIndex > 0
        ? Math.min(((currentIndex + 1) / (maxIndex + 1)) * 100, 100)
        : 100;

    return progressPercentage;
  };

  // Handle slide change
  const handleSlideChange = (swiper) => {
    setProgress(calculateProgress(swiper));
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
  };

  // Initialize progress on mount
  useEffect(() => {
    if (swiperRef.current) {
      const swiper = swiperRef.current;
      setProgress(calculateProgress(swiper));
      setIsBeginning(swiper.isBeginning);
      setIsEnd(swiper.isEnd);
    }
  }, []);

  return (
    <section className="pt-10 md:pt-16 3xl:pt-20 container-padding bg-[var(--eee-gray)] relative overflow-hidden">
      <div className="pb-4">
        {/* Header */}
        <h2 className="fl1 title-content-gap">Accolades & Media Coverage</h2>

        <p className="fl3 text-[var(--muted)] mb-6 md:mb-12 w-full">
          Tsecond is proud to be recognized with industry-leading certifications
          and prestigious awards, reflecting our unwavering commitment to
          technological excellence, innovation and impact at the edge.
        </p>

        {/* Swiper Section */}
        <div className="relative">
          <Swiper
            modules={[Navigation]}
            spaceBetween={SWIPER_CONFIG.spaceBetween}
            slidesPerView={SWIPER_CONFIG.slidesPerView}
            speed={SWIPER_CONFIG.speed}
            onBeforeInit={(swiper) => {
              swiper.params.navigation.prevEl = prevRef.current;
              swiper.params.navigation.nextEl = nextRef.current;
              swiperRef.current = swiper;
            }}
            onSlideChange={handleSlideChange}
            onInit={(swiper) => {
              swiper.navigation.init();
              swiper.navigation.update();
              swiperRef.current = swiper;
              handleSlideChange(swiper);
            }}
            navigation={{
              prevEl: prevRef.current,
              nextEl: nextRef.current,
              disabledClass: "opacity-30 pointer-events-none",
            }}
            watchSlidesProgress={true}
            className="!pb-4"
          >
            {CERTIFICATES_DATA.map((cert) => (
              <SwiperSlide
                key={cert.id}
                className="p-4 pr-0"
                style={{ width: SWIPER_CONFIG.slideWidth }}
              >
                <CertificateCard cert={cert} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Progress Bar Section */}
        <div className="mt-6">
          <div className="flex items-center gap-4">
            {/* Previous Button */}
            <NavigationButton
              direction="prev"
              onClick={() => swiperRef.current?.slidePrev()}
              isHidden={isBeginning}
            />

            {/* Progress Bar */}
            <ProgressBar progress={progress} />

            {/* Next Button */}
            <NavigationButton
              direction="next"
              onClick={() => swiperRef.current?.slideNext()}
              isHidden={isEnd}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
