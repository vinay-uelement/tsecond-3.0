"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import PageLoader from "./PageLoder";
import PageLoader2 from "./PageLoader2";

const LANDING_ANIMATION_DURATION = 3000; // 3 seconds
const ROUTE_LOADER_MAX_DURATION = 2000; // 2 seconds

export default function LayoutPaddingController({ children }) {
  const pathname = usePathname();
  const isLanding = pathname === "/";

  const [landingDone, setLandingDone] = useState(false);
  const [showRouteLoader, setShowRouteLoader] = useState(false);

  // Landing page animation timer
  useEffect(() => {
    if (!isLanding) return;

    setLandingDone(false);
    const timer = setTimeout(() => {
      setLandingDone(true);
    }, LANDING_ANIMATION_DURATION);

    return () => clearTimeout(timer);
  }, [isLanding]);

  // Route change loader for non-landing pages
  useEffect(() => {
    if (isLanding) return;

    setShowRouteLoader(true);

    const timer = setTimeout(() => {
      setShowRouteLoader(false);
    }, ROUTE_LOADER_MAX_DURATION);

    return () => clearTimeout(timer);
  }, [pathname, isLanding]);

  // Landing page layout
  if (isLanding) {
    return (
      <>
        {!landingDone && <PageLoader isLanding={true} />}
        <main
          style={{
            paddingTop: landingDone ? "var(--navbar-height)" : "0px",
            opacity: landingDone ? 1 : 0,
            transition: "opacity 0.3s ease",
          }}
        >
          {children}
        </main>
      </>
    );
  }

  // Other pages layout
  return (
    <main style={{ paddingTop: "var(--navbar-height)", position: "relative" }}>
      {showRouteLoader && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-white pointer-events-none">
          <PageLoader2 />
        </div>
      )}
      {children}
    </main>
  );
}
