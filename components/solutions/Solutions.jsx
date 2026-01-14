"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Breadcrumb from "../global/Breadcrumb";
import { defenceText } from "@/utils/textProcessor";

// Utility function to create URL-friendly slugs
const slugify = (str) =>
  str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

// Glassmorphism card styles
const GLASSMORPHISM_STYLES = {
  background: "rgba(255, 255, 255, 0.1)",
  backdropFilter: "blur(12px)",
  WebkitBackdropFilter: "blur(12px)",
  boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
};

// Swiper configuration
const SWIPER_CONFIG = {
  spaceBetween: 10,
  slideWidth: "min(435px, 90vw)",
};

// Scroll configuration for hash navigation
const SCROLL_CONFIG = {
  navbarHeight: 80,
  extraOffset: 20,
  scrollDelay: 300,
};

// Use cases data
const USE_CASES_DATA = [
  {
    imgTitle: "Distributed Command and Control",
    img: "/solutions/distributedCommand.webp",
    title: "Unified Command. Instant Decisions. Total Domain Control.",
    text: "Our intelligent command platforms deliver distributed mission control with real-time communication and AI-driven decision support. Built to synchronize operations across air, land, sea and cyber domains, it ensures resilient and adaptive command structures. This application empowers leaders to act quickly, even in complex and contested environments.",
    btn: "Book A Demo",
  },
  {
    imgTitle: "Autonomous Guidance and Navigation of Unmanned Systems",
    img: "/solutions/autonomousGuidance.webp",
    title: "Real-time Tactical Decision Support Systems",
    text: "Enable field commanders with AI-assisted decision-making tools that process battlefield intelligence, troop movements and resource allocation in real-time. Our platform provides strategic recommendations and tactical options based on current operational conditions and mission objectives.",
    btn: "Book A Demo",
  },
  {
    imgTitle: "Public Safety",
    img: "/solutions/safeguardnational.webp",
    title: "Joint Operations Command Integration",
    text: "Coordinate complex multi-domain operations across land, sea, air, space and cyber domains with hyperconverged command interfaces. Our system ensures seamless communication and synchronized execution between different military branches and allied forces.",
    btn: "Book A Demo",
  },
  {
    imgTitle: "Critical Infrastructure Protection",
    img: "/solutions/criticalInfrastructure.webp",
    title: "Emergency Response & Crisis Coordination",
    text: "Centralized coordination for large-scale emergency operations, ensuring real-time situational awareness and seamless multi-agency response.",
    btn: "Book A Demo",
  },
  {
    imgTitle: "Synthetic Simulation & Training in Multi-domain Environments",
    img: "/solutions/syntheticSimulation.webp",
    title: "Real-time Autonomous Management of Unmanned Systems",
    text: "AI-powered autonomy for drones and ground robots with obstacle avoidance, mission routing and safe operation in GPS-denied environments",
    btn: "Book A Demo",
  },
  {
    imgTitle:
      "Multi-domain Sensor Data Collection, Analysis & Forecasting at the Edge",
    img: "/solutions/multiDomain.webp",
    title: "Advanced Drone Swarm Coordination",
    text: "Intelligent multi-drone collaboration with coordinated mission execution, optimal coverage and collision-free performance.",
    btn: "Book A Demo",
  },
  {
    imgTitle: "Intelligent Logistics",
    img: "/solutions/contestedLogistics.webp",
    title: "Autonomous Ground Vehicle Navigation",
    text: "Deploy unmanned ground vehicles with advanced pathfinding and terrain analysis capabilities. Our AI-driven navigation systems adapt to changing environments, obstacles and mission parameters while maintaining operational security and stealth requirements.",
    btn: "Book A Demo",
  },
  {
    imgTitle: "Real time threat Identification",
    img: "/solutions/objectDetection.webp",
    title: "Air-gapped Protection for Sensitive Information",
    text: `Our AI-powered data protection ensures the security of classified and sensitive information through air-gapped systems. By combining real-time monitoring, advanced encryption and anomaly detection, we defend against evolving cyber threats. This application safeguards mission-critical operations and reinforces national ${defenceText()} strategies with zero network connectivity.`,
    btn: "Book A Demo",
  },
  {
    imgTitle: "Field Parts Manufacturing",
    img: "/solutions/fieldManufacturing.jpg",
    title: "AI-Driven Precision for Mission-Critical Components",
    text: "Enable on-site, real-time quality inspections via image analysis for defect detection, predictive maintenance through continuous sensor monitoring to prevent equipment failures during high-volume assembly, and supply chain optimization by fusing production and logistics data for just-in-time inventory ensuring rapid, reliable delivery of field-deployable defense parts in secure, disconnected environments.",
    btn: "Book A Demo",
  },
  {
    imgTitle: "Test and Evaluation Analytics",
    img: "/solutions/testEvaluation.webp",
    title: "Precision T&E Analytics for Defense Excellence",
    text: "Process & analyze vast test datasets from sensors, simulations, and field trials to deliver instant performance insights, anomaly detection, and compliance verification for weapons systems, aircraft, and munitions, enabling faster certification cycles and reduced evaluation costs in demanding defense scenarios.",
    btn: "Book A Demo",
  },
];

// Hero Section Component
const HeroSection = ({ breadObj }) => (
  <div
    className="w-full relative transition-colors section-block-breadcrumb container-padding !text-white"
    style={{
      backgroundColor: "#050816",
      backgroundImage: "url('/solutions/solutionHeroSectionimg.webp')",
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
      <h1 className="fl1 !text-white mb-4">
        No Cloud Dependency. No Compromise.
      </h1>
      <p className="fl3 !text-white max-w-3xl mx-auto">
        Empowering real-time intelligence at the Edge—secure, air-gapped and
        built for the world's toughest environments.
      </p>
    </div>
  </div>
);

// Introduction Section Component
const IntroSection = () => {
  const router = useRouter();

  return (
    <div className="bg-white section-block-padding">
      <div className="container-padding">
        <div className="flex flex-col-reverse xl:flex-row gap-12">
          {/* Left: Content */}
          <div className="flex-1 flex flex-col justify-between">
            <p className="fl3 mb-6 leading-relaxed text-center lg:text-left">
              Our advanced Edge AI and storage platforms are engineered for the
              most demanding conditions disconnected, power-denied and
              communication restricted.
            </p>

            <p className="!text-gray-700 fl4 mb-8 leading-relaxed text-center lg:text-left">
              From Rugged & compact devices to petabyte-scale systems:
            </p>

            {/* Feature Highlights */}
            <div className="flex flex-row items-center justify-center gap-2 md:gap-0 mb-8 overflow-hidden p-4 md:p-6 md:!pl-0">
              <div className="flex-1 lg:text-left">
                <p className="fl3-1 !font-poppins-semibold">
                  Onboard AI inferencing for instant insights
                </p>
              </div>

              <div className="w-px h-12 md:h-16 bg-gray-400  mx-2 md:mx-4" />

              <div className="flex-1 text-center lg:text-left">
                <p className="fl3-1 !font-poppins-semibold">
                  Massive local storage for uninterrupted data capture
                </p>
              </div>

              <div className="w-px h-12 md:h-16 bg-gray-400 mx-2 md:mx-4" />

              <div className="flex-1 text-center lg:text-left">
                <p className="fl3-1 !font-poppins-semibold">
                  Seamless data mobility across domains
                </p>
              </div>
            </div>

            <div className="flex justify-center lg:justify-start text-center">
              <div className="card-btn">
                <button onClick={() => router.push("/products")}>
                  Know More
                </button>
              </div>
            </div>
          </div>

          {/* Right: Image */}
          <div className="flex-1 w-full">
            <div className="relative w-full aspect-[16/9] rounded-[10px] overflow-hidden bg-gray-200">
              <Image
                src="/solutions/solutionIntro.webp"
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

// Individual Use Case Section Component
const UseCaseSection = ({ useCase, index, router }) => {
  const isEven = index % 2 === 0;
  const hasBackground = index % 2 === 0;

  return (
    <div
      id={slugify(useCase.imgTitle)}
      className={`py-8 ${
        hasBackground
          ? "bg-[#eeeeee] "
          : "bg-white "
      }`}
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
              <div className="card-btn flex justify-center">
                <button
                  className=""
                  onClick={() => router.push("/contact")}
                >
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

// Featured Use Case Card Component
const FeaturedUseCaseCard = ({ useCase, router }) => (
  <div
    id={slugify(useCase.imgTitle)}
    className="bg-[var(--card-bg)] rounded-[10px] overflow-hidden shadow-global p-4 md:p-6 flex flex-col h-full min-h-[400px] md:min-h-[630px]"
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
      <h3 className="fl2 text-center text-black mb-3">
        {useCase.imgTitle}
      </h3>
      <h4 className="fl3 mb-6 text-center">{useCase.title}</h4>
      <p className="text-gray-600 fl4 text-center mb-6 flex-1">
        {useCase.text}
      </p>

      <div className="flex justify-center">
        <div className="card-btn flex justify-center">
          <button
            className=" "
            onClick={() => router.push("/contact")}
          >
            {useCase.btn}
          </button>
        </div>
      </div>
    </div>
  </div>
);

// Featured Use Cases Section (Swiper Carousel)
const FeaturedUseCasesSection = ({ useCases, router }) => (
  <div className="bg-white ">
    <div className="container-padding section-block-padding">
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

// Main Solutions Component
export default function Solutions() {
  const router = useRouter();

  // Breadcrumb configuration
  const breadObj = {
    home: "/",
    Solutions: "/solutions",
    uses: "/solutions",
  };

  // Handle hash navigation on page load
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;

    const id = hash.replace("#", "");

    setTimeout(() => {
      const element = document.getElementById(id);
      if (!element) return;

      const yOffset = -(SCROLL_CONFIG.navbarHeight + SCROLL_CONFIG.extraOffset);
      const y =
        element.getBoundingClientRect().top + window.pageYOffset + yOffset;

      window.scrollTo({ top: y, behavior: "smooth" });
    }, SCROLL_CONFIG.scrollDelay);
  }, []);

  // Organize use cases into sections
  const firstTwoUseCases = USE_CASES_DATA.slice(0, 2);
  const featuredUseCases = USE_CASES_DATA.slice(3, 6);
  const remainingUseCases = [USE_CASES_DATA[2], ...USE_CASES_DATA.slice(6)];

  return (
    <div className="bg-white min-h-screen scroll-pt-[140px]">
      <HeroSection breadObj={breadObj} />
      <IntroSection />

      {/* Use Cases Title */}
      <div className="container-padding pb-4 bg-white ">
        <h1 className="title text-center md:text-left text-black title-content-gap">
          Use Cases
        </h1>
      </div>

      {/* First Two Use Cases */}
      {firstTwoUseCases.map((useCase, index) => (
        <UseCaseSection
          key={index}
          useCase={useCase}
          index={index}
          router={router}
        />
      ))}

      {/* Featured Use Cases Carousel */}
      <FeaturedUseCasesSection useCases={featuredUseCases} router={router} />

      {/* Remaining Use Cases */}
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
