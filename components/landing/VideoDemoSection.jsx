"use client";

import { useState } from "react";
import Image from "next/image";
import Select from "react-select";
import { FiChevronDown } from "react-icons/fi";
import { Minus, Plus } from "lucide-react";

// Use cases data configuration
const USE_CASES = [
  {
    id: 1,
    src: "/landing/videoDemo/usecase-1.webp",
    title: "Distributed Command and Control",
    text: "NGC2 Command Center - AI & Data Platform for Tactical Edges",
    bulletPoints: [
      "Deployable at any edge",
      "Capture large data",
      "Realtime AI inferencing",
      "Rugged & MIL STD 810 | MIL STD 416",
    ],
  },
  {
    id: 2,
    src: "/landing/videoDemo/usecase-2.webp",
    title: "UxS Guidance and Navigation",
    text: "Surveillance and Reconnaissance using UGVs.",
    bulletPoints: [
      "Real-time processing",
      "Data collection and real-time AI inferencing",
      "Surveillance and reconnaissance at remote sites",
    ],
  },
  {
    id: 3,
    src: "/landing/videoDemo/usecase-3.webp",
    title: "Critical Infrastructure Protection",
    text: "Tactical Edge AI Cybersecurity",
    bulletPoints: [
      "Elastic software running locally",
      "Cybersecurity management interfaces",
      "Security threat emulation & detection",
    ],
  },
  {
    id: 4,
    src: "/landing/videoDemo/usecase-4.webp",
    title: "Intelligent Logistics",
    text: "Offline Chatbot using Smart Manuals",
    bulletPoints: [
      "LLM-based generative AI",
      "AI repair & replace assistance",
      "Natural language interface",
    ],
  },
  {
    id: 5,
    src: "/landing/videoDemo/usecase-5.webp",
    title: "Intelligent Maritime Domain Awareness",
    text: "Sovereign Maritime Intelligence Infrastructure",
    bulletPoints: [
      "Sovereign hardware & software",
      "Air-gapped encrypted architecture",
      "Network-denied data ingestion",
    ],
  },
];

// React-select custom styles
const SELECT_STYLES = {
  control: (base) => ({
    ...base,
    backgroundColor: "rgba(255,255,255,0.08)",
    borderColor: "rgba(255,255,255,0.25)",
    minHeight: "44px",
  }),
  singleValue: (base) => ({ ...base, color: "#fff" }),
  menu: (base) => ({ ...base, backgroundColor: "#0F172A" }),
  option: (base, state) => ({
    ...base,
    backgroundColor: state.isFocused ? "rgba(255,255,255,0.08)" : "transparent",
    color: "#fff",
  }),
};

// Mobile Dropdown Component
const MobileUseCaseSelector = ({ activeIndex, imageIndex, onSelect }) => {
  const selectedValue =
    activeIndex !== null
      ? { value: activeIndex, label: USE_CASES[activeIndex].title }
      : { value: imageIndex, label: USE_CASES[imageIndex].title };

  const options = USE_CASES.map((useCase, index) => ({
    value: index,
    label: useCase.title,
  }));

  return (
    <div className="mb-6">
      <Select
        isSearchable={false}
        value={selectedValue}
        options={options}
        onChange={(option) => onSelect(option.value)}
        styles={SELECT_STYLES}
      />
    </div>
  );
};

// Mobile View Component
const MobileView = ({ activeImage, activeIndex, onSelect }) => (
  <div className="lg:hidden mx-auto">
    <MobileUseCaseSelector
      activeIndex={activeIndex}
      imageIndex={0}
      onSelect={onSelect}
    />

    {/* Use Case Image */}
    <div className="relative w-full h-[220px] sm:h-[300px] md:h-[400px] mb-6">
      <Image
        src={activeImage.src}
        alt={activeImage.title}
        fill
        className="object-contain"
        priority
      />
    </div>

    {/* Use Case Details */}
    {activeIndex !== null && (
      <div className="border border-white/20 p-5 bg-white/10">
        <h3 className="fl3 !text-white mb-4">{USE_CASES[activeIndex].text}</h3>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 list-disc pl-4">
          {USE_CASES[activeIndex].bulletPoints.map((point, i) => (
            <li key={i} className="fl4 !text-white">
              {point}
            </li>
          ))}
        </ul>
      </div>
    )}
  </div>
);

// Desktop Accordion Item Component
const AccordionItem = ({ useCase, index, isActive, onSelect }) => (
  <div className="border-b border-[#FBFDFF45] pb-4">
    {/* Accordion Header */}
    <button
      onClick={() => onSelect(index)}
      className="w-full flex justify-between items-center text-left"
    >
      <span className="fl2 !text-white mr-2">{useCase.title}</span>

      {isActive ? (
        <Minus className="text-white w-5 h-5 transition-all duration-300" />
      ) : (
        <Plus className="text-white w-5 h-5 transition-all duration-300" />
      )}
    </button>

    {/* Accordion Content */}
    <div
      className={`overflow-hidden transition-all duration-300 ${
        isActive ? "max-h-[500px] mt-4" : "max-h-0"
      }`}
    >
      <p className="!text-white mb-4 fl3">{useCase.text}</p>

      <ul className="list-disc pl-5 space-y-2">
        {useCase.bulletPoints.map((point, i) => (
          <li key={i} className="!text-white fl4">
            {point}
          </li>
        ))}
      </ul>
    </div>
  </div>
);

// Desktop View Component
const DesktopView = ({ activeImage, activeIndex, onSelect }) => (
  <div className="hidden lg:flex mx-auto gap-12 items-center">
    {/* Left: Accordion Navigation - Full height with scroll */}
    <div className="w-[40%] h-[620px] flex items-center justify-center">
      <div className="w-full h-full overflow-y-auto pr-4 custom-scrollbar flex items-center">
        <div className="space-y-4 w-full">
          {USE_CASES.map((useCase, index) => (
            <AccordionItem
              key={useCase.id}
              useCase={useCase}
              index={index}
              isActive={activeIndex === index}
              onSelect={onSelect}
            />
          ))}
        </div>
      </div>
    </div>

    {/* Right: Image Display */}
    <div className="w-[60%]">
      <div className="relative w-full h-[620px] rounded-[6px] overflow-hidden">
        <Image
          src={activeImage.src}
          alt={activeImage.title}
          fill
          className="object-cover"
          priority
        />
      </div>
    </div>
  </div>
);


// Main Component
export default function VideoDemoSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [imageIndex, setImageIndex] = useState(0);

  const activeImage = USE_CASES[imageIndex];

  const handleSelect = (index) => {
    setImageIndex(index);
    setActiveIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="w-full bg-[var(--default)] container-padding section-block-padding">
      <MobileView
        activeImage={activeImage}
        activeIndex={activeIndex}
        onSelect={handleSelect}
      />

      <DesktopView
        activeImage={activeImage}
        activeIndex={activeIndex}
        onSelect={handleSelect}
      />
    </section>
  );
}
