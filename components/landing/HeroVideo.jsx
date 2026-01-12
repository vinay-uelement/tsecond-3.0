import { useEffect, useRef } from "react";

const HeroVideo = ({ src, isMobile, loaded, setLoaded }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    // If video is already cached and ready
    if (videoEl.readyState >= 3) {
      setLoaded(true);
      return;
    }

    const handleLoaded = () => setLoaded(true);
    videoEl.addEventListener("loadeddata", handleLoaded);

    return () => videoEl.removeEventListener("loadeddata", handleLoaded);
  }, [src, setLoaded]);

  return (
    <>
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-black/50 rounded-[6px]" />
      <video
        ref={videoRef}
        key={src}
        className={`absolute inset-0 w-full h-full object-cover rounded-[6px] ${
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
    </>
  );
};

export default HeroVideo;
