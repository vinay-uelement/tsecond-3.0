"use client";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function IndustriesContent({
  sectionHeading = "Move Petabytes. Accelerate Insights",
  title,
  description,
  imageSrc,
  ctaLabel = "Book a Demo",
  iswhitepaper,
}) {
  const router = useRouter();
  
  return (
    <section className="bg-tertiary-gredient section-block-padding container-padding pt-0">
      <div className="w-full items-stretch flex md:flex-row flex-col-reverse gap-8 md:gap-16 bg-surfaceAlt rounded-sm p-6">
        {/* Left: image card */}
        <div className="flex flex-col justify-center h-full md:w-1/2 w-full">
          <div className="title-content-gap">
            <h2 className="fl1 text-white! mb-4 md:text-left text-center ">
              {sectionHeading}
            </h2>
            <h3 className="fl3 text-white! md:text-left text-center">{title}</h3>
          </div>

          <p className="fl4 text-white! leading-relaxed flex-1 md:w-[80%] w-full  md:text-left text-center ">
            {description}
          </p>

          <div className="mt-14 flex flex-col md:flex-row items-center justify-center md:justify-start md:gap-4">
            <button
              className="gradient-bg-btn min-w-[200px] md:min-w-0"
              onClick={() => router.push("/contact#footer")}
            >
              {ctaLabel}
            </button>

            {iswhitepaper && (
              <div className="gradient-btn-wrapper flex flex-wrap justify-center gap-4 min-w-[170px] mt-8 md:mt-0 md:min-w-0">
                <a
                  href="/Tsecond_AWS_DT2_WP.pdf"
                  download
                  className="gradient-btn flex items-center justify-center gap-2 min-w-[170px] md:min-w-0"
                >
                  Download Whitepaper
                </a>
              </div>
            )}
          </div>
        </div>
        <div className="relative w-full md:w-1/2 h-[260px] md:h-auto shadow-lg rounded-[12px]">
          <Image
            fill
            src={imageSrc}
            alt={title}
            className="object-cover rounded-[12px]"
          />
        </div>
      </div>
    </section>
  );
}

