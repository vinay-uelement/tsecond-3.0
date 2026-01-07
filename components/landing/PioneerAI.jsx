"use client";

const STEPS = [
  {
    title: "Capture",
    description: "Large volumes of data in any format from any source",
    icon: "/landing/pioneer/tsecond-circle-īcon-0.png",
  },
  {
    title: "Inference",
    description:
      "At the edge, leverage AI for the fastest data-driven decision-making",
    icon: "/landing/pioneer/tsecond-circle-icon-1.png",
  },
  {
    title: "Process",
    description:
      "At blazing speed, bypassing internet connectivity and its challenges",
    icon: "/landing/pioneer/tsecond-circle-icon-2.png",
  },
  {
    title: "Move",
    description: "Move data simply, safely and securely via physical transit",
    icon: "/landing/pioneer/tsecond-circle-icon-3.png",
  },
  {
    title: "Upload",
    description: "To the infrastructure of your choice, cloud or on-premise",
    icon: "/landing/pioneer/tsecond-circle-icon-4.png",
  },
];

const GRADIENT_TEXT_STYLE = {
  background: "linear-gradient(90deg, #7214FF, #14B7FF)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
};

const StepItem = ({ step, index, isLastStep = false }) => (
  <div className="flex flex-col flex-1 relative z-10 items-center justify-center md:px-2 w-full md:w-auto text-[var(--black-white)]">
    {/* Background number */}
    <div className="absolute top-0 left-1/2 -translate-x-1/2 z-5 text-[6rem] sm:text-[7rem] font-bold text-[#eeeeee] dark:text-[#1e1e1e]/40 pointer-events-none -mt-[5rem] -ml-[2.5rem]">
      {index + 1}
    </div>

    {/* Icon */}
    <div className="rounded-full relative z-10 w-30 h-30 flex items-center justify-center mb-3">
      <img
        loading="lazy"
        src={step.icon}
        alt={step.title}
        className="w-25 h-25 object-contain"
      />
    </div>

    {/* Title and Description */}
    <h3 className="fl3 mb-1">{step.title}</h3>
    <p className="fl4 text-center max-w-[170px] md:h-[120px]">
      {step.description}
    </p>

    {/* Connecting dotted line */}
    {!isLastStep && (
      <div
        className="w-[21vw] absolute top-15 left-1/2 -z-10"
        style={{
          height: "0px",
          borderTop: "3px dotted #80808020",
          zIndex: 0,
        }}
      />
    )}
  </div>
);

const MobileStepItem = ({ step, index, customPositioning = {} }) => (
  <div className="flex flex-col items-center flex-1 max-w-[140px] relative">
    {/* Background number */}
    <div
      className="absolute top-0 left-1/2 -translate-x-1/2 z-5 text-[6rem] sm:text-[7rem] font-bold text-[#eeeeee] dark:text-[#1e1e1e]/40 pointer-events-none"
      style={customPositioning}
    >
      {index + 1}
    </div>

    {/* Icon */}
    <div
      className={`rounded-full w-20 h-20 flex items-center justify-center mb-2 relative z-10 ${
        index === 0 ? "-mt-[18px]" : ""
      }`}
    >
      <img
        loading="lazy"
        src={step.icon}
        alt={step.title}
        className="w-full h-full object-contain"
      />
    </div>

    {/* Title and Description */}
    <h3 className="fl3 dark:text-white text-[16px] mb-1 text-center">
      {step.title}
    </h3>
    <p className="text-[13px] fl4 dark:text-white text-center">
      {step.description}
    </p>
  </div>
);

export default function PioneerAI() {
  return (
    <div
      className="w-full flex flex-col items-center justify-center px-4 bg-white"
      id="pioneer"
    >
      {/* Section Title */}
      <div className="title-content-gap">
        <h2 className="text-center fl2">Enabling AI-driven</h2>
        <h2 className="text-center fl2 pb-2" style={GRADIENT_TEXT_STYLE}>
          Decision-making at the Edge
        </h2>
      </div>

      {/* Desktop View - Horizontal Steps */}
      <div className="hidden md:flex flex-row items-center justify-center gap-x-0 md:gap-y-8 w-full md:mt-10">
        {STEPS.map((step, idx) => (
          <StepItem
            key={step.title}
            step={step}
            index={idx}
            isLastStep={idx === STEPS.length - 1}
          />
        ))}
      </div>

      {/* Mobile View - Grid Layout */}
      <div className="flex md:hidden flex-col items-center w-full gap-8 mt-8">
        {/* Row 1: Capture + Inference */}
        <div className="flex items-center justify-between gap-2 mb-6 w-full px-4 relative">
          <MobileStepItem
            step={STEPS[0]}
            index={0}
            customPositioning={{ marginTop: "-4rem", marginLeft: "-2.5rem" }}
          />
          <MobileStepItem
            step={STEPS[1]}
            index={1}
            customPositioning={{ marginTop: "-2.5rem", marginLeft: "-3rem" }}
          />
        </div>

        {/* Row 2: Process + Move */}
        <div className="flex justify-between gap-2 w-full px-4 mb-6 relative">
          <MobileStepItem
            step={STEPS[2]}
            index={2}
            customPositioning={{ marginTop: "-3rem", marginLeft: "-2.5rem" }}
          />
          <MobileStepItem
            step={STEPS[3]}
            index={3}
            customPositioning={{ marginTop: "-2.5rem", marginRight: "-0.5rem" }}
          />
        </div>

        {/* Row 3: Upload (centered) */}
        <div className="flex justify-center w-full">
          <MobileStepItem
            step={STEPS[4]}
            index={4}
            customPositioning={{ marginTop: "-3rem", marginLeft: "-2.5rem" }}
          />
        </div>
      </div>
    </div>
  );
}
