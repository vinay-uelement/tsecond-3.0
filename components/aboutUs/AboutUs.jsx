"use client";

import Image from "next/image";

import CertificatesAndAwards from "./CertificatesAndAwards";
import OurLeaders from "./OurLeader";
import Breadcrumb from "../global/Breadcrumb";
import TrustedBy from "../landing/TrustedBy";

// Breadcrumb configuration
const BREADCRUMB_CONFIG = {
  home: "/",
  about: "/about-us",
};

// Hero Section Component
const HeroSection = () => (
  <div className="w-full flex flex-col items-center justify-center pb-10 md:pb-16 3xl:pb-20 pt-8 md:pt-0 container-padding">
    <div className="title-content-gap">
      <h1 className="text-center fl1 mb-4">About Tsecond</h1>
      <h2 className="text-center fl3">
        Low-SWaP Edge Al and Storage for Mission-Critical Warfighting Operations
      </h2>
    </div>
    <p className="text-center fl4 md:w-[80%] w-full">
      Tsecond is a defense technology company delivering low-SWaP edge Al and
      high-performance storage for mission-critical operations in contested
      environments. Its BRYCK platform integrates on-device Al inferencing,
      petabyte-scale storage, and high-performance compute into a rugged system
      engineered for air-gapped and DDIL operations, enabling secure, autonomous
      data processing in power and communications-denied conditions.
    </p>
  </div>
);

// Hero Image Component
const HeroImage = () => (
  <section className="relative h-[225px] sm:h-[400px] lg:h-[600px] 3xl:h-[700px] flex items-center justify-center bg-cover bg-center">
    <Image
      src="/aboutUs/aboutus-hero.png"
      alt="Tsecond team working on edge AI infrastructure"
      fill
      className="md:object-cover object-cover"
      loading="lazy"
      sizes="(max-width:640px) 100vw, (max-width:1024px) 100vw, 1200px"
      quality={75}
    />
  </section>
);

// Philosophy Image Component
const PhilosophyImage = ({ src, alt, className = "" }) => (
  <div
    className={`relative w-full h-full overflow-hidden rounded-[8px] ${className}`}
  >
    <Image
      src={src}
      alt={alt}
      fill
      className="object-cover transition-transform duration-300 hover:scale-105"
      loading="lazy"
      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
      quality={75}
    />
  </div>
);

// Philosophy Images Grid - Desktop Component
const PhilosophyImagesDesktop = () => (
  <div
    className="hidden lg:grid gap-4 h-[350px] md:h-[400px]"
    style={{ gridTemplateColumns: "minmax(0, 2fr) minmax(0, 1fr)" }}
  >
    {/* Large image on the left */}
    <PhilosophyImage
      src="/aboutUs/tsec-team-2-web.png"
      alt="Innovation meeting discussing defense technology"
    />

    {/* Two smaller images stacked on the right */}
    <div className="flex flex-col gap-4 min-w-0">
      <PhilosophyImage
        src="/aboutUs/tsec-team1-web.png"
        alt="Team collaboration on edge AI solutions"
      />
      <PhilosophyImage
        src="/aboutUs/tsecond-award-web.png"
        alt="Strategic discussion and team achievements"
      />
    </div>
  </div>
);

// Philosophy Images Grid - Mobile Component
const PhilosophyImagesMobile = () => (
  <div className="flex flex-col gap-4 lg:hidden">
    <PhilosophyImage
      src="/aboutUs/tsec-team-2-web.png"
      alt="Innovation meeting discussing defense technology"
      className="h-64"
    />
    <PhilosophyImage
      src="/aboutUs/tsec-team1-web.png"
      alt="Team collaboration on edge AI solutions"
      className="h-64"
    />
    <PhilosophyImage
      src="/aboutUs/tsecond-award-web.png"
      alt="Strategic discussion and team achievements"
      className="h-64"
    />
  </div>
);

// Our Philosophy Section Component
const PhilosophySection = () => (
  <section className="section-block-padding container-padding">
    <div className="w-full pr-0 md:pr-10 2xl:pr-12 3xl:pr-16">
      <div className="grid grid-cols-1 lg:grid-cols-[35%_65%] gap-8 lg:gap-12 items-center">
        {/* Text Content */}
        <div className="flex flex-col justify-center">
          <h2 className="fl1 mb-6">Our Philosophy</h2>
          <p className="fl4 leading-relaxed">
            At Tsecond, we build rugged, portable tech that protects critical
            data and delivers instant insights at the Edge empowering defense,
            aerospace, manufacturing, and data-driven enterprises to operate
            securely and decisively in the toughest environments.
            <br />
            <br />
            With solutions like BRYCK and a global network of partners, we make
            moving massive data simple, secure, and mission-ready.
          </p>
        </div>

        {/* Images Grid */}
        <div className="w-full min-w-0 bg-[#f3f3f3] p-4 md:p-8 rounded-[8px]">
          <PhilosophyImagesDesktop />
          <PhilosophyImagesMobile />
        </div>
      </div>
    </div>
  </section>
);

// Main About Us Component
export default function AboutUs() {
  return (
    <div className="w-full bg-[var(--background)] text-[var(--foreground)] transition-colors duration-300">
      {/* Breadcrumb */}
      <div className="md:pt-10 md:mb-16">
        <Breadcrumb breadObj={BREADCRUMB_CONFIG} />
      </div>

      {/* Hero Section */}
      <HeroSection />

      {/* Hero Image */}
      <HeroImage />

      {/* Our Philosophy */}
      <PhilosophySection />

      {/* Our Leaders */}
      <section className="container-padding bg-[var(--eee-gray)] section-block-padding">
        <OurLeaders />
      </section>

      {/* Certificates */}
      <CertificatesAndAwards />

      {/* Testimonials */}
      <section className="section-block-bottom">
        <TrustedBy />
      </section>
    </div>
  );
}
