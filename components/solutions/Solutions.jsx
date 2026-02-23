"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Breadcrumb from "../global/Breadcrumb";

// ── Utility ───────────────────────────────────────────────────
const slugify = (str) =>
  str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const GLASSMORPHISM_STYLES = {
  background: "rgba(255, 255, 255, 0.1)",
  backdropFilter: "blur(12px)",
  WebkitBackdropFilter: "blur(12px)",
  boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
};

const SWIPER_CONFIG = {
  spaceBetween: 10,
  slideWidth: "min(435px, 90vw)",
};

// ── Hero Section ──────────────────────────────────────────────
const HeroSection = ({ hero, breadObj }) => (
  <div
    className="w-full relative transition-colors section-block-breadcrumb container-padding !text-white"
    style={{
      backgroundColor: "#050816",
      backgroundImage: `url('${hero.backgroundImage}')`,
      backgroundSize: "cover",
      backgroundPosition: "center 80%",
      backgroundRepeat: "no-repeat",
    }}
  >
    <div className="absolute inset-0 bg-black/30" />

    <div className="absolute md:top-12 top-3 left-1/2 -translate-x-1/2 z-20">
      <Breadcrumb breadObj={breadObj} />
    </div>

    <div
      className="relative z-10 text-center mt-6 w-fit mx-auto text-white px-6 md:p-20 p-10 rounded-[6px] border border-white/50"
      style={GLASSMORPHISM_STYLES}
    >
      <h1 className="fl1 !text-white mb-4">{hero.title}</h1>
      <p className="fl3 !text-white max-w-3xl mx-auto">{hero.description}</p>
    </div>
  </div>
);

// ── Intro Section ─────────────────────────────────────────────
const IntroSection = ({ intro }) => {
  const router = useRouter();

  return (
    <div className="bg-white section-block-padding">
      <div className="container-padding">
        <div className="flex flex-col-reverse xl:flex-row gap-12">
          {/* Left: Content */}
          <div className="flex-1 flex flex-col justify-between">
            <p className="fl3 mb-6 leading-relaxed text-center lg:text-left">
              {intro.description}
            </p>

            <p className="!text-gray-700 fl4 mb-8 leading-relaxed text-center lg:text-left">
              {intro.subtitle}
            </p>

            {/* Feature Highlights */}
            <div className="flex flex-row items-center justify-center gap-2 md:gap-0 mb-8 overflow-hidden p-4 md:p-6 md:!pl-0">
              {intro.features.split(",").map((feature, index) => (
                <div key={index} className="flex items-center flex-1">
                  {index > 0 && (
                    <div className="w-px h-12 md:h-16 bg-gray-400 mx-2 md:mx-4" />
                  )}
                  <div className="flex-1 text-center lg:text-left">
                    <p className="fl3-1 !font-inter-semibold">{feature}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-center lg:justify-start text-center">
              <div className="card-btn">
                <button onClick={() => router.push(intro.ctaLink)}>
                  {intro.ctaText}
                </button>
              </div>
            </div>
          </div>

          {/* Right: Image */}
          <div className="flex-1 w-full">
            <div className="relative w-full aspect-[16/9] rounded-[10px] overflow-hidden bg-gray-200">
              <Image
                src={intro.image}
                alt="Edge AI Platform"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                quality={80}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ── Individual Use Case Section ───────────────────────────────
const UseCaseSection = ({ useCase, index, router }) => {
  const isEven = index % 2 === 0;
  const hasBackground = index % 2 === 0;

  return (
    <div
      id={slugify(useCase.imgTitle)}
      className={`py-8 ${hasBackground ? "bg-[#eeeeee]" : "bg-white"}`}
    >
      <div className="container-padding py-6 md:py-8 3xl:py-10">
        <div
          className={`flex flex-col ${
            isEven ? "lg:flex-row" : "lg:flex-row-reverse"
          } gap-4 lg:gap-12 items-stretch h-full`}
        >
          {/* Image */}
          <div className="flex-1 w-full">
            <div className="relative w-full h-full min-h-[300px] md:min-h-[400px]">
              <Image
                src={useCase.img}
                alt={useCase.imgTitle}
                fill
                className="object-cover rounded-[10px]"
                sizes="(max-width: 768px) 100vw, 50vw"
                quality={80}
                loading={index < 2 ? "eager" : "lazy"}
              />
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 text-center lg:text-left justify-between flex flex-col">
            <h2 className="fl1 mb-3 w-[90%] lg:w-full mx-auto text-center lg:text-left">
              {useCase.imgTitle}
            </h2>
            <div className="mb-6">
              <h3 className="fl3 mb-6">{useCase.title}</h3>
              <p className="!text-gray-600 fl4 mb-6 leading-relaxed">
                {useCase.text}
              </p>
            </div>
            <div className="flex justify-center lg:justify-start lg:mt-12">
              <div className="card-btn text-black! border-black! hover:text-white! flex justify-center">
                <button onClick={() => router.push("/contact")}>
                  {useCase.btn}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ── Featured Use Case Card ─────────────────────────────────────
const FeaturedUseCaseCard = ({ useCase, router }) => (
  <div
    id={slugify(useCase.imgTitle)}
    className="bg-white rounded-[10px] overflow-hidden shadow-global p-4 md:p-6 flex flex-col h-full min-h-[400px] md:min-h-[630px]"
  >
    <div className="relative h-64 w-full flex-shrink-0">
      <Image
        src={useCase.img}
        alt={useCase.imgTitle}
        fill
        className="object-cover rounded-[10px]"
        sizes="(max-width: 768px) 100vw, 33vw"
        quality={75}
      />
    </div>

    <div className="py-6 flex-1 flex flex-col">
      <h3 className="fl2 text-center mb-3">{useCase.imgTitle}</h3>
      <h4 className="fl3 mb-6 text-center">{useCase.title}</h4>
      <p className="fl4 text-center mb-6 flex-1">{useCase.text}</p>

      <div className="flex justify-center">
        <div className="card-btn text-black! border-black! hover:text-white! flex justify-center">
          <button onClick={() => router.push("/contact")}>{useCase.btn}</button>
        </div>
      </div>
    </div>
  </div>
);

// ── Featured Use Cases Carousel ───────────────────────────────
const FeaturedUseCasesSection = ({ useCases, router }) => (
  <div className="bg-[#eeeeee]">
    <div className="container-padding pt-10">
      <h2 className="fl1 text-center md:text-left text-black title-content-gap">
        Other Use Cases
      </h2>

      <div className="flex justify-center w-full">
        <Swiper
          modules={[Pagination]}
          spaceBetween={SWIPER_CONFIG.spaceBetween}
          slidesPerView="auto"
          pagination={{
            clickable: true,
            bulletClass: "swiper-pagination-bullet hero-bullet",
            bulletActiveClass:
              "swiper-pagination-bullet-active hero-bullet-active",
          }}
          touchEventsTarget="container"
          simulateTouch={true}
          allowTouchMove={true}
          className="overflow-hidden hero-swiper !pb-[25px] !p-4"
        >
          {useCases.map((useCase, index) => (
            <SwiperSlide
              key={index}
              className="!h-auto p-4 pr-0 pb-6"
              style={{ width: SWIPER_CONFIG.slideWidth }}
            >
              <FeaturedUseCaseCard useCase={useCase} router={router} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  </div>
);

// ── Main Component ────────────────────────────────────────────
export default function Solutions() {
  const router = useRouter();
  const [solutionData, setSolutionData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSolution = async () => {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/solutions/active`,
          {
            headers: {
              "X-Tenant-Slug": process.env.NEXT_PUBLIC_TENANT_SLUG,
            },
          },
        );

        if (!res.ok) throw new Error(`Failed to fetch: ${res.status}`);

        const data = await res.json();
        setSolutionData(data);
      } catch (err) {
        console.error("Solutions fetch error:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchSolution();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl">Loading...</p>
      </div>
    );
  }

  if (error || !solutionData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-red-500">
          {error || "No active solution found."}
        </p>
      </div>
    );
  }

  // ✅ API returns use_cases (snake_case)
  const { hero, intro, use_cases: useCases = [] } = solutionData;

  const breadObj = {
    home: "/",
    Solutions: "/solutions",
    uses: "/solutions",
  };

  const firstTwoUseCases = useCases.slice(0, 2);
  const featuredUseCases = useCases.filter((uc) => uc.featured === true);
  const remainingUseCases = useCases.filter(
    (uc, index) => index > 1 && uc.featured !== true,
  );

  return (
    <div className="bg-white min-h-screen scroll-pt-[140px]">
      <HeroSection hero={hero} breadObj={breadObj} />
      <IntroSection intro={intro} />

      <div className="bg-[#eeeeee]">
        <div className="container-padding pt-10">
          <h1 className="fl1 text-center md:text-left text-black">Use Cases</h1>
        </div>
        {firstTwoUseCases.map((useCase, index) => (
          <UseCaseSection
            key={index}
            useCase={useCase}
            index={index}
            router={router}
          />
        ))}
      </div>

      <FeaturedUseCasesSection useCases={featuredUseCases} router={router} />

      {remainingUseCases.map((useCase, index) => (
        <UseCaseSection
          key={index + 2}
          useCase={useCase}
          index={index + 2}
          router={router}
        />
      ))}
    </div>
  );
}
