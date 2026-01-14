"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import HeroMedia from "./HeroMedia";
import { defenceText } from "@/utils/textProcessor";

// Slideshow configuration with individual durations
const SLIDESHOW_ITEMS = [
  { type: "video", index: 0, duration: 12000 }, // 12 seconds for video
  { type: "image", index: 1, duration: 4000 },  // 4 seconds for image 1
  { type: "image", index: 2, duration: 4000 },  // 4 seconds for image 2
];

// Country mapping utilities (keep existing)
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

// Updated content configuration with images
const SHARED_CONTENT = {
  video: "/videos/tsecond-intro-desktop-v3.mp4",
  mobilevideo: "/videos/tsecond-intro-mobile-v3.mp4",
  images: [
    {
      desktop: "/industries/energynew.webp",
      mobile: "/industries/energynew.webp",
    },
    {
      desktop: "/industries/media-banner.webp",
      mobile: "/industries/media-banner.webp",
    },
  ],
  title: [
    "World's first AI & Storage Infrastructure",
    "Built for the Edge.",
    "Delivering AI+Data Superiority.",
    "Designed for Tactical Edge.",
    "Petabyte-scale rugged Storage.",
    "Air-gapped AI Infrastructure.",
    "Ready for the Mission.",
  ],
  subtitle: [
    "Driving Open Standards & Powering Innovation at the Edge.",
    "Real-time AI Inferencing to accelerate decision advantage.",
    `Shaping the Future of ${defenceText()} Data.`,
    `Zero-trust security designed for ${defenceText()} operations.`,
  ],
};

const COUNTRY_DATA = {
  india: {
    ...SHARED_CONTENT,
    bg: "/landing/India_Landing_Page-new.webp",
  },
  usa: {
    ...SHARED_CONTENT,
    bg: "/landing/USA-Landing-Page01.webp",
  },
  uk: {
    ...SHARED_CONTENT,
    bg: "/landing/UK-Landing-Page01.webp",
  },
};

const TYPING_SPEED = {
  typing: 140,
  deleting: 120,
  pauseAfterTyping: 5000,
};

const SUBTITLE_TRANSITION_DURATION = 2000;

export default function Hero() {
  const router = useRouter();
  const timerRef = useRef(null); // Use ref to store timer

  // Country state
  const [country, setCountry] = useState("india");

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

  // Slideshow auto-advance effect with variable timing
  useEffect(() => {
    const currentSlideDuration = SLIDESHOW_ITEMS[currentSlide].duration;

    timerRef.current = setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDESHOW_ITEMS.length);
      // Reset media loaded state when switching slides
      setDesktopMediaLoaded(false);
      setMobileMediaLoaded(false);
    }, currentSlideDuration);

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [currentSlide]); // Re-run when currentSlide changes

  // Initialize country from localStorage and listen for changes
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
    setCurrentSlide(0);
  }, [country]);

  // Subtitle cycling effect
  useEffect(() => {
    const interval = setInterval(() => {
      setSubtitleIndex(
        (prev) => (prev + 1) % selectedCountryData.subtitle.length
      );
    }, SUBTITLE_TRANSITION_DURATION);

    return () => clearInterval(interval);
  }, [selectedCountryData.subtitle.length]);

  // Typing animation effect (keep existing)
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

  const currentSlideItem = SLIDESHOW_ITEMS[currentSlide];

  // Manual slide change handler
  const handleSlideChange = (index) => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    setCurrentSlide(index);
    setDesktopMediaLoaded(false);
    setMobileMediaLoaded(false);
  };

  return (
    <div className="">
      <section className="relative w-full h-[calc(100vh-var(--navbar-height))] bg-cover bg-center transition-all duration-700 grid lg:block place-content-center">
        {/* Render current slide */}
        {currentSlideItem.type === "video" ? (
          <>
            {/* Desktop Video */}
            <HeroMedia
              type="video"
              src={selectedCountryData.video}
              isMobile={false}
              loaded={desktopMediaLoaded}
              setLoaded={setDesktopMediaLoaded}
            />

            {/* Mobile Video */}
            <HeroMedia
              type="video"
              src={selectedCountryData.mobilevideo}
              isMobile={true}
              loaded={mobileMediaLoaded}
              setLoaded={setMobileMediaLoaded}
            />
          </>
        ) : (
          <>
            {/* Desktop Image */}
            <HeroMedia
              type="image"
              src={selectedCountryData.images[currentSlideItem.index - 1].desktop}
              isMobile={false}
              loaded={desktopMediaLoaded}
              setLoaded={setDesktopMediaLoaded}
            />

            {/* Mobile Image */}
            <HeroMedia
              type="image"
              src={selectedCountryData.images[currentSlideItem.index - 1].mobile}
              isMobile={true}
              loaded={mobileMediaLoaded}
              setLoaded={setMobileMediaLoaded}
            />
          </>
        )}

        {/* Slideshow Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex gap-2">
          {SLIDESHOW_ITEMS.map((_, index) => (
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

        {/* Hero Content - keep existing JSX */}
        <div className="w-full flex flex-col-reverse lg:flex-row gap-3 items-center">
          <div className="z-10 mx-auto lg:mx-[unset] md:w-full w-full container-padding flex flex-col items-start justify-start lg:h-screen lg:justify-center text-white absolute bottom-18 lg:static left-0">
            <h1 className="md:text-[40px] text-[25px] w-full md:w-auto font-sora-bold">
              AI. Data. Unbounded
            </h1>

            <h1 className="md:text-[40px] text-[17px] font-sora-bold leading-relaxed tracking-wide mb-4 md:mb-10">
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
                  className="gradient-btn w-[200px]"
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
