import { useEffect, useRef } from "react";
import Image from "next/image";

const HeroMedia = ({ type, src, isMobile, loaded, setLoaded }) => {
  const mediaRef = useRef(null);

  useEffect(() => {
    if (type === "video") {
      const videoEl = mediaRef.current;
      if (!videoEl) return;

      // If video is already cached and ready
      if (videoEl.readyState >= 3) {
        setLoaded(true);
        return;
      }

      const handleLoaded = () => setLoaded(true);
      videoEl.addEventListener("loadeddata", handleLoaded);

      return () => videoEl.removeEventListener("loadeddata", handleLoaded);
    } else {
      // For images, set loaded to true immediately after mount
      // Next.js Image component handles loading optimization
      setLoaded(true);
    }
  }, [src, setLoaded, type]);

  // Helper to check if URL is external
  const isExternalUrl = (url) => {
    return url?.startsWith('http://') || url?.startsWith('https://');
  };

  return (
    <>
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {type === "video" ? (
        <video
          ref={mediaRef}
          key={src}
          className={`absolute inset-0 w-full h-full object-cover ${
            isMobile ? "block md:hidden" : "hidden md:block"
          }`}
          src={src}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          style={{ opacity: loaded ? 1 : 0, transition: "opacity 0.5s ease" }}
        />
      ) : (
        <Image
          key={src}
          src={src}
          alt="Hero background"
          fill
          priority
          className={`object-cover ${
            isMobile ? "block md:hidden" : "hidden md:block"
          }`}
          style={{ opacity: loaded ? 1 : 0, transition: "opacity 0.5s ease" }}
          onLoad={() => setLoaded(true)}
          // Disable optimization for external URLs to avoid errors
          unoptimized={isExternalUrl(src)}
        />
      )}
    </>
  );
};

export default HeroMedia;
