"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  FiArrowRight,
  FiChevronDown,
  FiMenu,
  FiMinus,
  FiPlus,
  FiX,
} from "react-icons/fi";
import NavbarImageDropdown from "./NavbarImageDropdown";
import { defenceText } from "@/utils/textProcessor";

// [Keep all your existing constants: DEFAULT_IMAGE_DATA, SOLUTIONS_IMAGE_DATA, getDropdownData, NAV_ITEMS]
// Default megamenu image data
const DEFAULT_IMAGE_DATA = {
  imageSrc: "/block-image.webp",
  title: "TSECOND IS THE TRUSTED FORCE BEHIND TOMORROW'S TECHNOLOGY.",
  description:
    "With innovation as our compass and integrity as our foundation, we engineer impact that lasts.",
};

// Solutions megamenu image data
const SOLUTIONS_IMAGE_DATA = {
  imageSrc: "/tsec-nvidia-v3.webp",
  title: "SOLUTIONS BUILT FOR AUTONOMY, SECURITY and SPEED.",
  description: `Empowering ${defenceText()}, enterprise and industrial missions through edge intelligence and real-time decision-making.`,
};

// Navigation configuration
const getDropdownData = () => ({
  Products: {
    title: "Our Products",
    alignment: "left",
    categories: [
      {
        category: "Edge AI",
        id: "edge-ai",
        items: [
          {
            id: "ai-drive",
            name: "AI Drive",
            desc: "High performance AI device",
          },
          {
            id: "bryck-ai-cube",
            name: "BRYCK AI CUBE",
            desc: "Enterprise Edge AI solution",
          },
          {
            id: "bryck-ai-mini",
            name: "BRYCK AI Mini",
            desc: "Compact AI powerhouse",
          },
          {
            id: "bryck-ai-mini-gpu",
            name: "BRYCK AI Mini GPU",
            desc: "GPU accelerated edge AI",
          },
          { id: "bryck-ai", name: "BRYCK AI", desc: "Enterprise AI solution" },
        ],
      },
      {
        category: "Edge Storage",
        id: "edge-storage",
        items: [
          {
            id: "bryck-block",
            name: "BRYCK Block",
            desc: "Modular storage block",
          },
          {
            id: "bryck-cube",
            name: "BRYCK CUBE",
            desc: "Enterprise storage solution",
          },
          {
            id: "bryck-mini",
            name: "BRYCK Mini",
            desc: "Portable high-speed storage",
          },
          { id: "bryck", name: "BRYCK", desc: "Scalable enterprise storage" },
        ],
      },
      {
        category: "Drive",
        id: "drive",
        items: [
          {
            id: "drive-bryck-block",
            name: "BRYCK Block",
            desc: "Secure data transport",
          },
          {
            id: "drive-bryck-ai-block",
            name: "AI Drive",
            desc: "AI-powered drive unit",
          },
        ],
      },
      {
        category: "Data Center",
        id: "data-center",
        items: [
          { id: "ai-rack", name: "AI Rack", desc: "High density AI servers" },
          {
            id: "bronto-stor",
            name: "BRONTO STOR",
            desc: "Massive scale storage",
          },
          { id: "t2-fx", name: "T2-FX", desc: "Flexible compute node" },
          { id: "t2-fxr", name: "T2-FXR", desc: "Ruggedized Edge AI Kit" },
          { id: "t2-hx", name: "T2-HX", desc: "High performance compute" },
        ],
      },
      {
        category: "Data Movement",
        id: "data-movement",
        items: [
          {
            id: "data-dart",
            name: "DATA DART",
            desc: "Fastest data transfer tool",
          },
        ],
      },
    ],
  },
  Industries: {
    title: "Industries",
    alignment: "left",
    items: [
      {
        id: "federal-defence",
        name: `Federal & ${defenceText({ capitalize: true })}`,
        desc: "Air-gapped security for tactical environments",
      },
      {
        id: "aerospace",
        name: "Aerospace",
        desc: "Extreme environment data solutions",
      },
      {
        id: "enterprise",
        name: "Enterprise",
        desc: " Scalable edge AI and storage",
      },
      {
        id: "manufacturing",
        name: "Manufacturing",
        desc: "Smart manufacturing with edge AI",
      },
      {
        id: "media-entertainment",
        name: "Media & Entertainment",
        desc: "High-performance media production",
      },
      {
        id: "energy",
        name: "Energy",
        desc: "Intelligent energy infrastructure",
      },
    ],
  },
  Solutions: {
    title: "Solutions",
    alignment: "center",
    items: [
      {
        id: "distributed-command-and-control",
        name: "Distributed Command & Control",
        desc: "Enabling autonomous, secure & coordinated decision-making.",
      },
      {
        id: "autonomous-guidance-and-navigation-of-unmanned-systems",
        name: "Guidance & Navigation",
        desc: "Real-time autonomous management of unmanned systems.",
      },
      {
        id: "public-safety",
        name: "Public Safety",
        desc: "Air-gapped protection for sensitive information.",
      },
      {
        id: "intelligent-logistics",
        name: "Intelligent Logistics",
        desc: "Autonomous UGV navigation with adaptive pathfinding & terrain analysis.",
      },
      {
        id: "field-parts-manufacturing",
        name: "Field Parts Manufacturing",
        desc: "AI-powered detection, tagging & redaction of sensitive data in documents.",
      },
      {
        id: "real-time-threat-identification",
        name: "Real time threat Identification",
        desc: "Edge AI application using Computer Vision for real-time, localized Object Detection.",
      },
      {
        name: "How to Procure",
        desc: "Explore other Edge AI applications here ...",
        href: "/procure",
        isButton: true,
      },
      {
        id: "partners",
        name: "Tsecond-NVIDIA",
        desc: "Solutions built for Autonomy, Security and Speed.",
        href: "/solutions/partners",
      },
    ],
  },
});

// Main navigation items
const NAV_ITEMS = [
  { name: "Products", href: "/products", disabled: true },
  { name: "Industries", href: "/industries", disabled: true },
  { name: "Solutions", href: "/solutions", disabled: true },
  { name: "About us", href: "/about-us" },
  { name: "Careers", href: "/careers" },
  { name: "Contact", href: "/contact" },
  { name: "Blog", href: "/blog", external: false },
];

// [Keep all your existing components: DesktopNavItem, MegaMenu, ProductsMegaMenu, etc.]
// Desktop Navigation Item Component
const DesktopNavItem = ({
  item,
  pathname,
  hoveredItem,
  onHover,
  dropdownData,
  router,
}) => {
  const isActive =
    pathname === item.href || pathname.startsWith(item.href + "/");
  const hasDropdown = !!dropdownData[item.name];

  return (
    <div
      onClick={() => onHover(hoveredItem === item.name ? null : item.name)}
      className="group h-full flex items-center cursor-pointer"
    >
      <Link
        href={item.href}
        className={`flex items-center gap-1 relative pt-[2px] hover:opacity-80 h-full ${
          item?.disabled && "pointer-events-none"
        }`}
      >
        <span>{item.name}</span>
        {hasDropdown && (
          <span className="ml-1 transition-transform duration-300">
            {hoveredItem === item.name ? (
              <FiMinus size={14} className="transition-all duration-300" />
            ) : (
              <FiPlus size={14} className="transition-all duration-300" />
            )}
          </span>
        )}

        {/* Active indicator */}
        <span
          className={`absolute left-0 bottom-0 h-[4px] w-0 
                       border-b-[4.02px] border-transparent
                       [border-image:linear-gradient(90.05deg,#AA00F8_-11.07%,#008DFF_105.59%)_1]
                       transition-all duration-300
                       ${isActive ? "w-full" : "group-hover:w-full"}`}
        />
      </Link>

      {hasDropdown && (
        <MegaMenu
          item={item}
          isOpen={hoveredItem === item.name}
          dropdownData={dropdownData}
          router={router}
        />
      )}
    </div>
  );
};

// Mega Menu Component
const MegaMenu = ({ item, isOpen, dropdownData, router }) => {
  const menuData = dropdownData[item.name];

  return (
    <div
      className={`absolute top-full w-fit
        bg-[var(--megamenu-bg)] backdrop-blur-2xl backdrop-saturate-150
        text-white shadow-xl border border-white/30 rounded-[6px]
        overflow-hidden
        transform transition-all duration-500 ease-[cubic-bezier(0.25,0.8,0.25,1)]
        origin-top
        ${
          isOpen
            ? "opacity-100 visible translate-y-0 scale-y-100"
            : "opacity-0 invisible translate-y-3 scale-y-95 pointer-events-none"
        }
        left-1/2 -translate-x-1/2 z-50`}
    >
      {item.name === "Products" && menuData.categories ? (
        <ProductsMegaMenu categories={menuData.categories} router={router} />
      ) : (
        <GenericMegaMenu item={item} menuData={menuData} router={router} />
      )}
    </div>
  );
};

// Products Mega Menu Component
const ProductsMegaMenu = ({ categories, router }) => {
  const getCategoryItems = (categoryName) =>
    categories.find((cat) => cat.category === categoryName)?.items || [];

  return (
    <>
      {/* Header */}
      <div className="flex gap-4 items-center pt-6 pl-6">
        <div className="text-[17px] 3xl:text-[18px] font-inter-semibold">
          Products
        </div>
        <div>|</div>
        <div
          className="text-[16px] 3xl:text-[18px] hover:underline hover:underline-offset-2 cursor-pointer font-inter-medium flex items-center gap-2"
          onClick={() => router.push("/products")}
        >
          View All Products <FiArrowRight />
        </div>
      </div>
      <div className="h-[1px] w-[71%] bg-white/50 mt-2 mx-6" />

      <div className="grid grid-cols-4 w-full min-w-[1200px]">
        {/* Edge AI Column */}
        <ProductCategoryColumn
          title="Edge AI"
          categoryId="edge-ai"
          items={getCategoryItems("Edge AI")}
          showProcureButton
        />

        {/* Edge Storage + Drive Column */}
        <ProductCategoryColumn
          title="Edge Storage"
          categoryId="edge-storage"
          items={getCategoryItems("Edge Storage")}
          showDivider
          additionalSection={{
            title: "Drive",
            categoryId: "drive",
            items: getCategoryItems("Drive"),
          }}
        />

        {/* Data Center + Data Movement Column */}
        <ProductCategoryColumn
          title="Data Center"
          categoryId="data-center"
          items={getCategoryItems("Data Center")}
          showDivider
          additionalSection={{
            title: "Data Movement",
            categoryId: "data-movement",
            items: getCategoryItems("Data Movement"),
            isExternal: true,
          }}
        />

        {/* Image Column */}
        <NavbarImageDropdown {...DEFAULT_IMAGE_DATA} marginClass="-mt-16" />
      </div>
    </>
  );
};

// Product Category Column Component
const ProductCategoryColumn = ({
  title,
  categoryId,
  items,
  showDivider,
  showProcureButton,
  additionalSection,
}) => {
  return (
    <div className="flex flex-col relative text-nowrap p-6 pt-5">
      {showDivider && (
        <div className="absolute w-[1px] h-[90%] border-l border-white/50 left-0" />
      )}

      {/* Main Category */}
      <Link
        href={`/products/${categoryId}`}
        className="text-[17px] 3xl:text-[18px] font-inter-semibold mb-2 py-1 border-b border-white/50 uppercase"
      >
        {title}
      </Link>

      {items.map((subItem) => (
        <Link
          key={subItem.id}
          href={`/products/${categoryId}?tab=${subItem.id}`}
          className="py-2 hover:bg-white/10 rounded-md px-2 block"
        >
          <div className="text-[15px] 3xl:text-[16px] font-inter-medium">
            {subItem.name}
          </div>
          {subItem.desc && (
            <div className="text-[13px] 3xl:text-[14px] text-gray-300">
              {subItem.desc}
            </div>
          )}
        </Link>
      ))}

      {/* Additional Section (e.g., Drive, Data Movement) */}
      {additionalSection && (
        <>
          {additionalSection.isExternal ? (
            <Link
              href="https://datadart.services/"
              className="text-[17px] 3xl:text-[18px] font-inter-semibold mt-4 mb-2 py-1 border-b border-white/50 uppercase"
            >
              {additionalSection.title}
            </Link>
          ) : (
            <Link
              href={`/products/${additionalSection.categoryId}`}
              className="text-[17px] 3xl:text-[18px] font-inter-semibold mt-4 mb-2 py-1 border-b border-white/50 uppercase"
            >
              {additionalSection.title}
            </Link>
          )}

          {additionalSection.items.map((subItem) =>
            additionalSection.isExternal ? (
              <a
                key={subItem.id}
                href="https://datadart.services/"
                target="_blank"
                rel="noopener noreferrer"
                className="py-2 hover:bg-white/10 rounded-md px-2 block"
              >
                <div className="text-[15px] 3xl:text-[16px] font-inter-medium">
                  {subItem.name}
                </div>
                {subItem.desc && (
                  <div className="text-[13px] 3xl:text-[14px] text-gray-300">
                    {subItem.desc}
                  </div>
                )}
              </a>
            ) : (
              <Link
                key={subItem.id}
                href={`/products/${additionalSection.categoryId}?tab=${subItem.id}`}
                className="py-2 hover:bg-white/10 rounded-md px-2 block"
              >
                <div className="text-[15px] 3xl:text-[16px] font-inter-medium">
                  {subItem.name}
                </div>
                {subItem.desc && (
                  <div className="text-[13px] 3xl:text-[14px] text-gray-300">
                    {subItem.desc}
                  </div>
                )}
              </Link>
            ),
          )}
        </>
      )}

      {/* Procure Button */}
      {showProcureButton && (
        <Link href="/procure" className="md:ml-2 absolute bottom-8">
          <button className="gradient-bg-btn">How to Procure</button>
        </Link>
      )}
    </div>
  );
};

// Generic Mega Menu Component (for Industries, Solutions, etc.)
const GenericMegaMenu = ({ item, menuData, router }) => {
  const getItemHref = (subItem) => {
    if (subItem.href) return subItem.href;
    if (item.name === "Solutions") {
      return subItem.id ? `/solutions#${subItem.id}` : `/solutions`;
    }
    if (subItem.id) {
      return `/${item.name.replace(/\s+/g, "-").toLowerCase()}/${subItem.id}`;
    }
    return `/${item.name.replace(/\s+/g, "-").toLowerCase()}`;
  };

  return (
    <div className="flex min-w-[1100px]">
      {/* Left Column */}
      <div className="w-2/3 flex-shrink-0 flex flex-col p-6 pb-0 pe-6">
        {/* Section Title */}
        <div className="col-span-2 text-[17px] 3xl:text-[18px] font-inter-semibold pb-2 border-b border-white/50 text-left">
          {menuData?.title}
        </div>

        {/* Items */}
        <div className="flex-1 relative py-2">
          {/* Divider Line */}
          <div className="w-[1px] h-[90%] absolute left-1/2 -translate-x-1/2 border-r border-white/50 top-1/2 -translate-y-1/2" />

          <div className="grid grid-cols-2">
            {menuData.items?.map((subItem, i) => (
              <div
                key={subItem.id || subItem.name + i}
                className={`${
                  i % 2 !== 0 ? "ps-6" : ""
                } cursor-pointer transition text-left pe-6`}
              >
                {subItem.isButton ? (
                  <Link
                    href={subItem.href}
                    scroll={false}
                    className="p-3 flex items-center justify-start h-full"
                  >
                    <button className="gradient-bg-btn">How to Procure</button>
                  </Link>
                ) : subItem.external ? (
                  <a
                    href={subItem.external}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-md hover:bg-white/10 font-inter-light h-full w-full flex flex-col"
                  >
                    <span className="text-[15px] 3xl:text-[16px] font-inter-medium">
                      {subItem.name}
                    </span>
                    {subItem.desc && (
                      <span className="text-[13px] 3xl:text-[14px] text-gray-300">
                        {subItem.desc}
                      </span>
                    )}
                  </a>
                ) : (
                  <Link
                    href={getItemHref(subItem)}
                    scroll={item.name === "Solutions"}
                    className="p-3 rounded-md hover:bg-white/10 font-inter-light h-full w-full flex flex-col"
                  >
                    <span className="text-[15px] 3xl:text-[16px] font-inter-medium">
                      {subItem.name}
                    </span>
                    {subItem.desc && (
                      <span className="text-[13px] 3xl:text-[14px] text-gray-300">
                        {subItem.desc}
                      </span>
                    )}
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Column with Image */}
      <NavbarImageDropdown
        {...(item.name === "Solutions"
          ? { ...SOLUTIONS_IMAGE_DATA, link: "/solutions/partners" }
          : DEFAULT_IMAGE_DATA)}
      />
    </div>
  );
};

// Mobile Menu Component
const MobileMenu = ({ isOpen, onClose, navItems, dropdownData, router }) => {
  const [expandedItem, setExpandedItem] = useState(null);

  const toggleDropdown = (itemName) => {
    setExpandedItem((prev) => (prev === itemName ? null : itemName));
  };

  const handleNavigation = (href) => {
    router.push(href);
    onClose();
  };

  return (
    <div
      className={`fixed inset-0 z-50 xl:hidden transition-all duration-500 ease-in-out ${
        isOpen ? "translate-x-0" : "translate-x-full"
      }`}
    >
      <div className="absolute top-0 left-0 w-screen h-full bg-[var(--megamenu-bg)] backdrop-blur-2xl text-white shadow-lg p-6 flex flex-col overflow-y-auto scrollbar-hide">
        <button onClick={onClose} className="self-end text-2xl mb-6">
          <FiX />
        </button>

        <div className="flex flex-col gap-4">
          {navItems.map((item) => (
            <MobileNavItem
              key={item.name}
              item={item}
              dropdownData={dropdownData}
              expandedItem={expandedItem}
              onToggle={toggleDropdown}
              onNavigate={handleNavigation}
            />
          ))}
          <NavbarImageDropdown {...DEFAULT_IMAGE_DATA} />
        </div>
      </div>
    </div>
  );
};

// Mobile Navigation Item Component
const MobileNavItem = ({
  item,
  dropdownData,
  expandedItem,
  onToggle,
  onNavigate,
}) => {
  const hasDropdown = !!dropdownData[item.name];
  const isExpanded = expandedItem === item.name;

  const handleClick = () => {
    if (hasDropdown) {
      onToggle(item.name);
    } else {
      onNavigate(item.href);
    }
  };

  return (
    <div className="flex flex-col">
      {/* Main Item */}
      <div
        onClick={handleClick}
        className="flex items-center justify-between py-2 border-b border-white/20 cursor-pointer"
      >
        <span
          className={`flex-1 text-lg ${item.disabled && "pointer-events-none"}`}
        >
          {item.name}
        </span>

        {hasDropdown && (
          <span className="ml-2">
            {isExpanded ? <FiMinus size={20} /> : <FiPlus size={20} />}
          </span>
        )}
      </div>

      {/* Dropdown Content */}
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isExpanded ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        {item.name === "Products" ? (
          <MobileProductsDropdown
            categories={dropdownData[item.name]?.categories}
            onNavigate={onNavigate}
          />
        ) : (
          <MobileGenericDropdown
            item={item}
            items={dropdownData[item.name]?.items}
            onNavigate={onNavigate}
          />
        )}
      </div>
    </div>
  );
};

// Mobile Products Dropdown Component
const MobileProductsDropdown = ({ categories, onNavigate }) => {
  return (
    <>
      <div
        className="pt-4 text-[16px] cursor-pointer font-inter-semibold flex items-center gap-2 pl-4 pb-2"
        onClick={() => onNavigate("/products")}
      >
        View All Products <FiArrowRight />
      </div>
      <Link href="/procure" className="py-4 !mt-4 2xl:py-1 ml-4">
        <button className="gradient-bg-btn">How to Procure</button>
      </Link>

      <div>
        {categories?.map((category) => (
          <div className="mt-3 pl-4" key={category.category}>
            {category.category === "Data Movement" ? (
              <a
                href="https://datadart.services"
                target="_blank"
                rel="noopener noreferrer"
                className="py-2 text-sm border-b border-white/20 block"
              >
                {category.category}
              </a>
            ) : (
              <Link
                href={`/products/${category.id}`}
                onClick={() => onNavigate(`/products/${category.id}`)}
                className="py-2 text-sm border-b border-white/20 block"
              >
                {category.category}
              </Link>
            )}

            <div className="pl-4 py-2 flex flex-col gap-2 mt-2">
              {category.items.map((subItem) => (
                <div key={subItem.id}>
                  {category.category === "Data Movement" ? (
                    <a
                      href="https://datadart.services"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2 text-sm"
                    >
                      {subItem.name}
                    </a>
                  ) : (
                    <Link
                      href={`/products/${category.id}?tab=${subItem.id}`}
                      onClick={() =>
                        onNavigate(`/products/${category.id}?tab=${subItem.id}`)
                      }
                      className="py-2 text-sm"
                    >
                      {subItem.name}
                    </Link>
                  )}

                  {subItem.desc && (
                    <div className="text-sm text-gray-300">{subItem.desc}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

// Mobile Generic Dropdown Component
const MobileGenericDropdown = ({ item, items, onNavigate }) => {
  const getItemHref = (subItem) => {
    if (subItem.href) return subItem.href;
    if (item.name === "Solutions") {
      return subItem.id ? `/solutions#${subItem.id}` : `/solutions`;
    }
    if (subItem.id) {
      return `/${item.name.replace(/\s+/g, "-").toLowerCase()}/${subItem.id}`;
    }
    return `/${item.name.replace(/\s+/g, "-").toLowerCase()}`;
  };

  return (
    <div className="pl-4 py-2 flex flex-col gap-2 mt-2">
      {items?.map((subItem) => (
        <div key={subItem.name} className="py-2 text-sm">
          {subItem.isButton ? (
            <Link
              href={subItem.href}
              onClick={() => onNavigate(subItem.href)}
              className="inline-flex mt-2"
            >
              <button type="button" className="gradient-bg-btn">
                {subItem.name}
              </button>
            </Link>
          ) : subItem.external ? (
            <a
              href={subItem.external}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium"
            >
              {subItem.name}
            </a>
          ) : (
            <Link
              href={getItemHref(subItem)}
              scroll={item.name === "Solutions"}
              onClick={() => onNavigate(getItemHref(subItem))}
              className="font-medium"
            >
              {subItem.name}
            </Link>
          )}

          {subItem.desc && !subItem.isButton && (
            <div className="text-xs text-gray-300">{subItem.desc}</div>
          )}
        </div>
      ))}
    </div>
  );
};

// Main Navbar Component
export default function Navbar() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [currentLang, setCurrentLang] = useState(null);
  const [hoveredItem, setHoveredItem] = useState(null);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const navRef = useRef(null);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const dropdownData = getDropdownData();

  // Handle scroll behavior - show/hide navbar
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // At the very top, always show navbar
      if (currentScrollY < 10) {
        setIsVisible(true);
      }
      // Scrolling down - hide navbar
      else if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setIsVisible(false);
        setHoveredItem(null); // Close any open dropdowns
      }
      // Scrolling up - show navbar
      else if (currentScrollY < lastScrollY) {
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    // Throttle scroll events for better performance
    let ticking = false;
    const scrollListener = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", scrollListener, { passive: true });
    return () => window.removeEventListener("scroll", scrollListener);
  }, [lastScrollY]);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setHoveredItem(null);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  // Initialize country/language from URL or localStorage
  useEffect(() => {
    const params = new URLSearchParams(
      Array.from(searchParams?.entries ? searchParams.entries() : []),
    );
    const langParam = params.get("lang");

    if (langParam === "IN" || langParam === "US" || langParam === "GB") {
      setCurrentLang(langParam);
      localStorage.setItem("selectedCountry", langParam);
    } else {
      const saved = localStorage.getItem("selectedCountry");
      if (saved === "IN" || saved === "US" || saved === "GB") {
        setCurrentLang(saved);
      }
      if (!saved) {
        const fetchCountry = async () => {
          try {
            const res = await fetch("https://ipapi.co/json/");
            const data = await res.json();
            const countryCode = data?.country?.toUpperCase();
            if (countryCode === "IN" || countryCode === "GB") {
              setCurrentLang(countryCode);
              localStorage.setItem("selectedCountry", countryCode);
            } else {
              setCurrentLang("US");
              localStorage.setItem("selectedCountry", "US");
            }
          } catch (err) {
            console.error("Error fetching country:", err);
          }
        };
        fetchCountry();
      }
    }
  }, [searchParams]);

  // Close menus on route change
  useEffect(() => {
    setHoveredItem(null);
    setMobileMenu(false);
  }, [pathname]);

  return (
    <nav
      className={`h-[var(--navbar-height)] container-padding flex items-center fixed w-full top-0 z-50 bg-[var(--background)] text-[var(--foreground)] shadow-[0_2px_8px_rgba(0,0,0,0.12)] transition-all duration-300 ease-in-out
        ${isVisible ? "translate-y-0" : "-translate-y-full"}`}
    >
      <div className="h-full mx-auto flex justify-between items-center w-full relative">
        {/* Logo */}
        <div className="flex items-center">
          <Link href="/">
            <Image
              src="/tsecond-logo.webp"
              alt="Tsecond Logo"
              width={110}
              height={30}
              className="object-contain block"
              loading="lazy"
              quality={75}
            />
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div
          ref={navRef}
          className="hidden xl:flex items-center space-x-10 h-full"
        >
          {NAV_ITEMS.map((item) => (
            <DesktopNavItem
              key={item.name}
              item={item}
              pathname={pathname}
              hoveredItem={hoveredItem}
              onHover={setHoveredItem}
              dropdownData={dropdownData}
              router={router}
            />
          ))}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-3 md:gap-6">
          <button
            onClick={() => setMobileMenu(true)}
            className="text-2xl xl:hidden"
          >
            <FiMenu />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={mobileMenu}
        onClose={() => setMobileMenu(false)}
        navItems={NAV_ITEMS}
        dropdownData={dropdownData}
        router={router}
      />
    </nav>
  );
}
