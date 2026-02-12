"use client";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const IndustriesIntro = ({
  title,
  subtitle,
  description,
  imageSrc,
  features,
}) => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
   <div>
      <div className="mx-auto">
        {/* Hero Section */}
        <div className="container-padding section-block-padding bg-secondary-gredient">
        <div className="flex flex-col lg:flex-row gap-8 mb-12 text-black">
          {/* Image - 50% width */}
          <div className="relative w-full lg:w-1/2 md:h-auto rounded-[12px]">
            <img
              src={imageSrc}
              alt="Solution illustration"
              className="object-cover rounded-[12px] h-auto w-full"
            />
          </div>

          {/* Content - 50% width */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center">
            <div className="title-content-gap">
              <h1 className="fl1 mb-4 text-center lg:text-left">{title}</h1>
              <h1 className="fl3 lg:w-[80%] w-full text-center lg:text-left">
                {subtitle}
              </h1>
            </div>
            <p className="fl4 leading-relaxed whitespace-pre-line text-center lg:text-left">
              {description}
            </p>
          </div>
        </div>
        </div>

        {/* Accordion Section */}
        <div className="container-padding section-block-padding pt-0! bg-white">
        <div className="space-y-0 text-black">
          {features &&
            features.length > 0 &&
            features.map((feature, index) => (
              <div
                key={index}
                className="border-b border-white dark:border-[#232223BD]"
              >
                <button
                  onClick={() => toggle(index)}
                  className="w-full flex justify-between items-center py-6 pb-3 text-left transition-colors duration-200"
                >
                  <h3 className="fl2-1">{feature.title}</h3>
                  <div className="flex-shrink-0 ml-4">
                    {openIndex === index ? (
                      <Minus className="md:w-7 md:h-7 h-5 w-5 ml-2" />
                    ) : (
                      <Plus className="md:w-7 md:h-7 h-5 w-5 ml-2" />
                    )}
                  </div>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${
                    openIndex === index
                      ? "max-h-50 opacity-100"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="fl4 pb-6 leading-relaxed ">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
        </div>
        </div>
      </div>
    </div>
  );
};

export default IndustriesIntro;