"use client";

import Link from "next/link";
import { IoChevronForward } from "react-icons/io5";

const homeIcon = (
  <svg
    stroke="currentColor"
    fill="currentColor"
    strokeWidth="0"
    viewBox="0 0 576 512"
    className=""
    height="1em"
    width="1em"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M280.37 148.26L96 300.11V464a16 16 0 0 0 16 16l112.06-.29a16 16 0 0 0 15.92-16V368a16 16 0 0 1 16-16h64a16 16 0 0 1 16 16v95.64a16 16 0 0 0 16 16.05L464 480a16 16 0 0 0 16-16V300L295.67 148.26a12.19 12.19 0 0 0-15.3 0zM571.6 251.47L488 182.56V44.05a12 12 0 0 0-12-12h-56a12 12 0 0 0-12 12v72.61L318.47 43a48 48 0 0 0-61 0L4.34 251.47a12 12 0 0 0-1.6 16.9l25.5 31A12 12 0 0 0 45.15 301l235.22-193.74a12.19 12.19 0 0 1 15.3 0L530.9 301a12 12 0 0 0 16.9-1.6l25.5-31a12 12 0 0 0-1.7-16.93z"></path>
  </svg>
);

// Items that should not be clickable even if they're not the last item
const NON_CLICKABLE_ITEMS = ["industries", "Solutions"];

// Clickable Breadcrumb Item
const BreadcrumbLink = ({ label, href, isFirst }) => (
  <Link
    href={href}
    className="flex items-center gap-1 text-gray-500 cursor-pointer transition-all duration-300 text-[14px] capitalize leading-[1.2] hover:text-[var(--gray-white)]"
  >
    {!isFirst && <IoChevronForward className="text-10" />}
    <span>{label === "home" ? homeIcon : label}</span>
  </Link>
);

// Non-clickable Breadcrumb Item
const BreadcrumbText = ({ label, isFirst, isLast }) => (
  <div className="flex items-center gap-1 dark:text-[#bfbfbf] text-[#1a1a1a] text-[14px] capitalize leading-[1.2]">
    {!isFirst && <IoChevronForward className="text-10" />}
    <span className={isLast ? "font-medium !text-[var(--black-white)]" : ""}>
      {label === "home" ? homeIcon : label}
    </span>
  </div>
);

// Main Breadcrumb Component
export default function Breadcrumb({ breadObj }) {
  const entries = Object.entries(breadObj);

  return (
    <nav
      aria-label="Breadcrumb"
      style={{ boxShadow: "var(--shadow-neomorphism--white-bg)" }}
      className="md:flex gap-[6px] w-fit px-5 py-2 rounded-full mx-auto bg-[var(--white-black)] hidden"
    >
      {entries.map(([label, href], index) => {
        const isFirst = index === 0;
        const isLast = index === entries.length - 1;
        const isNonClickable = NON_CLICKABLE_ITEMS.includes(label);
        const isClickable = !isLast && !isNonClickable;

        return (
          <div key={`${label}-${index}`}>
            {isClickable ? (
              <BreadcrumbLink label={label} href={href} isFirst={isFirst} />
            ) : (
              <BreadcrumbText label={label} isFirst={isFirst} isLast={isLast} />
            )}
          </div>
        );
      })}
    </nav>
  );
}
