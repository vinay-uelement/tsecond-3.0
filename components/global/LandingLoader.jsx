"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

// Configuration
const LOADER_CONFIG = {
  text: "Edge. AI. Compute",
  startDelay: 100, // Delay before typing starts
  hideDelay: 3000, // Total display time
  typingSpeed: 100, // Speed per character (ms)
};

export default function LandingLoader() {
  const pathname = usePathname();
  const isLanding = pathname === "/";

  const [show, setShow] = useState(false);
  const [visibleCount, setVisibleCount] = useState(0);
  const [startTyping, setStartTyping] = useState(false);

  // Handle loader visibility on landing page
  useEffect(() => {
    if (!isLanding) {
      setShow(false);
      return;
    }

    // Reset state
    setShow(true);
    setStartTyping(false);
    setVisibleCount(0);

    // Start typing animation after delay
    const startTimeout = setTimeout(() => {
      setStartTyping(true);
    }, LOADER_CONFIG.startDelay);

    // Hide loader after total duration
    const hideTimeout = setTimeout(() => {
      setShow(false);
    }, LOADER_CONFIG.hideDelay);

    return () => {
      clearTimeout(startTimeout);
      clearTimeout(hideTimeout);
    };
  }, [isLanding]);

  // Typing animation effect
  useEffect(() => {
    if (!startTyping) return;

    const interval = setInterval(() => {
      setVisibleCount((prev) => {
        if (prev >= LOADER_CONFIG.text.length) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, LOADER_CONFIG.typingSpeed);

    return () => clearInterval(interval);
  }, [startTyping]);

  // Don't render if not showing
  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[var(--background)] gap-4">
      <h1 className="font-mont-bold font-bold text-[18px] sm:text-[50px] 3xl:text-[100px] gradient-text flex gap-2">
        {LOADER_CONFIG.text.split("").map((char, index) => (
          <span
            key={`${char}-${index}`}
            className={`transition-opacity duration-300 ${
              index < visibleCount ? "opacity-100" : "opacity-0"
            }`}
          >
            {char}
          </span>
        ))}
      </h1>
    </div>
  );
}
