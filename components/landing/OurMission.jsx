"use client";

import { useRouter } from "next/navigation";



export default function OurMission() {
  const router = useRouter();

  return (
    <div className="section-block-top">
      <div className="relative mx-auto">
        {/* Stacked card effect */}
        <div className="absolute -top-10 left-0 w-full h-12 pointer-events-none">
                        <div className="absolute left-1/2 -translate-x-1/2 w-[95%] h-10 bg-surfaceAlt opacity-75 z-2 rounded-t-md translate-y-6" />
                        <div className="absolute left-1/2 -translate-x-1/2 w-[90%] h-10 bg-surfaceAlt opacity-50 rounded-t-md translate-y-3" />
                        <div className="absolute left-1/2 -translate-x-1/2 w-[85%] h-10 bg-surfaceAlt opacity-25 rounded-t-md" />
                    </div>

        {/* Main content card */}
        <div className="relative z-10 bg-surfaceAlt rounded-t-[6px] px-6 md:px-16 py-16 text-center">
          {/* Main heading */}
          <h1
            className="fl2 leading-[1.7] text-center break-words mb-6 md:w-[80%] w-[90%] mx-auto bg-[linear-gradient(92.9deg,#aa00f8_-5.94%,#2080f9_102.61%)] bg-clip-text text-transparent"
          >
            Delivering real-time, secure intelligence at the tactical{" "}
            <br className="hidden md:block" /> edge through{" "}
            <span
              className="font-inter-semibold text-secondary!"
            >
              hyperconverged
            </span>{" "}
            Edge AI, Storage & <br className="hidden md:block" /> Compute
            solutions
          </h1>

          {/* Divider */}
          <div className="w-fit mx-auto">
            <div className="w-full flex justify-center my-6 md:my-10">
              <div className="w-full border-t-[3px] border-dotted border-[#808080]/20 mx-6 md:mx-0" />
            </div>

            {/* Subheading */}
            <h2 className="fl3 mb-4 text-center text-secondary w-full">
              Engineered for mission-critical operations in disconnected, power
              and communication denied environments
            </h2>
          </div>

          {/* Feature badges */}
          <p className="fl4 text-[#232223] bg-[#F4F4F4] w-fit p-3 rounded-[4px] mx-auto">
            Low-SWaP | Petabyte-scale | Air Gapped Compute & Inferencing
          </p>

          {/* CTA Button */}
          <div className="mt-8">
            <button
              className="gradient-bg-btn w-[200px]"
              onClick={() => router.push("/contact#footer")}
            >
              Schedule a Demo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
