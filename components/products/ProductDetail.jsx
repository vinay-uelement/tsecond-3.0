"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { Plus, Minus } from "lucide-react";
import { FaChevronDown } from "react-icons/fa";
import { FiDownloadCloud } from "react-icons/fi";
import Breadcrumb from "@/components/global/Breadcrumb";
import { productCategories } from "@/data/products";
import { processProductData } from "@/utils/textProcessor";
import "swiper/css";
import "swiper/css/pagination";

// Glassmorphism card styles
const GLASSMORPHISM_STYLES = {
  background: "rgba(255, 255, 255, 0.1)",
  backdropFilter: "blur(12px)",
  WebkitBackdropFilter: "blur(12px)",
  boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
};

// Swiper configuration
const SWIPER_CONFIG = {
  autoplayDelay: 3000,
  spaceBetween: 10,
  slideWidth: "min(400px, 90vw)",
};

// Product Dropdown Selector Component
const ProductDropdown = ({ products, activeKey, onSelect, logoImage }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const tabs = useMemo(
    () =>
      Object.entries(products).map(([key, value]) => ({
        label: key,
        title: value.category,
        to: value.to,
        value: key.toLowerCase().replace(/\s+/g, "-"),
      })),
    [products]
  );

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (tab) => {
    setIsOpen(false);
    onSelect(tab);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="cursor-pointer p-2 rounded-[4px] border-2 border-transparent bg-clip-padding hover:opacity-90 flex items-center gap-3 relative"
      >
        <img
          src={logoImage}
          alt={activeKey}
          className="lg:max-w-[200px] lg:h-[50px] max-w-[100px] w-auto h-[30px] object-contain"
        />
        <FaChevronDown
          className={`transition-transform text-white ${
            isOpen ? "rotate-180" : "rotate-0"
          }`}
        />
      </div>

      {isOpen && (
        <div className="absolute right-0 mt-3 w-56 bg-white rounded-[8px] border border-gray-200 z-50">
          {tabs.map((tab) => (
            <div
              key={tab.value}
              onClick={() => handleSelect(tab)}
              className="px-4 py-3 text-lg hover:bg-gray-100 rounded-[8px] cursor-pointer"
            >
              {tab.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// Product Hero Section Component
const ProductHero = ({ product, category, onTabSelect }) => {
  const categoryData = productCategories[category];

  return (
    <section
      className={`w-full text-center flex lg:flex-row ${
        product?.iscube ? "items-center" : "items-start"
      } container-padding flex-col gap-10 lg:gap-2 lg:p-10 p-4 rounded-[8px] border-[0.5px] border-white/60`}
      style={GLASSMORPHISM_STYLES}
    >
      {/* Left: Content */}
      <div className="text-left lg:w-[55%] w-full">
        <div className="flex w-fit items-center justify-between mx-auto lg:mx-0 border border-[#ffffff80]  title-content-gap rounded-[4px] p-1 pl-6 pr-3 min-h-[64px]">
          <h1 className="fl3 !text-white">{product?.category}</h1>

          <div className="w-[2px] ml-6 mr-3 h-6 lg:h-12 bg-white opacity-40 " />

          <ProductDropdown
            products={categoryData}
            activeKey={product?.category}
            onSelect={onTabSelect}
            logoImage={product?.logoimage}
          />
        </div>

        <div className="lg:mt-20">
          <h1 className="fl2 text-center lg:text-left !text-white">
            {product?.hero?.title}
          </h1>
          <p className="mt-5 !text-white text-center lg:text-left lg:w-[85%] fl3 w-full">
            {product?.hero?.desc}
          </p>
        </div>

        {product?.iscube && (
          <img
            loading="lazy"
            src={product?.isCubeimage}
            alt={product?.category}
            className="drop-shadow-md lg:h-20 h-12 my-3 w-auto lg:-ml-6 mx-auto lg:mx-0"
          />
        )}
      </div>

      {/* Right: Product Image */}
      <div className="flex items-center justify-center py-3 lg:justify-center relative lg:w-[45%] w-full">
        <img
          loading="lazy"
          src={product?.image}
          alt={product?.category}
          className={`
            drop-shadow-md
            ${
              product?.iscube
                ? "lg:h-16 h-8 w-auto"
                : product?.id === "t2fx"
                ? "lg:h-[200px] h-[100px] lg:w-[600px] w-[200px]"
                : product?.id === "airack"
                ? "lg:!h-[300px] 3xl:!h-[400px] !h-[250px]"
                : "lg:h-[300px] 3xl:h-[350px] h-[150px] sm:h-[225px]"
            }
          `}
        />

        {product?.isAi && (
          <div className="absolute -top-2 right-6 md:right-10 -translate-x-1/2">
            <Image
              loading="lazy"
              src="/landing/Ailogo.webp"
              alt="AI Logo"
              width={40}
              height={40}
              className="w-6 md:w-10 z-10"
            />
          </div>
        )}
      </div>
    </section>
  );
};

// Expandable Section Component
const ExpandableSection = ({ items, openIndex, onToggle }) => {
  if (!items || items.length === 0) return null;

  return (
    <section className="w-full flex flex-col gap-4 md:gap-6">
      {items.map((item, index) => (
        <div
          key={index}
          className="border-[#23222350] border-b"
        >
          <button
            onClick={() => onToggle(openIndex === index ? null : index)}
            className="fl2-1 text-[var(--black-white)] flex justify-between items-center w-full bg-white py-6 rounded-[10px]"
          >
            {item.title}
            {openIndex === index ? (
              <Minus className="md:w-7 md:h-7 h-5 w-5 text-gray-500  ml-2 text-gradient-primary" />
            ) : (
              <Plus className="md:w-7 md:h-7 h-5 w-5 text-gray-500  ml-2" />
            )}
          </button>

          <div
            className={`overflow-hidden rounded-[10px] transition-all duration-500 ease-in-out bg-white  ${
              openIndex === index ? "max-h-50" : "max-h-0"
            }`}
          >
            <div className="mt-1 fl4 w-[90%] mb-3 md:mb-6">{item.desc}</div>
          </div>
        </div>
      ))}
    </section>
  );
};

// Key Capabilities Component
const KeyCapabilities = ({ capabilities }) => {
  if (!capabilities || capabilities.length === 0) return null;

  return (
    <section className="w-full flex flex-col gap-6 section-block-top">
      <h6 className="fl1 text-[var(--black-white)] mb-2 md:mb-4">
        Key Capabilities
      </h6>
      {capabilities.map((data, index) => (
        <div key={index}>
          <h1 className="fl2-1 text-[var(--black-white)]">{data.title}</h1>
          <p className="text-[var(--black-white)] fl4">{data.desc}</p>
        </div>
      ))}
    </section>
  );
};

// Deployment Platforms Component
const DeploymentPlatforms = ({ platforms }) => {
  if (!platforms || platforms.length === 0) return null;

  return (
    <section className="w-full flex flex-col p-4 gap-6 bg-[#fafafa] container-padding section-block-padding">
      <h6 className="fl1">Deployment-Ready Platforms</h6>

      <Swiper
        modules={[Pagination, Autoplay]}
        spaceBetween={SWIPER_CONFIG.spaceBetween}
        slidesPerView="auto"
        autoplay={{
          delay: SWIPER_CONFIG.autoplayDelay,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
          bulletClass: "swiper-pagination-bullet hero-bullet",
          bulletActiveClass: "swiper-pagination-bullet-active hero-bullet-active",
        }}
        touchEventsTarget="container"
        simulateTouch={true}
        allowTouchMove={true}
        className="overflow-hidden hero-swiper"
      >
        {platforms.map((data, idx) => (
          <SwiperSlide
            key={idx}
            className="!h-auto p-4 pr-0 pb-6"
            style={{ width: SWIPER_CONFIG.slideWidth }}
          >
            <div className=" shadow-global p-6 rounded-[12px] flex flex-col items-center h-full">
              <h1 className="fl3 text-center flex items-center justify-center">
                {data.title}
              </h1>
              <p className="mt-1 fl4 text-center leading-relaxed">
                {data.desc}
              </p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

// Technical Specifications Component
const TechnicalSpecifications = ({ specifications }) => {
  if (!specifications) return null;

  return (
    <section className="w-full container-padding min-h-[450px] bg-[var(--default)] py-10 md:pb-16 3xl:pb-20">
      <h4 className="fl1 !text-white mb-4 md:mb-6 3xl:mb-8">
        Technical Specifications
      </h4>

      <div className="mt-8 w-full">
        {specifications.map((item, index) => (
          <div
            key={index}
            className="grid grid-cols-[45%_55%] py-4 !text-white border-b border-[#ffffff30]"
          >
            <div className="fl3 pr-4 border-r border-[#ffffff30]  !text-white flex items-center">
              {item.title}
            </div>
            <div className="!text-white fl4 md:pl-20 pl-6 flex items-center font-inter-light">
              {item.content}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

// Datasheet Download Component
const DatasheetDownload = ({ datasheetUrl }) => {
  if (!datasheetUrl) return null;

  return (
    <div className="bg-[var(--default)] section-block-bottom">
      <div className="border border-white py-2 px-6 w-fit rounded-[6px] text-white min-w-[170px] mx-auto md:min-w-0">
        <a
          className="flex items-center justify-center gap-2 w-fit min-w-[170px] md:min-w-0"
          href={datasheetUrl}
          download
        >
          <FiDownloadCloud />
          Datasheet
        </a>
      </div>
    </div>
  );
};

// Main Component
export default function ProductDetail({ category, tab }) {
  const router = useRouter();
  const [processedProduct, setProcessedProduct] = useState(null);
  const [openSectionTwo, setOpenSectionTwo] = useState(0);

  // Get category data
  const categoryData = productCategories[category];

  if (!categoryData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl">Category not found</p>
      </div>
    );
  }

  const products = categoryData;

  // Resolve active product
  const activeKey = tab && products[tab] ? tab : Object.keys(products)[0];
  const activeProduct = products[activeKey];

  // Process the product data on client-side
  useEffect(() => {
    if (activeProduct) {
      const processed = processProductData(activeProduct);
      setProcessedProduct(processed);
    }
  }, [activeProduct]);

  // Build breadcrumb object
  const breadObj = useMemo(() => {
    const categoryName = category
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");

    return {
      home: "/",
      products: "/products",
      [categoryName]: `/products/${category}`,
    };
  }, [category]);

  // Tab change handler
  const handleTabSelect = (tab) => {
    router.push(tab.to);
  };

  // Loading state
  if (!processedProduct) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl">Loading...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      {/* Breadcrumb & Hero Section */}
      <div className="flex flex-col w-full relative p-2 md:p-4 3xl:p-6 bg-[linear-gradient(175deg,#033068_0%,#7a4a9a_45%,#c09fd8_60%,#ffffff_75%)]">
        <div className="absolute md:top-8 3xl:top-10 left-1/2 -translate-x-1/2 z-20">
          <Breadcrumb breadObj={breadObj} />
        </div>

        <ProductHero
          product={processedProduct}
          category={category}
          onTabSelect={handleTabSelect}
        />

        {/* Description Section */}
        <div className="w-full flex flex-col items-center container-padding section-block-top">
          <p className="fl2 title-content-gap text-center md:w-[75%] w-full">
            {processedProduct?.hero?.desc2}
          </p>
          <p className="text-[var(--black-white)] fl4 md:w-[75%] w-full bg-[#F4F4F4] text-center p-8 rounded-[8px]">
            {processedProduct?.hero?.desc3}
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container-padding pb-10 md:pb-16 3xl:pb-20 bg-white">
        <ExpandableSection
          items={processedProduct?.sectionTwo}
          openIndex={openSectionTwo}
          onToggle={setOpenSectionTwo}
        />

        <KeyCapabilities capabilities={processedProduct?.keycapabilities} />
      </div>

      {/* Deployment Platforms */}
      <DeploymentPlatforms
        platforms={processedProduct?.deploymentReadyPlatforms}
      />

      {/* Technical Specifications & Datasheet */}
      <div className="container-padding bg-[linear-gradient(180deg,#ffffff_0%,#0f1727_40%)]">
        <TechnicalSpecifications
          specifications={processedProduct?.accordionData}
        />
        <DatasheetDownload datasheet={processedProduct?.datasheet} />
      </div>
    </div>
  );
}
