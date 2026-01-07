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
    src: "/public/BRYCK1.webp",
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
  spaceBetween: 30,
  breakpoints: {
    640: { slidesPerView: 1.35 },
    768: { slidesPerView: 1.35 },
    1024: { slidesPerView: 1.35 },
  },
};

// 3D Model Component
function Model({ url }) {
  const gltf = useGLTF(url);
  return <primitive object={gltf.scene} scale={2.5} />;
}

// Product Image Component
const ProductImage = ({ product, index, isLoaded }) => (
  <div className="relative w-full h-[260px] lg:w-[70%] lg:h-[70%] rounded-[8px] flex items-center justify-center">
    {/* Loading spinner */}
    {!isLoaded && (
      <div className="absolute inset-0 flex items-center justify-center bg-white/60 z-10 rounded-[8px]">
        <div className="w-10 h-10 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin" />
      </div>
    )}

    {/* Product image wrapper */}
    <div className="relative w-[75%] h-[75%] lg:w-full lg:h-full">
      <Image
        src={product.src}
        alt={product.name}
        fill
        className={`object-contain transition-opacity duration-300 ${
          isLoaded ? "opacity-100" : "opacity-0"
        }`}
        sizes="(max-width: 768px) 75vw, (max-width: 1200px) 35vw, 600px"
        priority={index === 0}
      />

      {/* AI badge */}
      {product.AI && (
        <div className="absolute -top-2 right-2 lg:right-10 -translate-x-1/2">
          <Image
            loading="lazy"
            src="/landing/Ailogo.webp"
            alt="AI Logo"
            width={40}
            height={40}
            className="w-6 lg:w-10 z-10"
          />
        </div>
      )}
    </div>
  </div>
);

// Product Content Component
const ProductContent = ({ product, router }) => (
  <>
    {/* Logo */}
    <div className="flex justify-center mb-8 lg:mx-auto">
      {product.img ? (
        <Image
          src={product.img}
          alt={product.name}
          width={220}
          height={40}
          className="h-12 w-auto object-contain"
        />
      ) : (
        <h2 className="fl3">{product.name}</h2>
      )}
    </div>

    {/* Title */}
    <h1 className="fl2 text-center lg:text-left mb-4">
      Pioneering Edge AI + Storage
    </h1>

    {/* Description */}
    <p className="fl4 text-center lg:text-left leading-relaxed mb-4 lg:mb-6">
      {product.content}
    </p>

    {/* Highlights */}
    <ul className="flex flex-col justify-center items-center lg:items-start space-y-3 lg:space-y-4 mb-4 lg:mb-12 lg:pl-16">
      {product.highlights?.map((highlight, idx) => (
        <li
          key={idx}
          className="pb-3 border-b-[3px] border-dotted border-[#808080]/20 fl3 text-center lg:text-left w-8/12 lg:w-full lg:flex lg:items-center lg:justify-between"
        >
          {highlight}
        </li>
      ))}
    </ul>

    {/* Action Buttons */}
    <div className="flex gap-4 mx-auto lg:mx-0">
      <button
        className="gradient-bg-btn min-w-[150px] lg:min-w-[190px]"
        onClick={() => router.push(product.activelink)}
      >
        Know More
      </button>
      <div className="gradient-btn-wrapper min-w-[150px] lg:min-w-[190px]">
        <a
          className="gradient-btn min-w-[150px] lg:min-w-[190px] flex gap-2 items-center justify-center"
          href={product.datasheet}
          download
        >
          <FiDownloadCloud className="text-white" />
          Datasheet
        </a>
      </div>
    </div>
  </>
);

// Mobile Product Card
const MobileProductCard = ({ product, index, isLoaded, router }) => (
  <div className="flex lg:hidden flex-col gap-6 bg-[#F6F6F6] rounded-[6px] min-h-[680px]">
    <div className="rounded-[8px] pb-4 pt-4 px-6 flex flex-col gap-5">
      <div className="flex justify-center">
        {product.img ? (
          <Image
            src={product.img}
            alt={product.name}
            width={180}
            height={50}
            className="h-12 w-auto object-contain"
            priority={index === 0}
          />
        ) : (
          <h2 className="fl3">{product.name}</h2>
        )}
      </div>

      <ProductImage product={product} index={index} isLoaded={isLoaded} />

      <h1 className="fl2 text-center mb-0">Pioneering Edge AI + Storage</h1>

      <p className="text-center fl4 leading-relaxed mb-4">{product.content}</p>

      <ul className="flex flex-col justify-center items-center space-y-3">
        {product.highlights?.map((highlight, idx) => (
          <li
            key={idx}
            className="pb-3 border-b-[3px] border-dotted border-[#808080]/20 fl3 text-center w-8/12"
          >
            {highlight}
          </li>
        ))}
      </ul>

      <div className="flex gap-4 mx-auto">
        <button
          className="gradient-bg-btn min-w-[150px]"
          onClick={() => router.push(product.activelink)}
        >
          Know More
        </button>
        <div className="gradient-btn-wrapper min-w-[150px]">
          <a
            className="gradient-btn min-w-[150px] flex gap-2 items-center justify-center"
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

// Desktop Product Card
const DesktopProductCard = ({ product, index, isLoaded, router }) => (
  <div className="hidden lg:flex pt-6 2xl:pb-6 bg-[#F6F6F6] rounded-[6px] min-h-[600px]">
    <div className="p-8 flex items-center gap-2 w-full min-h-[60vh]">
      {/* Left: Content */}
      <div className="w-[55%] h-full flex flex-col">
        <ProductContent product={product} router={router} />
      </div>

      {/* Right: Image */}
      <div className="w-[45%] h-full">
        <ProductImage product={product} index={index} isLoaded={isLoaded} />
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
                fov: typeof window !== "undefined" && window.innerWidth <= 768 ? 12 : 7,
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
export default function BryBlock() {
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
        {/* Gradient background effect */}
        <div className="gradient-circle-overlay">
          <div className="gradient-circle-inner-ring" />
          <div className="gradient-circle-core" />
        </div>

        {/* Product Carousel */}
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={SWIPER_CONFIG.spaceBetween}
          slidesPerView={1}
          breakpoints={SWIPER_CONFIG.breakpoints}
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
            bulletActiveClass: "swiper-pagination-bullet-active hero-bullet-active",
          }}
          className="hero-swiper has-custom-pagination"
        >
          {PRODUCTS.map((product, index) => (
            <SwiperSlide key={index}>
              <MobileProductCard
                product={product}
                index={index}
                isLoaded={loadedImages[index]}
                router={router}
              />
              <DesktopProductCard
                product={product}
                index={index}
                isLoaded={loadedImages[index]}
                router={router}
              />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Play/Pause + Pagination Controls */}
        <div className="w-full flex justify-center items-center">
          <div className="flex justify-center items-center gap-0">
            <button
              onClick={toggleAutoplay}
              className="play-pause-btn"
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? (
                <IoPause className="md:w-4 w-3 h-3 md:h-4 text-[#c0c0c0] dark:text-[#555]" />
              ) : (
                <IoPlay className="md:w-4 w-3 h-3 md:h-4 text-[#c0c0c0] dark:text-[#555]" />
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
