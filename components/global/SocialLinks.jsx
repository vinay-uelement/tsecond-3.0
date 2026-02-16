import {
  FaFacebookSquare,
  FaInstagramSquare,
  FaLinkedin,
} from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";

const SOCIAL_LINKS = [
  {
    name: "Facebook",
    icon: FaFacebookSquare,
    url: "https://www.facebook.com/tsecond.inc/",
  },
  {
    name: "Instagram",
    icon: FaInstagramSquare,
    url: "https://www.instagram.com/tsecond.inc/",
  },
  {
    name: "X (Twitter)",
    icon: FaSquareXTwitter,
    url: "https://x.com/tsecondinc",
  },
  {
    name: "LinkedIn",
    icon: FaLinkedin,
    url: "https://www.linkedin.com/company/tsecondinc/",
  },
];

export default function SocialLinks() {
  return (
    <div className="flex gap-1 text-[18px] 3xl:text-[22px] md:mb-2">
      {SOCIAL_LINKS.map((social) => {
        const Icon = social.icon;
        return (
          <a
            key={social.name}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.name}
            className="size-[38px] 3xl:size-[50px] grid place-content-center hover:bg-gray-900 transition-all duration-300 ease-in-out"
          >
            <Icon />
          </a>
        );
      })}
    </div>
  );
}
