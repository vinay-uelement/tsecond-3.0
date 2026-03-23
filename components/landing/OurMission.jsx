"use client";

import { useRouter } from "next/navigation";



export default function OurMission() {
  const router = useRouter();

  return (
    <div className="section-block-top">
      <h1
            className="relative fl1 leading-[1.7] text-center break-words mb-20 mx-auto bg-[linear-gradient(92.9deg,#aa00f8_-5.94%,#2080f9_102.61%)] bg-clip-text text-transparent"
          >
            Delivering real-time, secure intelligence at the tactical{" "}
            <br className="hidden md:block" /> edge through{" "}
            <span
              className="font-inter-semibold text-black!"
            >
              hyperconverged
            </span>{" "}
            Edge AI, Storage & <br className="hidden md:block" /> Compute
            solutions
          </h1>
      <div className="relative mx-auto">
        {/* Stacked card effect */}
        <div className="absolute -top-10 left-0 w-full h-12 pointer-events-none">
                        <div className="absolute left-1/2 -translate-x-1/2 w-[95%] h-10 bg-[#cad2e3] opacity-75 z-2 rounded-t-2xl translate-y-6" />
                        <div className="absolute left-1/2 -translate-x-1/2 w-[90%] h-10 bg-[#cad2e3] opacity-50 rounded-t-2xl translate-y-3" />
                        <div className="absolute left-1/2 -translate-x-1/2 w-[85%] h-10 bg-[#cad2e3] opacity-25 rounded-t-2xl" />
                    </div>

        {/* Main content card */}
        <div className="relative z-10 bg-[#cad2e3] rounded-t-2xl px-6 md:px-16 py-16 text-center">
          {/* Main heading */}
          

          {/* Divider */}
          <div className="w-fit mx-auto">

            {/* Subheading */}
            <h2 className="fl3 mb-4 text-center w-full">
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
