"use client";
import { useEffect, useState } from "react";

export default function PageLoader({ isLanding = false }) {
  const text = "AI . Data . Unbounded";
  const [visibleCount, setVisibleCount] = useState(0);
  const [startTyping, setStartTyping] = useState(false);
  const [showLoadingText, setShowLoadingText] = useState(false);

  useEffect(() => {
    if (!isLanding) return; // Skip entirely on non-landing

    const startTimeout = setTimeout(() => {
      setStartTyping(true);
    }, 100);

    return () => clearTimeout(startTimeout);
  }, [isLanding]);

  useEffect(() => {
    if (!startTyping) return;

    const interval = setInterval(() => {
      setVisibleCount((prev) => {
        if (prev === text.length) {
          clearInterval(interval);
          setTimeout(() => setShowLoadingText(true), 200);
          return prev;
        }
        return prev + 1;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [startTyping]);

  if (!isLanding) return null; // Render nothing on other pages

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-white text-black gap-4">
      <h1 className="font-sora-bold sm:text-[50px] 3xl:text-[100px] gradient-text text-[18px] flex gap-2">
        {text.split("").map((char, index) => (
          <span
            key={index}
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
