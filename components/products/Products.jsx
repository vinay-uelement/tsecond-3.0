"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

// Swiper Imports
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

// Icons
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { IoPause, IoPlay } from "react-icons/io5";

const allProducts = [
    // EDGE AI
    {
        name: "ai-drive",
        displayName: "AI Drive",
        title: "COMPACT. INTELLIGENT. FAST.",
        category: "Edge AI",
        description: "AI Drive's U.2 form factor brings AI and storage together for seamless edge operations",
        img: "/products/ai-drive-front.webp",
        logoImg: "/products/white_logo/AI_Drive_Logo.png",
        link: "/products/edge-ai?tab=ai-drive",
    },
    {
        name: "bryck-ai-cube",
        displayName: "BRYCK AI CUBE",
        title: "COMPACT. RUGGED. MISSION-READY.",
        category: "Edge AI",
        description: "Delivering unmatched AI compute and storage at the tactical edge",
        img: "/products/Bryck-Ai-Cube.webp",
        logoImg: "/products/white_logo/BRYCK AI CUBE_Logo.png",
        link: "/products/edge-ai?tab=bryck-ai-cube",
    },
    {
        name: "bryck-ai-mini",
        displayName: "BRYCK AI Mini",
        title: "RUGGED. PORTABLE. INTELLIGENT.",
        category: "Edge AI",
        description: "Real-time AI inferencing and massive local storage - engineered for edge environments",
        img: "/products/BRYCK-Mini1.webp",
        logoImg: "/products/white_logo/BRYCK AI Mini_Logo_Gradient.png",
        link: "/products/edge-ai?tab=bryck-ai-mini",
    },
    {
        name: "bryck-ai-mini-gpu",
        displayName: "BRYCK AI Mini GPU",
        title: "BRING AI TO YOUR DATA",
        category: "Edge AI",
        description: "High-performance GPU server optimized for real-time AI inferencing at the tactical edge",
        img: "/products/BRYCK-AI-Mini-GPU.webp",
        logoImg: "/products/white_logo/BRYCK AI Mini_Logo_Gradient.png",
        link: "/products/edge-ai?tab=bryck-ai-mini-gpu",
    },
    {
        name: "bryck-ai",
        displayName: "BRYCK AI",
        title: "AI. Storage. Anywhere.",
        category: "Edge AI",
        description: "High-speed, rugged storage solution built for AI pipelines and edge data capture",
        img: "/products/BRYCK_isolated.webp",
        logoImg: "/products/white_logo/BRYCK AI_Logo_Gradient.png",
        link: "/products/edge-ai?tab=bryck-ai",
    },

    // EDGE STORAGE
    {
        name: "bryck-block",
        displayName: "BRYCK Block",
        title: "EDGE-READY 128TB NVMe SSD",
        category: "Edge Storage",
        description: "In the demanding world of mission-critical operations, where data integrity define success",
        img: "/products/block-image.webp",
        logoImg: "/products/white_logo/BRYCK Block_Logo.png",
        link: "/products/edge-storage?tab=bryck-block",
    },
    {
        name: "bryck-cube",
        displayName: "BRYCK CUBE",
        title: "Rugged Edge Storage: 256 TB Unbreakable in the Heat of Battle",
        category: "Edge Storage",
        description: "High-density edge storage system engineered for secure, deployable data centers",
        img: "/products/white_logo/BRYCK CUBE_Logo.png",
        logoImg: "/products/white_logo/BRYCK CUBE_Logo.png",
        link: "/products/edge-storage?tab=bryck-cube",
    },
    {
        name: "bryck-mini",
        displayName: "BRYCK Mini",
        title: "Capture and Transport Massive Data Securely at the Edge",
        category: "Edge Storage",
        description: "BRYCK Mini: rugged, portable storage up to 512TB with low power use and seamless data transfer",
        img: "/products/BRYCK-Mini1.webp",
        logoImg: "/products/white_logo/BRYCK Mini_Logo.png",
        link: "/products/edge-storage?tab=bryck-mini",
    },
    {
        name: "bryck",
        displayName: "BRYCK",
        title: "PETABYTE-CLASS STORAGE, EDGE-READY",
        category: "Edge Storage",
        description: "Scalable petabyte-class edge storage for air-gapped and DDIL environments",
        img: "/products/BRYCK_isolated.webp",
        logoImg: "/products/white_logo/BRYCK_Logo.png",
        link: "/products/edge-storage?tab=bryck",
    },

    // DATA CENTER
    {
        name: "ai-rack",
        displayName: "AI Rack",
        title: "Enterprise to Edge AI Powerhouse",
        category: "Data Center",
        description: "Enterprise-grade AI rack servers designed for scalable, high-performance inferencing and model training",
        img: "/products/ai-rack.webp",
        logoImg: "/products/white_logo/AI_Rack_Logo.png",
        link: "/products/data-center?tab=ai-rack",
    },
    {
        name: "bronto-stor",
        displayName: "BRONTO STOR",
        title: "Scale Exabyte, Ignite AI: BRONTOSTOR – Unified Storage for the Edge Revolution",
        category: "Data Center",
        description: "Massive-capacity storage system engineered for enterprise data centers and petabyte-scale workloads",
        img: "/products/bronto-stor-v2.webp",
        logoImg: "/products/white_logo/BRONTO STOR_Logo.png",
        link: "/products/data-center?tab=bronto-stor",
    },
    {
        name: "t2-fx",
        displayName: "T2-FX",
        title: "T2-FX: Unified NVMe Storage for Mission-Critical Environments",
        category: "Data Center",
        description: "High-density compute node optimized for performance, energy efficiency and enterprise-grade reliability",
        img: "/products/T2-FX.webp",
        logoImg: "/products/white_logo/T2FX_Logo.png",
        link: "/products/data-center?tab=t2-fx",
    },
    {
        name: "t2-fxr",
        displayName: "T2-FXR",
        title: "RUGGEDIZED HIGH PERFORMANCE EDGE AI FLYAWAY KIT",
        category: "Data Center",
        description: "PETABYTE-SCALE STORAGE AND AI THAT MEETS TSA CABIN BAG SPECS",
        img: "/products/T2-FXR.webp",
        logoImg: "/products/white_logo/T2 FXR_Logo.png",
        link: "/products/data-center?tab=t2-fxr",
    },
    {
        name: "t2-hx",
        displayName: "T2-HX",
        title: "Cost-Optimized, Universally Compatible File & Object Storage",
        category: "Data Center",
        description: "Powerful hybrid compute node for data center AI and HPC workloads, supporting GPU acceleration and scalability",
        img: "/products/T2-HX.webp",
        logoImg: "/products/white_logo/T2HX_Logo.png",
        link: "/products/data-center?tab=t2-hx",
    },

    // DRIVE
    {
        name: "drive-bryck-ai-block",
        displayName: "BRYCK AI Block",
        title: "COMPACT. INTELLIGENT. FAST.",
        category: "Drive",
        description: "AI-accelerated U.2 drive built for high-speed data movement and edge inferencing in rugged environments",
        img: "/products/ai-drive-front.webp",
        logoImg: "/products/white_logo/AI_Drive_Logo.png",
        link: "/products/drive?tab=drive-bryck-ai-block",
    },
    {
        name: "bryck-block-drive",
        displayName: "BRYCK Block",
        title: "EDGE-READY 128TB NVMe SSD",
        category: "Drive",
        description: "Rugged U.2 portable storage drive designed for secure data transport in mission-critical operations",
        img: "/products/block-image.webp",
        logoImg: "/products/white_logo/BRYCK Block_Logo.png",
        link: "/products/drive?tab=bryck-block",
    },
];

const Products = () => {
    const categories = ["Edge AI", "Edge Storage", "Data Center", "Drive"];

    const productsByCategory = categories.reduce((acc, category) => {
        acc[category] = allProducts.filter((p) => p.category === category);
        return acc;
    }, {});

    const heroProducts = categories
        .map((cat) => productsByCategory[cat][0])
        .filter(Boolean);

    return (
        <div className="min-h-screen hero-gradient">
            {/* Hero Section */}
            
            <HeroSection products={heroProducts} />

            {/* Category Sections */}
            <div className=" section-block-top container-padding ">
                <div className="relative mx-auto">
                    <div className="absolute -top-10 left-0 w-full h-12 pointer-events-none">
                        <div className="absolute left-1/2 -translate-x-1/2 w-[95%] h-10 bg-[#262C37] z-2 rounded-t-md translate-y-6" />
                        <div className="absolute left-1/2 -translate-x-1/2 w-[90%] h-10 bg-[#50505033] rounded-t-md translate-y-3" />
                        <div className="absolute left-1/2 -translate-x-1/2 w-[85%] h-10 bg-[#4C4B4B2E] rounded-t-md" />
                    </div>

                    <section className=" relative z-10 rounded-t-md overflow-hidden">
                        {categories.map((category) => (
                            <CategorySection
                                key={category}
                                category={category}
                                products={productsByCategory[category]}
                            />
                        ))}
                    </section>
                </div>
            </div>
        </div>
    );
};

const HeroSection = ({ products = [] }) => {
    const router = useRouter();
    const [isPlaying, setIsPlaying] = useState(true);
    const [isMounted, setIsMounted] = useState(false);
    const swiperRef = useRef(null);
    const paginationRef = useRef(null);

    const toggleAutoplay = () => {
        if (swiperRef.current && swiperRef.current.autoplay) {
            if (isPlaying) {
                swiperRef.current.autoplay.stop();
            } else {
                swiperRef.current.autoplay.start();
            }
            setIsPlaying(!isPlaying);
        }
    };

    useEffect(() => {
        setIsMounted(true);
    }, []);

    const initPagination = (swiper) => {
        if (paginationRef.current) {
            swiper.params.pagination.el = paginationRef.current;
            swiper.pagination.destroy();
            swiper.pagination.init();
            swiper.pagination.render();
            swiper.pagination.update();
        }
    };

    return (
        <div className="w-full relative transition-colors container-padding ">
            <div className="px-6 pt-2">
                <Swiper
                    modules={[Pagination, Autoplay]}
                    spaceBetween={30}
                    slidesPerView={1}
                    autoplay={{
                        delay: 5000,
                        disableOnInteraction: false,
                    }}
                    onSwiper={(swiper) => {
                        swiperRef.current = swiper;
                        initPagination(swiper);
                    }}
                    onInit={(swiper) => {
                        if (isMounted) initPagination(swiper);
                    }}
                    pagination={{
                        el: paginationRef.current,
                        clickable: true,
                        bulletClass: "swiper-pagination-bullet hero-bullet",
                        bulletActiveClass:
                            "swiper-pagination-bullet-active hero-bullet-active",
                    }}
                    className="hero-swiper has-custom-pagination"
                >
                    {products.map((product, index) => (
                        <SwiperSlide key={index} className="">
                            <div
                                className="flex flex-col md:flex-row items-center gap-8 md:gap-12 p-10 mb-6 rounded-[6px] border-[0.5px] border-[#FFFFFF99]"
                                style={{
                                    background: "rgba(255, 255, 255, 0.1)",
                                    backdropFilter: "blur(12px)",
                                    WebkitBackdropFilter: "blur(12px)",
                                }}
                            >
                                {/* Right - Image (First on mobile) */}
                                <div className="flex-1 flex justify-end order-1 md:order-2 w-full ">
                                    <div
                                        className="relative w-full max-w-md h-[280px] md:h-[330px]  p-2 flex items-center justify-center"

                                    >
                                        <div className="relative w-full h-full">
                                            <Image
                                                src={product?.img}
                                                alt={product.displayName}
                                                fill
                                                loading="lazy"
                                                className="object-contain"
                                                sizes="(max-width: 768px) 90vw, 45vw"
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Left - Content (Second on mobile) */}
                                <div className="flex-1 text-center md:text-left pl-2 order-2 md:order-1">
                                    <div className="mb-4 flex flex-col md:flex-row items-center md:items-start gap-2 md:gap-0">
                                        <span className="fl1 !text-white">{product.category}</span>
                                        <div className="hidden md:block w-[1px] h-12 bg-gray-500 mx-4"></div>
                                        <div className="mb-4 md:mb-8 h-10 flex items-center">
                                            {product.logoImg ? (
                                                <div className="relative h-full w-32">
                                                    <Image
                                                        src={product.logoImg}
                                                        alt={product.displayName}
                                                        fill
                                                        className="object-contain object-center md:object-left"
                                                    />
                                                </div>
                                            ) : (
                                                <span className="px-3 py-1 bg-blue-100 !text-blue-600 rounded fl1">
                                                    {product.displayName}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                    <h2 className="fl2 mb-2 !text-white">{product.title}</h2>
                                    <p className="fl4 !text-white mb-8 md:mb-10 max-w-xl mx-auto md:mx-0">
                                        {product.description}
                                    </p>
                                    <div className="w-full flex">
                                        <div className="gradient-btn-wrapper-white min-w-[200px]">
                                            <button
                                                className="gradient-btn-white min-w-[200px]"
                                                onClick={() => router.push(product.link)}
                                            >
                                                Know more
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>

                {/* Play/Pause + Pagination Controls */}
                <div className="w-full flex justify-center items-center relative z-10">
                    <div className="flex justify-center items-center gap-0">
                        <button
                            onClick={toggleAutoplay}
                            className="play-pause-btn"
                            aria-label={isPlaying ? "Pause" : "Play"}
                        >
                            {isPlaying ? (
                                <IoPause className="md:w-4 w-3 h-3 md:h-4 text-[#fff]" />
                            ) : (
                                <IoPlay className="md:w-4 w-3 h-3 md:h-4 text-[#fff]" />
                            )}
                        </button>
                        <div className="h-6 items-center flex justify-center">
                            <div ref={paginationRef} className="custom-pagination"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const CategorySection = ({ category, products }) => {
    const prevRefDesktop = useRef(null);
    const nextRefDesktop = useRef(null);
    const prevRefMobile = useRef(null);
    const nextRefMobile = useRef(null);

    const [isBeginning, setIsBeginning] = useState(true);
    const [isEnd, setIsEnd] = useState(false);

    const isDrive = category === "Drive";
    const slidesPerView = isDrive ? 2.01 : 3.2;

    const needsDesktopNavigation = isDrive
        ? products.length > 2
        : products.length > 3;

    const needsMobileNavigation = products.length > 1;

    const updateNavigation = (swiper) => {
        swiper.params.navigation.prevEl = [
            prevRefDesktop.current,
            prevRefMobile.current,
        ];
        swiper.params.navigation.nextEl = [
            nextRefDesktop.current,
            nextRefMobile.current,
        ];
        swiper.navigation.init();
        swiper.navigation.update();
    };

    return (
        <div className="container-padding section-block-top bg-surfaceAlt">
            <div className="flex items-center justify-between text-center md:text-start mb-6">
                <h2 className="fl1 !w-full !text-white">{category}</h2>

                {/* Desktop Navigation Buttons */}
                {needsDesktopNavigation && (
                    <div className="hidden md:flex gap-2">
                        <button
                            ref={prevRefDesktop}
                            className={`w-10 h-10 flex items-center justify-center rounded-full bg-[#acacac11] text-white shadow-md hover:shadow-lg transition-all hover:scale-[1.01] ${isBeginning ? "opacity-0 pointer-events-none" : "opacity-100"
                                }`}
                        >
                            <FiChevronLeft className="w-[20px] h-[20px]" />
                        </button>
                        <button
                            ref={nextRefDesktop}
                            className={`w-10 h-10 flex items-center justify-center rounded-full bg-[#acacac11] text-white shadow-md hover:shadow-lg transition-all hover:scale-[1.01] ${isEnd ? "opacity-0 pointer-events-none" : "opacity-100"
                                }`}
                        >
                            <FiChevronRight className="w-[20px] h-[20px]" />
                        </button>
                    </div>
                )}
            </div>

            <div className="relative">
                {/* Mobile Navigation Buttons */}
                {needsMobileNavigation && (
                    <div className="md:hidden">
                        <button
                            ref={prevRefMobile}
                            className={`category-nav-btn-mobile category-nav-btn-left transition-opacity ${isBeginning ? "opacity-0 pointer-events-none" : "opacity-100"
                                }`}
                        >
                            <FiChevronLeft className="w-[20px] h-[20px]" />
                        </button>
                        <button
                            ref={nextRefMobile}
                            className={`category-nav-btn-mobile category-nav-btn-right transition-opacity ${isEnd ? "opacity-0 pointer-events-none" : "opacity-100"
                                }`}
                        >
                            <FiChevronRight className="w-[20px] h-[20px]" />
                        </button>
                    </div>
                )}

                <Swiper
                    modules={[Navigation, Pagination]}
                    spaceBetween={10}
                    slidesPerView="auto"
                    centeredSlides={false}
                    loop={false}
                    breakpoints={{
                        0: {
                            slidesPerView: 1,
                            spaceBetween: 10,
                            centeredSlides: true,
                        },
                        640: {
                            slidesPerView: isDrive ? 1.5 : 2,
                            centeredSlides: false,
                            spaceBetween: 15,
                        },
                        1024: {
                            slidesPerView: slidesPerView,
                            centeredSlides: false,
                            spaceBetween: 20,
                        },
                    }}
                    onBeforeInit={updateNavigation}
                    onInit={(swiper) => {
                        updateNavigation(swiper);
                        setIsBeginning(swiper.isBeginning);
                        setIsEnd(swiper.isEnd);
                    }}
                    onSlideChange={(swiper) => {
                        setIsBeginning(swiper.isBeginning);
                        setIsEnd(swiper.isEnd);
                    }}
                    navigation={{
                        prevEl: [prevRefDesktop.current, prevRefMobile.current],
                        nextEl: [nextRefDesktop.current, nextRefMobile.current],
                    }}
                    pagination={{
                        clickable: true,
                        bulletClass: "swiper-pagination-bullet hero-bullet",
                        bulletActiveClass:
                            "swiper-pagination-bullet-active hero-bullet-active",
                    }}
                    className="hero-swiper category-swiper-mobile"
                >
                    {products.map((product, index) => (
                        <SwiperSlide
                            key={index}
                            className="p-2 pr-0"
                            style={{
                                width: "min(400px, 90vw)",
                            }}
                        >
                            {isDrive ? (
                                <DriveCard product={product} />
                            ) : (
                                <StandardCard product={product} />
                            )}
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    );
};

// Standard Card (Edge AI, Edge Storage, Data Center)
const StandardCard = ({ product }) => {
    const router = useRouter();

    return (
        <div className="rounded-[6px] bg-[#EAEAEA0A] overflow-hidden border-[0.5px] border-[#ffffff47] h-[500px] flex flex-col transition-colors mb-6">
            <div className="p-4">
                <div className="h-48 bg-[#FBFBFBC4] flex items-center justify-center p-4 flex-shrink-0 rounded-[4px]">
                    <div
                        className={`relative w-full ${product.name === "bryck-ai-cube" || product.name === "bryck-cube"
                            ? "h-[60px]"
                            : "h-full"
                            }`}
                    >
                        <Image
                            src={product.img}
                            alt={product.displayName}
                            fill
                            className="object-contain"
                        />
                    </div>
                </div>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between transition-colors">
                <div className="mb-4 h-10 flex justify-center items-center flex-shrink-0">
                    {product.logoImg ? (
                        <div className="relative flex justify-center items-center h-full w-42">
                            <Image
                                src={product.logoImg}
                                alt={product.displayName}
                                fill
                                className="object-contain"
                            />
                        </div>
                    ) : (
                        <span className="fl4 !text-white">{product.displayName}</span>
                    )}
                </div>

                <p className="fl4 !text-white mb-6 3xl:mx-10 md:mx-6 mx-2 flex-1 line-clamp-4 text-center">
                    {product.description}
                </p>

                <div className="flex justify-center">
                    <button
                        className="card-btn border border-secondary! text-secondary!"
                        onClick={() => router.push(product.link)}
                    >
                        Know more
                    </button>
                </div>
            </div>
        </div>
    );
};

// Drive Card (Larger format)
const DriveCard = ({ product }) => {
    const router = useRouter();

    return (
        <div className="bg-[#1D2534] rounded-[10px] overflow-hidden h-[600px] flex flex-col transition-colors mb-6">
            <div className="p-4">
                <div className="h-72 bg-white flex items-center justify-center p-6 flex-shrink-0 rounded-[4px]">
                    <div className="relative w-full h-full">
                        <Image
                            src={product.img}
                            alt={product.displayName}
                            fill
                            className="object-contain"
                        />
                    </div>
                </div>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between transition-colors">
                <div className="mb-6 h-10 flex justify-center items-center flex-shrink-0">
                    {product.logoImg ? (
                        <div className="relative h-full w-32">
                            <Image
                                src={product.logoImg}
                                alt={product.displayName}
                                fill
                                className="object-contain object-left"
                            />
                        </div>
                    ) : (
                        <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded text-sm font-semibold">
                            {product.displayName}
                        </span>
                    )}
                </div>

                <p className="fl4 !text-white mb-6 flex-1 3xl:mx-10 md:mx-6 mx-2 line-clamp-3 text-center">
                    {product.description}
                </p>

                <div className="flex justify-center">
                    <button
                        className="card-btn border border-secondary! text-secondary!"
                        onClick={() => router.push(product.link)}
                    >
                        Know more
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Products;