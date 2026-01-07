"use client";
import Hero from "@/components/landing/Hero";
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
     <Hero />
    </main>
  );
}
