"use client";

import { useEffect, useRef, useState, Suspense } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { Canvas } from "@react-three/fiber";
import { Html, OrbitControls, useGLTF } from "@react-three/drei";
import { FiDownloadCloud } from "react-icons/fi";
import { IoPause, IoPlay } from "react-icons/io5";
import { X } from "lucide-react";
import "swiper/css";
import "swiper/css/pagination";
import Loading from "../global/Loading";

// Product data configuration
const PRODUCTS = [
  {
    src: "/products/BRYCK1.webp",
    modelSrc: "landing/BRYCK_Model-1.glb",
    datasheet: "pdf/Tsecond_BRYCK_datasheet.pdf",
    img: "/products/logo/BRYCK-Logo.webp",
    name: "BRYCK",
    activelink: "/products/edge-storage?tab=bryck",
    content:
      "Revolutionary AI and Storage Performance, Scalability, Efficiency & Security for Every Edge",
    highlights: ["Up to 1664 TOPS", "Up to 512TB Storage", "Up to 20 GB/s"],
  },
  {
    src: "/products/BRYCK1.webp",
    modelSrc: "landing/BRYCK_Model-1.glb",
    datasheet: "pdf/Tsecond_BRYCK-AI_datasheet.pdf",
    img: "/products/logo/BRYCKAI_Logo.webp",
    name: "BRYCK AI",
    activelink: "/products/edge-ai?tab=bryck-ai",
    AI: true,
    content:
      "Revolutionary AI and Storage Performance, Scalability, Efficiency & Security for Every Edge",
    highlights: ["Up to 1664 TOPS", "Up to 512TB Storage", "Up to 20 GB/s"],
  },
  {
    src: "/products/block-image.webp",
    modelSrc: "landing/bryck_block-v1.0.glb",
    datasheet: "pdf/Tsecond_BRYCK-block2_datasheet.pdf",
    img: "/products/logo/BRYCKBlock_Logo.webp",
    activelink: "/products/edge-storage?tab=bryck-block",
    name: "BRYCK Block (U.2)",
    content: "World's First 128 TB Fault Tolerance U.2 SSD",
    highlights: ["Up to 128TB", "3.5GB/s", "3PB in 2U"],
  },
  {
    src: "/products/ai-drive-front.webp",
    modelSrc: "landing/Block-AI-Drive.glb",
    datasheet: "pdf/Tsecond_AI_Drive_datasheet.pdf",
    img: "/products/logo/ai-drive-logo.webp",
    name: "AI Drive (U.2)",
    activelink: "/products/edge-ai?tab=ai-drive",
    AI: true,
    content: "World's First AI + Storage U.2 SSD",
    highlights: ["Up to 64TB", "Up to 160 TOPS", "Operates at just 25W"],
  },
  {
    src: "/products/BRYCK-Mini1.webp",
    modelSrc: "landing/Bryck-Block.glb",
    datasheet: "pdf/Tsecond_BRYCK-Mini2_datasheet.pdf",
    img: "/products/logo/BRYCKMini_Logo.webp",
    name: "BRYCK Mini",
    activelink: "/products/edge-storage?tab=bryck-mini",
    content:
      "Hyperconverged Compute, Storage performance, Scalability, Efficiency & Security for Every Edge",
    highlights: ["Up to 512TB", "5GB/s", "AES 256-bit data encryption"],
  },
  {
    src: "/products/BRYCK-Mini1.webp",
    modelSrc: "landing/Bryck-Block.glb",
    datasheet: "pdf/Tsecond_BRYCK-AI-Mini_datasheet.pdf",
    img: "/products/logo/BRYCKAIMini_Logo.webp",
    name: "BRYCK AI Mini",
    activelink: "/products/edge-ai?tab=bryck-ai-mini",
    AI: true,
    content:
      "High-performance AI inferencing and high-speed data storage in one unit for disadvantage edge, mobile, field deployments",
    highlights: ["Up to 256TB", "Up to 832 TOPS", "260W"],
  },
  {
    src: "/products/Bryck-Ai-Cube.webp",
    modelSrc: "landing/Block-APU.glb",
    datasheet: "pdf/Tsecond_BRYCK-AI-CUBE_datasheet.pdf",
    img: "/products/logo/Bryck-Ai-Cube.webp",
    name: "BRYCK AI Cube",
    activelink: "/products/edge-storage?tab=bryck-cube",
    AI: true,
    content:
      "SOSA-aligned, CMOSS-compliant Edge Al platform delivering scalable, secure compute and storage for rugged airborne and ground mobile inferencing",
    highlights: ["Up to 256TB", "Up to 416 TOPS", "15 lbs"],
  },
];

const SWIPER_CONFIG = {
  speed: 1400,
  autoplayDelay: 5000,
};

// 3D Model Component
function Model({ url }) {
  const gltf = useGLTF(url);
  return <primitive object={gltf.scene} scale={2.5} />;
}

// 360 View Icon Component
const View360Icon = ({ onClick }) => (
  <button
    onClick={onClick}
    className="absolute bottom-4 right-4 bg-white/90 hover:bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110 z-10"
    aria-label="View in 360°"
  >
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="text-gray-700"
    >
      <path
        d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"
        fill="currentColor"
      />
      <path
        d="M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z"
        fill="currentColor"
      />
      <circle cx="12" cy="12" r="2" fill="currentColor" />
    </svg>
  </button>
);

// Product Card Component
const ProductCard = ({ product, index, isLoaded, router, onView360 }) => (
  <div className="relative flex flex-col items-center rounded-[8px] overflow-hidden h-full">
    {/* Top section - 60% with #F6F6F6 background */}
    <div className="bg-[#F6F6F6] pt-6 px-6 pb-4 flex flex-col items-center w-full">
      {/* Logo - Fixed height */}
      <div className="flex justify-center items-center mb-4 h-[48px]">
        {product.img ? (
          <Image
            src={product.img}
            alt={product.name}
            width={220}
            height={40}
            className="h-10 w-auto object-contain"
            priority={index === 0}
          />
        ) : (
          <h2 className="fl3">{product.name}</h2>
        )}
      </div>

      {/* Title - Fixed height */}
      <div className="h-[32px] flex items-center justify-center mb-3">
        <h1 className="fl2 text-center">Pioneering Edge AI + Storage</h1>
      </div>

      {/* Description - Fixed height with line clamping */}
      <div className="h-[66px] flex items-center justify-center mb-4 max-w-xl px-2">
        <p className="fl4 text-center leading-relaxed line-clamp-3">
          {product.content}
        </p>
      </div>

      {/* Product Image - Fixed height */}
      <div className="relative w-full h-[280px] flex items-center justify-center">
        {/* Loading spinner */}
        {!isLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/60 z-10 rounded-[8px]">
            <div className="w-10 h-10 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin" />
          </div>
        )}

        {/* Product image */}
        <div className="relative w-full h-full">
          <Image
            src={product.src}
            alt={product.name}
            fill
            className={`object-contain transition-opacity duration-300 ${
              isLoaded ? "opacity-100" : "opacity-0"
            }`}
            sizes="(max-width: 768px) 90vw, 600px"
            priority={index === 0}
          />

          {/* AI badge */}
          {product.AI && (
            <div className="absolute top-0 right-4 lg:right-8">
              <Image
                loading="lazy"
                src="/landing/Ailogo.webp"
                alt="AI Logo"
                width={40}
                height={40}
                className="w-8 lg:w-10"
              />
            </div>
          )}

          {/* 360 View Button */}
          <View360Icon onClick={() => onView360(product.modelSrc)} />
        </div>
      </div>
    </div>

    {/* Bottom section - 40% with #E9E9E9 background */}
    <div className="bg-[#E9E9E9] py-6 px-6 flex flex-col items-center flex-1 w-full">
      {/* Highlights - Horizontal Row with dotted borders - Fixed height */}
      <div className="flex flex-wrap justify-center gap-3 mb-6 w-full h-[80px] items-center">
        {product.highlights?.map((highlight, idx) => (
          <div
            key={idx}
            className="px-4 py-3 fl3 text-center min-w-[140px] lg:min-w-[150px]"
            style={{
              background: `
      repeating-linear-gradient(
        90deg,
        rgba(0,0,0,0.3) 0 6px,
        transparent 6px 14px
      ) top / 100% 1px no-repeat,

      repeating-linear-gradient(
        90deg,
        rgba(0,0,0,0.3) 0 6px,
        transparent 6px 14px
      ) bottom / 100% 1px no-repeat,

      repeating-linear-gradient(
        0deg,
        rgba(0,0,0,0.3) 0 6px,
        transparent 6px 14px
      ) left / 1px 100% no-repeat,

      repeating-linear-gradient(
        0deg,
        rgba(0,0,0,0.3) 0 6px,
        transparent 6px 14px
      ) right / 1px 100% no-repeat
      `,
            }}
          >
            {highlight}
          </div>
        ))}
      </div>

      {/* Action Buttons - Fixed height */}
      <div className="flex flex-wrap gap-4 justify-center h-[48px] items-center">
        <button
          className="gradient-bg-btn w-[160px] lg:w-[170px]"
          onClick={() => router.push(product.activelink)}
        >
          Learn More
        </button>
        <div className="gradient-btn-wrapper">
          <a
            className="gradient-btn w-[160px] lg:w-[170px] flex gap-2 items-center justify-center"
            href={product.datasheet}
            download
          >
            <FiDownloadCloud className="text-white" />
            Datasheet
          </a>
        </div>
      </div>
    </div>
  </div>
);

// 3D Model Popup Modal
const ModelPopup = ({ isOpen, modelUrl, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4">
      <div className="bg-[#EEE]/50 backdrop-blur-md md:mt-10 w-full max-w-4xl h-full max-h-[75vh] p-4 rounded-[8px]">
        <div className="relative bg-[#EEE] flex flex-col w-full h-full overflow-hidden rounded-[8px]">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110"
          >
            <X size={20} className="text-gray-600 sm:w-6 sm:h-6" />
          </button>

          {/* 3D Canvas */}
          <div className="flex-1">
            <Canvas
              key={modelUrl}
              className="w-full h-full"
              camera={{
                position: [3, 3, 3],
                fov:
                  typeof window !== "undefined" && window.innerWidth <= 768
                    ? 12
                    : 7,
              }}
            >
              <ambientLight intensity={1.5} />
              <directionalLight position={[5, 5, 5]} intensity={2} />
              <directionalLight position={[-5, -5, -5]} intensity={1.2} />
              <directionalLight position={[0, 5, -5]} intensity={1.5} />

              <Suspense
                fallback={
                  <Html center>
                    <div className="!w-[100vw] !h-[100vh]">
                      <Loading />
                    </div>
                  </Html>
                }
              >
                {modelUrl && <Model url={modelUrl} />}
              </Suspense>

              <OrbitControls
                enablePan={true}
                enableRotate={true}
                autoRotate={false}
                maxDistance={10}
                minDistance={1}
              />
            </Canvas>
          </div>
        </div>
      </div>
    </div>
  );
};

// Main Component
export default function BryBlock2() {
  const router = useRouter();
  const swiperRef = useRef(null);
  const paginationRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMounted, setIsMounted] = useState(false);
  const [loadedImages, setLoadedImages] = useState({});
  const [showPopup, setShowPopup] = useState(false);
  const [popupModelUrl, setPopupModelUrl] = useState("");

  // Preload all product images
  useEffect(() => {
    PRODUCTS.forEach((product, index) => {
      const img = new window.Image();
      img.onload = () => {
        setLoadedImages((prev) => ({ ...prev, [index]: true }));
      };
      img.src = product.src;
    });
  }, []);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Toggle autoplay
  const toggleAutoplay = () => {
    if (swiperRef.current?.autoplay) {
      if (isPlaying) {
        swiperRef.current.autoplay.stop();
      } else {
        swiperRef.current.autoplay.start();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleViewIn360 = (modelUrl) => {
    setPopupModelUrl(modelUrl);
    setShowPopup(true);
  };

  const closePopup = () => {
    setShowPopup(false);
    setPopupModelUrl("");
  };

  return (
    <div
      className="bg-[#ffffff] text-[var(--foreground)] section-block-padding container-padding overflow-hidden"
      id="product"
    >
      <div className="relative" style={{ overflow: "visible" }}>
        {/* Product Carousel */}
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={20}
          slidesPerView="auto"
          centeredSlides={false}
          loop={true}
          speed={SWIPER_CONFIG.speed}
          autoplay={{
            delay: SWIPER_CONFIG.autoplayDelay,
            disableOnInteraction: false,
          }}
          onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
            if (paginationRef.current) {
              swiper.params.pagination.el = paginationRef.current;
              swiper.pagination.destroy();
              swiper.pagination.init();
              swiper.pagination.render();
              swiper.pagination.update();
            }
          }}
          onInit={(swiper) => {
            if (paginationRef.current && isMounted) {
              swiper.params.pagination.el = paginationRef.current;
              swiper.pagination.destroy();
              swiper.pagination.init();
              swiper.pagination.render();
              swiper.pagination.update();
            }
          }}
          navigation={false}
          pagination={{
            el: paginationRef.current,
            clickable: true,
            bulletClass: "swiper-pagination-bullet hero-bullet",
            bulletActiveClass:
              "swiper-pagination-bullet-active hero-bullet-active",
          }}
          className="hero-swiper has-custom-pagination"
        >
          {PRODUCTS.map((product, index) => (
            <SwiperSlide
              key={index}
              style={{
                width: "min(760px, 90vw)",
                height: "auto",
              }}
            >
              <ProductCard
                product={product}
                index={index}
                isLoaded={loadedImages[index]}
                router={router}
                onView360={handleViewIn360}
              />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Play/Pause + Pagination Controls */}
        <div className="w-full flex justify-center items-center mt-6">
          <div className="flex justify-center items-center gap-0">
            <button
              onClick={toggleAutoplay}
              className="play-pause-btn"
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? (
                <IoPause className="md:w-4 w-3 h-3 md:h-4 text-[#c0c0c0]" />
              ) : (
                <IoPlay className="md:w-4 w-3 h-3 md:h-4 text-[#c0c0c0]" />
              )}
            </button>
            <div className="h-6 items-center flex justify-center">
              <div ref={paginationRef} className="custom-pagination" />
            </div>
          </div>
        </div>
      </div>

      {/* 3D Model Popup */}
      <ModelPopup
        isOpen={showPopup}
        modelUrl={popupModelUrl}
        onClose={closePopup}
      />
    </div>
  );
}
