"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { FaLinkedin } from "react-icons/fa";
import { IoMdClose } from "react-icons/io";

// Tab Button Component
const TabButton = ({ title, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`py-2 mb-2 font-poppins-medium lg:text-[22px] text-[16px] relative whitespace-nowrap px-2 ${
      isActive ? "text-[var(--foreground)]" : "text-[var(--muted)]"
    }`}
  >
    {title}
    {isActive && (
      <div className="absolute bottom-0 left-0 right-0 h-[4px] bg-gradient-to-r from-purple-500 to-blue-500" />
    )}
  </button>
);

// Team Member Card Component
const TeamMemberCard = ({ member }) => {
  const handleLinkedInClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    window.open(member.linkedin, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="bg-[#f3f3f3] rounded-[8px] p-3 md:p-4 transition-all duration-300 w-full">
      {/* Square Image */}
      <div className="relative w-full aspect-square mb-3 md:mb-4 overflow-hidden rounded-[8px]">
        <Image
          src={member.avatar}
          alt={member.name}
          fill
          className="object-cover"
          loading="lazy"
          quality={75}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
        />
      </div>

      {/* Member Info - Fixed Height */}
      <div className="relative rounded-[8px] p-3 md:p-4 bg-white h-[110px] flex flex-col">
        <div className="flex-1 overflow-hidden">
          <h4 className="font-poppins md:text-[16px] text-[12px] text-[#232323] mb-1">
            {member.name}
          </h4>
          <p className="font-poppins md:text-[10px] text-[8px] text-[#232323] line-clamp-3">
            {member.designation}
          </p>
        </div>

        <a
          href={member.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleLinkedInClick}
          className="absolute bottom-3 right-3 md:bottom-4 md:right-4 w-8 h-8 bg-white rounded-full flex items-center justify-center hover:shadow-lg transition-all shrink-0 border border-gray-200 shadow-sm"
          aria-label={`${member.name}'s LinkedIn profile`}
        >
          <FaLinkedin className="text-[#0A66C2] text-[18px]" />
        </a>
      </div>
    </div>
  );
};

// Main Modal Component
export default function LeadershipModal({ isOpen, onClose, teams, country }) {
  const [activeTab, setActiveTab] = useState("Leadership");

  const showAllTabs = country === "IN";
  const activeTeam = teams.find((team) => team.title === activeTab);

  // Reset active tab when modal opens
  useEffect(() => {
    if (!isOpen) {
      setActiveTab("Leadership");
    }
  }, [isOpen]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleEscape);
    }
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      onClick={handleBackdropClick}
    >
      <div className="bg-[var(--background)] rounded-[8px] w-full max-w-7xl h-[90vh] flex flex-col py-4 md:py-8 px-4 md:px-6 lg:px-8">
        {/* Modal Header */}
        <div className="flex items-center justify-between shrink-0 pb-4">
          {/* Logo */}
          <div>
            <Image
              src="/tsecond-logo.webp"
              alt="Tsecond Logo"
              width={130}
              height={50}
              className="object-contain w-20 lg:w-[130px] h-auto"
              loading="lazy"
              quality={75}
            />
          </div>

          {/* Desktop Tabs */}
          {showAllTabs && (
            <div className="shrink-0 hidden md:block">
              <div className="flex justify-around md:justify-start gap-4 md:gap-16">
                {teams.map((team) => (
                  <TabButton
                    key={team.title}
                    title={team.title}
                    isActive={activeTab === team.title}
                    onClick={() => setActiveTab(team.title)}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Close Button */}
          <button
            onClick={onClose}
            className="w-8 h-8 md:w-10 md:h-10 rounded-full hover:bg-[var(--card)] flex items-center justify-center transition-colors"
            aria-label="Close modal"
          >
            <IoMdClose className="text-[24px]" />
          </button>
        </div>

        {/* Main Content - Two Column Layout */}
        <div className="flex flex-col md:flex-row flex-1 gap-6 md:gap-8 min-h-0">
          {/* Left Side - Title */}
          <div className="flex flex-col justify-center gap-1 md:gap-2 shrink-0 w-full md:w-[250px] text-center md:text-left">
            <h2 className="fl1">Leadership</h2>
            <p className="fl3-1">The minds behind our mission</p>
          </div>

          {/* Right Side - Tabs + Cards */}
          <div className="flex flex-col flex-1 min-h-0 min-w-0">
            {/* Mobile Tabs */}
            {showAllTabs && (
              <div className="shrink-0 block md:hidden pb-4">
                <div className="flex justify-around gap-4">
                  {teams.map((team) => (
                    <TabButton
                      key={team.title}
                      title={team.title}
                      isActive={activeTab === team.title}
                      onClick={() => setActiveTab(team.title)}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Cards Grid - Scrollable */}
            <div className="flex-1 overflow-y-auto overflow-x-hidden pr-2 md:pr-4 min-h-0">
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-4 md:gap-6 pb-4">
                {activeTeam?.members.map((member, idx) => (
                  <TeamMemberCard key={idx} member={member} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
