"use client";
import BryBlock from "@/components/landing/BryBlock";
import DashboardDemo from "@/components/landing/DashboardDemo";
import Hero from "@/components/landing/Hero2";
import OurMission from "@/components/landing/OurMission";
import PioneerAI from "@/components/landing/PioneerAI";
import Testimonials from "@/components/landing/Testimonials";
import TrustedBy from "@/components/landing/TrustedBy";
import VideoDemoSection from "@/components/landing/VideoDemoSection";
import Image from "next/image";
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;

    const id = hash.replace("#", "");

    const waitForLanding = setInterval(() => {
      const main = document.querySelector("main");

      if (main && getComputedStyle(main).opacity === "1") {
        const el = document.getElementById(id);

        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          clearInterval(waitForLanding);
        }
      }
    }, 200);

    setTimeout(() => clearInterval(waitForLanding), 6000);
  }, []);

  return (
    <main className="">
      <div className="relative overflow-hidden hero-gradient ">
        <div className="relative">
          {/* <div className="bg-gradient-to-r from-[#53535300] via-[#1D377B99] to-[#113369] inset-0 absolute"></div> */}
          <Hero />
        </div>
        <div className="container-padding">
          <OurMission />
          <PioneerAI />
        </div>
      </div>
      <BryBlock />
      <VideoDemoSection />
      <DashboardDemo />
      <TrustedBy />
      <Testimonials />
    </main>
  );
}
