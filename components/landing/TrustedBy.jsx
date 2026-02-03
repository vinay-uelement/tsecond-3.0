"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { partnershipService } from "@/services/partnershipService";

const TENANT_ID = process.env.NEXT_PUBLIC_TENANT_ID || 'ed32881f-8736-4411-afc7-812b8fdf421a';

// Fallback partner logos (in case API fails)
const FALLBACK_PARTNER_LOGOS = [
  { src: "/landing/partners/nvidia.png", alt: "NVIDIA", website_url: null },
  { src: "/landing/partners/dell.png", alt: "Dell", website_url: null },
  { src: "/landing/partners/aws.png", alt: "AWS", website_url: null },
  { src: "/landing/partners/us_army_badge.png", alt: "US Army", website_url: null },
  { src: "/landing/partners/bigbearai.png", alt: "BigBear.ai", website_url: null },
  { src: "/landing/partners/boeing.png", alt: "Boeing", website_url: null },
  { src: "/landing/partners/curtiss.png", alt: "Curtiss-Wright", website_url: null },
];

export default function TrustedBy() {
  const [partnerships, setPartnerships] = useState(FALLBACK_PARTNER_LOGOS);
  const [isLoading, setIsLoading] = useState(true);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    
    const fetchPartnerships = async () => {
      try {
        const apiData = await partnershipService.getActivePartnerships(TENANT_ID);
        
        if (apiData.length > 0) {
          // Transform API data to match component format
          const transformedData = apiData.map((partnership) => ({
            src: partnership.logo_url,
            alt: partnership.website_url 
              ? new URL(partnership.website_url).hostname.replace('www.', '')
              : 'Partner',
            website_url: partnership.website_url,
            id: partnership.id,
          }));
          
          setPartnerships(transformedData);
          console.log('✅ Using API partnerships:', transformedData.length);
        } else {
          console.log('⚠️ No API data, using fallback partnerships');
          setPartnerships(FALLBACK_PARTNER_LOGOS);
        }
      } catch (error) {
        console.error('❌ Error loading partnerships, using fallback:', error);
        setPartnerships(FALLBACK_PARTNER_LOGOS);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPartnerships();
  }, []);

  // Don't render during SSR
  if (!isMounted) {
    return (
      <section
        className="w-full container-padding section-block-top bg-[var(--default)] transition-colors duration-300"
        id="partners"
      >
        <div className="w-full">
          <h1 className="text-left fl1 mb-6 md:mb-8 3xl:mb-10 !text-white">
            Partnerships & Associations
          </h1>
          <div className="flex flex-wrap items-center justify-center gap-10 lg:gap-12 3xl:gap-16 lg:grid lg:grid-cols-7">
            {/* Show fallback during SSR */}
            {FALLBACK_PARTNER_LOGOS.map((logo, index) => (
              <div key={index} className="flex items-center justify-center">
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

        {/* Loading State */}
        {isLoading && (
          <div className="flex justify-center items-center py-12">
            <div className="text-white">Loading partnerships...</div>
          </div>
        )}

        {/* Partner Logos Grid */}
        {!isLoading && (
          <div className="flex flex-wrap items-center justify-center gap-10 lg:gap-12 3xl:gap-16 lg:grid lg:grid-cols-7">
            {partnerships.map((logo, index) => (
              <div key={logo.id || index} className="flex items-center justify-center">
                {logo.website_url ? (
                  <a 
                    href={logo.website_url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="transition-opacity hover:opacity-80"
                  >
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
                  </a>
                ) : (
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
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
