"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import FooterForm from "./FooterForm";

import FooterLinks from "./FooterLinks";
import { defenceText } from "@/utils/textProcessor";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  const router = useRouter();

  // Scroll to footer if hash is present
  useEffect(() => {
    if (window.location.hash === "#footer") {
      setTimeout(() => {
        const footer = document.getElementById("footer");
        if (footer) {
          footer.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    }
  }, [router]);

  return (
    <footer
      className="relative bg-black bg-cover text-white container-padding py-12 overflow-hidden"
      style={{ backgroundImage: "url('/landing/tsecond-lines1.webp')" }}
      id="footer"
    >
      <div className="gap-12 flex flex-col-reverse lg:flex-row z-10 justify-between">
        {/* LEFT CONTENT */}
        <div className="z-10 3xl:flex-1 max-w-[1200px]">
          {/* Logo */}
          <div className="md:mb-6 mb-4">
            <img
              loading="lazy"
              src="/tsecond-logo.webp"
              alt="Tsecond Logo"
              className="object-contain w-[180px] xl:w-[200px] 3xl:w-[230px]"
            />
          </div>

          {/* Company Description */}
          <div className="ml-2">
            <p className="md:mb-10 mb-6 leading-relaxed fl4 text-gray-300! ">
              Tsecond is a {defenceText()}-tech company specializing in
              mission-critical, low-SWaP Edge AI and storage infrastructure for
              tactical operations. Its hyperconverged BRYCK platform integrates
              AI inferencing, petabyte-scale storage and high-performance
              compute into a rugged system engineered for air-gapped and DDIL
              environments. Built with proprietary thermal and hardware
              architectures, BRYCK enables secure, autonomous data processing on
              the move even in power and comms-denied conditions.
            </p>

            {/* Footer Links */}
            <FooterLinks />
          </div>

          {/* Social Links & Copyright */}
          <div className="absolute bottom-4 md:bottom-10 min-h-[10px]">
            <SocialLinks />
            <p className="text-gray-500 text-sm ml-2">
              © {new Date().getFullYear()} Tsecond Inc. All Rights Reserved.
            </p>
          </div>
        </div>

        {/* RIGHT FORM */}
        <FooterForm />
      </div>
    </footer>
  );
}
