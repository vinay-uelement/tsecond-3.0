import Link from "next/link";
import Image from "next/image";

const NavbarImageDropdown = ({
  imageSrc,
  title,
  description,
  link,
  marginClass = "",
}) => {
  const imageContent = (
    <div className="relative w-full h-[180px] mx-auto">
      <Image
        src={imageSrc}
        alt={title}
        fill
        className={`object-contain mx-auto ${
          link
            ? "cursor-pointer transition-transform duration-300 hover:scale-[1.03]"
            : ""
        }`}
        loading="lazy"
        quality={75}
        sizes="(min-width: 768px) 400px, 100vw"
      />
    </div>
  );

  return (
    <div
      className={`flex flex-col bg-white/40 border-l border-white/50 px-6 py-6 rounded-r-md ${marginClass}`}
    >
      {/* Image Section */}
      <div className="flex-1 py-3">
        {link ? <Link href={link}>{imageContent}</Link> : imageContent}
      </div>

      {/* Divider */}
      <div className="h-[1px] bg-white/50" />

      {/* Text Content */}
      <div className="flex-1 rounded-[10px] py-3">
        <h5 className="mt-2 text-[#1c1c1c] font-inter-medium leading-tight">
          {title}
        </h5>
        <p className="text-[#1c1c1c] text-[12px] mt-3">{description}</p>
      </div>
    </div>
  );
};

export default NavbarImageDropdown;
