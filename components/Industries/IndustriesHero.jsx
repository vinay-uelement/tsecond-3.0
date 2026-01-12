import Image from "next/image";

export default function IndustriesHero({
  title,
  subtitle,
  imageSrc,
  features,
}) {
  // Reusable Feature Box Component
  const featureBox = (
    <div
      className="p-6 md:p-8 rounded-[6px] border border-white/30 bg-white/10 backdrop-blur-md shadow-2xl"
      style={{
        background: "rgba(255, 255, 255, 0.1)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
      }}
    >
      <div className="space-y-5">
        {features.map((feature, index) => (
          <div
            key={index}
            className={`flex items-center gap-4 ${
              index !== features.length - 1
                ? "border-b border-white/20 pb-5"
                : ""
            }`}
          >
            {/* Filled Radio Button Circle with Ring */}
            <div className="relative w-6 h-6 flex-shrink-0">
              <div className="absolute inset-0 rounded-full border-2 border-white"></div>
              <div className="absolute inset-[5px] rounded-full bg-white"></div>
            </div>

            {/* Feature Text */}
            <span className="!text-white fl4 tracking-wide uppercase">
              {feature}
            </span>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="relative w-full h-[500px] lg:h-[600px] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={imageSrc}
          alt={title}
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60 z-10"></div>

      {/* Content Container */}
      <div className="relative z-20 h-full px-6 md:px-16">
        {/* Desktop - Title & Subtitle (Bottom Left) */}
        <div className="hidden lg:block absolute left-16 bottom-16 max-w-2xl">
          <h1 className="fl1 !text-white mb-4 capitalize">{title}</h1>
          <p className="fl3 !text-white/90 max-w-xl">{subtitle}</p>
        </div>

        {/* Desktop - Glass Box (Top Right) */}
        <div className="hidden lg:block absolute right-16 top-20 w-auto max-w-md">
          {featureBox}
        </div>

        {/* Mobile - Title and Glass Box (Bottom Center) */}
        <div className="lg:hidden absolute bottom-8 left-1/2 -translate-x-1/2 w-full max-w-md px-6 ">
          <div className="text-center mb-6">
            <h1 className="fl1 !text-white mb-2 capitalize">{title}</h1>
            <p className="fl3 !text-white/90">{subtitle}</p>
          </div>
          {featureBox}
        </div>
      </div>
    </div>
  );
}

