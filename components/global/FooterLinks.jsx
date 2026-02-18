import Link from "next/link";
import { defenceText } from "@/utils/textProcessor";


const FOOTER_LINKS = {
  products: {
    title: "Products",
    href: "/products",
    links: [
      { label: "EdgeAI", href: "/products/edge-ai" },
      { label: "Edge Storage", href: "/products/edge-storage" },
      { label: "Drives", href: "/products/drive" },
      { label: "Data Center", href: "/products/data-center?tab=ai-rack" },
      {
        label: "Data Movement",
        href: "https://datadart.services/",
        external: true,
      },
    ],
  },
  industries: {
    title: "Industries",
    links: [
      {
        label: `Federal & ${defenceText({ capitalize: true })}`,
        href: "/industries/federal-defence",
      },
      { label: "Aerospace", href: "/industries/aerospace" },
      { label: "Manufacturing", href: "/industries/manufacturing" },
      { label: "M&E", href: "/industries/media-entertainment" },
      { label: "Energy", href: "/industries/energy" },
      { label: "Enterprise", href: "/industries/enterprise" },
    ],
  },
  resources: {
    title: "Resources",
    links: [
      { label: "How to Procure", href: "/procure" },
      {
        label: "Privacy Policy",
        href: "/Tsecond-Privacy-Policy.pdf",
        external: true,
      },
      { label: "Terms of Use", href: "/terms" },
      { label: "Legal", href: "/legal" },
      { label: "Careers", href: "/careers" },
      { label: "Sitemap", href: "/sitemap" },
    ],
  },
  partnerships: {
    title: "Partnerships",
    links: [
      { label: "NVIDIA", href: "/solutions/partners" },
      { label: "US Army", href: "/partners/devcom" },
      { label: "BigBear.ai", href: "/partners/bigbear-ai" },
    ],
  },
};

const FooterLinkSection = ({ section }) => (
  <div>
    {section.href ? (
      <Link href={section.href}>
        <h3 className="mb-3 fl3 text-white!">{section.title}</h3>
      </Link>
    ) : (
      <h3 className="mb-3 fl3 text-white!">{section.title}</h3>
    )}
    <ul className="text-gray-400! space-y-2 fl4">
      {section.links.map((link, index) =>
        link.external ? (
          <li key={index} className="hover:text-white cursor-pointer">
            <a href={link.href} target="_blank" rel="noopener noreferrer">
              {link.label}
            </a>
          </li>
        ) : (
          <li key={index} className="hover:text-white cursor-pointer">
            <Link href={link.href}>{link.label}</Link>
          </li>
        ),
      )}
    </ul>
  </div>
);

export default function FooterLinks() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 md:mb-10 mb-14">
      <FooterLinkSection section={FOOTER_LINKS.products} />
      <FooterLinkSection section={FOOTER_LINKS.industries} />
      <FooterLinkSection section={FOOTER_LINKS.resources} />
      <FooterLinkSection section={FOOTER_LINKS.partnerships} />
    </div>
  );
}
