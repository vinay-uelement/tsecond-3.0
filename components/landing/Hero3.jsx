"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import HeroMedia from "./HeroMedia";
import { defenceText } from "@/utils/textProcessor";
import { heroService } from "@/services/heroService";
import { transformHeroData } from "@/utils/heroDataTransformer";

// Country mapping utilities
const COUNTRY_CODE_MAP = {
  IN: "india",
  US: "usa",
  GB: "uk",
};

const normalizeCountry = (countryInput) => {
  if (!countryInput) return "india";
  if (COUNTRY_CODE_MAP[countryInput]) {
    return COUNTRY_CODE_MAP[countryInput];
  }
  if (["india", "usa", "uk"].includes(countryInput.toLowerCase())) {
    return countryInput.toLowerCase();
  }
  return "india";
};

// Fallback media configuration
const FALLBACK_MEDIA = [
  {
    type: "video",
    src: "/videos/tsecond-intro-desktop-v3.mp4",
    mobileSrc: "/videos/tsecond-intro-mobile-v3.mp4",
    duration: 12000,
  },
  {
    type: "image",
    src: "/industries/energynew.webp",
    duration: 4000,
  },
  {
    type: "image",
    src: "/industries/media-banner.webp",
    duration: 4000,
  },
];

// Static content configuration (your original content)
const SHARED_CONTENT = {
  title: [
    "Enabling the global warfighter with BRYCK",
    "Designed for Tactical Edge.",
    "Air-gapped AI Infrastructure.",
    "Ready for the Mission.",
  ],
  subtitle: [
    "High-Throughput, Rugged Edge AI Storage with On-Device Inferencing",
    `Shaping the Future of ${defenceText()} Data.`,
    `Zero-trust security designed for ${defenceText()} operations.`,
  ],
};

const COUNTRY_DATA = {
  india: { ...SHARED_CONTENT },
  usa: { ...SHARED_CONTENT },
  uk: { ...SHARED_CONTENT },
};

const TYPING_SPEED = {
  typing: 140,
  deleting: 120,
  pauseAfterTyping: 5000,
};

const SUBTITLE_TRANSITION_DURATION = 2000;

export default function Hero3() {
  const router = useRouter();
  const timerRef = useRef(null);

  // Country state
  const [country, setCountry] = useState("india");

  // API media state
  const [heroMedia, setHeroMedia] = useState([]);
  const [loadingMedia, setLoadingMedia] = useState(true);
  const [slideshowItems, setSlideshowItems] = useState([]);

  // Slideshow state
  const [currentSlide, setCurrentSlide] = useState(0);

  // Typing animation state
  const [displayedText, setDisplayedText] = useState("");
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [showCursor, setShowCursor] = useState(true);

  // Media loading state
  const [desktopMediaLoaded, setDesktopMediaLoaded] = useState(false);
  const [mobileMediaLoaded, setMobileMediaLoaded] = useState(false);

  // Subtitle cycling state
  const [subtitleIndex, setSubtitleIndex] = useState(0);

  const selectedCountryData = COUNTRY_DATA[country] ?? COUNTRY_DATA.india;

  // Fetch media from API
  useEffect(() => {
    async function loadHeroMedia() {
      try {
        const slug = "admin-1765795496951";
        const data = await heroService.getActiveHeroSections(slug);
        const transformed = transformHeroData(data);

        console.log("Fetched hero media:", transformed);

        setHeroMedia(transformed);

        // Create slideshow configuration from API data
        if (transformed.length > 0) {
          const items = transformed.map((item, index) => ({
            type: item.type, // 'image' or 'video'
            src: item.src,
            mobileSrc: item.mobileSrc, // if available
            index: index,
            duration: item.type === "video" ? 12000 : 4000, // 12s for video, 4s for image
          }));
          setSlideshowItems(items);
        } else {
          // Use fallback media if API returns no data
          console.log("No API data, using fallback media");
          setSlideshowItems(FALLBACK_MEDIA);
        }
      } catch (error) {
        console.error("Error loading hero media:", error);
        // Use fallback media on error
        setSlideshowItems(FALLBACK_MEDIA);
      } finally {
        setLoadingMedia(false);
      }
    }

    loadHeroMedia();
  }, []);

  // Slideshow auto-advance effect
  useEffect(() => {
    if (slideshowItems.length === 0) return;

    const currentSlideDuration = slideshowItems[currentSlide]?.duration || 4000;

    timerRef.current = setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % slideshowItems.length);
      setDesktopMediaLoaded(false);
      setMobileMediaLoaded(false);
    }, currentSlideDuration);

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [currentSlide, slideshowItems]);

  // Initialize country from localStorage
  useEffect(() => {
    if (typeof window === "undefined") return;

    const savedCountry = localStorage.getItem("selectedCountry");
    if (savedCountry) {
      setCountry(normalizeCountry(savedCountry));
    }

    const handleCountryChange = (e) => {
      const normalizedCountry = normalizeCountry(e.detail);
      setCountry(normalizedCountry);
    };

    window.addEventListener("countryChange", handleCountryChange);
    return () =>
      window.removeEventListener("countryChange", handleCountryChange);
  }, []);

  // Reset animation when country changes
  useEffect(() => {
    setDisplayedText("");
    setLineIndex(0);
    setCharIndex(0);
    setDeleting(false);
    setSubtitleIndex(0);
  }, [country]);

  // Subtitle cycling effect
  useEffect(() => {
    const interval = setInterval(() => {
      setSubtitleIndex(
        (prev) => (prev + 1) % selectedCountryData.subtitle.length,
      );
    }, SUBTITLE_TRANSITION_DURATION);

    return () => clearInterval(interval);
  }, [selectedCountryData.subtitle.length]);

  // Typing animation effect
  useEffect(() => {
    const currentLine = selectedCountryData.title[lineIndex];
    const speed = deleting ? TYPING_SPEED.deleting : TYPING_SPEED.typing;

    const timeout = setTimeout(() => {
      if (!deleting && charIndex < currentLine.length) {
        setDisplayedText(currentLine.substring(0, charIndex + 1));
        setCharIndex(charIndex + 1);
      } else if (deleting && charIndex > 0) {
        setDisplayedText(currentLine.substring(0, charIndex - 1));
        setCharIndex(charIndex - 1);
      } else if (!deleting && charIndex === currentLine.length) {
        setTimeout(() => setDeleting(true), TYPING_SPEED.pauseAfterTyping);
      } else if (deleting && charIndex === 0) {
        setLineIndex((prev) => (prev + 1) % selectedCountryData.title.length);
        setDeleting(false);
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [charIndex, deleting, lineIndex, selectedCountryData.title]);

  // Manual slide change handler
  const handleSlideChange = (index) => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    setCurrentSlide(index);
    setDesktopMediaLoaded(false);
    setMobileMediaLoaded(false);
  };

  // Loading state
  if (loadingMedia) {
    return (
      <div className="relative w-full h-[calc(100vh-var(--navbar-height))] bg-gray-900 flex items-center justify-center">
        <p className="text-white">Loading...</p>
      </div>
    );
  }

  const currentSlideItem = slideshowItems[currentSlide];

  return (
    <div className="">
      <section className="relative w-full h-[calc(100vh-12px-var(--navbar-height))] bg-cover bg-center transition-all duration-700 grid lg:block place-content-center">
        {/* Desktop Media */}
        <HeroMedia
          type={currentSlideItem.type}
          src={currentSlideItem.src}
          isMobile={false}
          loaded={desktopMediaLoaded}
          setLoaded={setDesktopMediaLoaded}
        />

        {/* Mobile Media */}
        <HeroMedia
          type={currentSlideItem.type}
          src={currentSlideItem.mobileSrc || currentSlideItem.src}
          isMobile={true}
          loaded={mobileMediaLoaded}
          setLoaded={setMobileMediaLoaded}
        />

        {/* Slideshow Indicators */}
        {slideshowItems.length > 1 && (
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex gap-2">
            {slideshowItems.map((_, index) => (
              <button
                key={index}
                onClick={() => handleSlideChange(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? "w-8 bg-white"
                    : "w-2 bg-white/50 hover:bg-white/75"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        )}

        {/* Hero Content - Your Original Static Content */}
        <div className="w-full flex flex-col-reverse lg:flex-row gap-3 items-center">
          <div className="z-10 mx-auto lg:mx-[unset] md:w-full w-full container-padding flex flex-col items-start justify-start lg:h-screen lg:justify-center text-white absolute bottom-18 lg:static left-0">
            <h1 className="md:text-[40px] text-[25px] w-full md:w-auto font-inter-semibold ">
              Edge. AI. Compute.
            </h1>

            <h1 className="md:text-[40px] text-[17px] font-inter-semibold leading-relaxed tracking-wide mb-4 md:mb-10">
              <span className="whitespace-pre-line">
                {displayedText}
                {showCursor && (
                  <span className="ml-1 inline-block w-[0.25em] h-[0.7em] bg-white align-baseline animate-blink" />
                )}
              </span>
            </h1>

            <div className="relative fl3 !text-white w-full overflow-hidden mb-4 min-h-[3em] flex items-start text-left">
              {selectedCountryData.subtitle.map((line, i) => (
                <div
                  key={i}
                  className={`absolute transition-all duration-700 ease-in-out leading-tight ${
                    i === subtitleIndex
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-4"
                  }`}
                >
                  <span className="block">{line}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 justify-center md:justify-start items-center w-full md:mt-10 mt-4">
              <div className="gradient-btn-wrapper-white w-[200px]">
                <button
                  className="gradient-btn-white w-[200px]"
                  onClick={() => router.push("/products")}
                >
                  Explore Products
                </button>
              </div>
              <div className="gradient-btn-wrapper ">
                <button
                  className="gradient-bg-btn w-[200px]"
                  onClick={() => router.push("/contact#footer")}
                >
                  Schedule a Demo
                </button>
              </div>
            </div>
          </div>
        </div>

        <style jsx>{`
          @keyframes blink {
            0%,
            50%,
            100% {
              opacity: 1;
            }
            25%,
            75% {
              opacity: 0;
            }
          }
          .animate-blink {
            animation: blink 2s step-start infinite;
          }
        `}</style>
      </section>
    </div>
  );
}
