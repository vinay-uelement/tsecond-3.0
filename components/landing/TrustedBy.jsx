"use client";

import Image from "next/image";

// Partner and association logos
const PARTNER_LOGOS = [
  { src: "/landing/partners/nvidia.png", alt: "NVIDIA" },
  { src: "/landing/partners/dell.png", alt: "Dell" },
  { src: "/landing/partners/aws.png", alt: "AWS" },
  { src: "/landing/partners/us_army_badge.png", alt: "US Army" },
  { src: "/landing/partners/bigbearai.png", alt: "BigBear.ai" },
  { src: "/landing/partners/boeing.png", alt: "Boeing" },
  { src: "/landing/partners/curtiss.png", alt: "Curtiss-Wright" },
];

export default function TrustedBy() {
  return (
    <section
      className="w-full container-padding section-block-top bg-[var(--default)] transition-colors duration-300"
      id="partners"
    >
      <div className="w-full">
        {/* Section Heading */}
        <h1 className="text-left fl1 mb-6 md:mb-8 3xl:mb-10 !text-white">
          Partnerships & Associations
        </h1>

        {/* Partner Logos Grid */}
        <div className="flex flex-wrap items-center justify-center gap-10 lg:gap-12 3xl:gap-16 lg:grid lg:grid-cols-7">
          {PARTNER_LOGOS.map((logo, index) => (
            <div key={logo.alt} className="flex items-center justify-center">
              <Image
                loading="lazy"
                src={logo.src}
                alt={logo.alt}
                width={120}
                height={70}
                className="object-contain max-w-[130px] max-h-[50px] lg:max-w-[120px] lg:max-h-[110px]"
                style={{ height: "auto", width: "auto" }}
                sizes="(min-width: 768px) 120px, 80px"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
