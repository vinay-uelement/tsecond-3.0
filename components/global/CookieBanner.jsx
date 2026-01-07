"use client";

import { useState, useEffect } from "react";

const COOKIE_CONSENT_KEY = "tsecond-cookie-consent";
const BANNER_DELAY = 3000; // 3 seconds

const GLASSMORPHISM_STYLES = {
  background: "rgba(255, 255, 255, 0.1)",
  backdropFilter: "blur(12px)",
  WebkitBackdropFilter: "blur(12px)",
  boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
};

export default function CookieBanner() {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      const consent = localStorage.getItem(COOKIE_CONSENT_KEY);
      if (!consent) {
        setShowBanner(true);
      }
    }, BANNER_DELAY);

    return () => clearTimeout(timer);
  }, []);

  const handleAccept = () => {
    localStorage.setItem(COOKIE_CONSENT_KEY, "accepted");
    setShowBanner(false);

    // TODO: Initialize analytics/tracking services here
  };

  const handleReject = () => {
    localStorage.setItem(COOKIE_CONSENT_KEY, "rejected");
    setShowBanner(false);

    // TODO: Disable analytics/tracking services here
  };

  if (!showBanner) return null;

  return (
    <div
      className="fixed bottom-4 w-fit left-4 md:left-12 3xl:left-16 right-4 rounded-[6px] text-white !bg-black/20 p-3 md:p-4 z-50"
      style={GLASSMORPHISM_STYLES}
    >
      <div className="mx-auto flex flex-col items-start gap-3 md:gap-4">
        {/* Cookie notice text */}
        <p className="flex-1 text-sm md:text-base leading-relaxed text-center md:text-left">
          We use cookies to improve your experience and analyze site traffic.
        </p>

        {/* Actions row */}
        <div className="w-full flex justify-between items-center gap-2">
          <a
            href="/legal"
            className="underline ml-1 hover:text-gray-300 text-[12px] md:text-[16px]"
          >
            Know More
          </a>

          <div className="flex space-x-2 items-center">
            <button
              onClick={handleReject}
              className="px-4 md:px-7 py-2 bg-[#EEE] rounded-[6px] text-[#232323] font-medium text-[12px] md:text-[16px]"
            >
              Reject All
            </button>

            <button
              onClick={handleAccept}
              className="gradient-bg-btn md:!text-[16px] !text-[12px]"
            >
              Accept All
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
