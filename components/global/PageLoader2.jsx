const Skeleton = ({ className = "" }) => (
  <div className={`animate-pulse bg-gray-400 rounded ${className}`} />
);

const PageLoader2 = ({ isDark = true }) => {
  return (
    <div
      className={`fixed inset-0 z-[999999999999] flex items-center justify-center backdrop-blur-[12px] ${
        isDark ? "bg-white" : "bg-white/80"
      }`}
    >
      {/* Background skeleton placeholders */}
      <div className="absolute inset-0 flex flex-col items-center px-6 py-10 gap-6 opacity-50 overflow-y-auto">
        {/* Hero skeleton */}
        <Skeleton className="w-full max-w-2xl h-64 rounded-xl" />

        {/* Title skeleton */}
        <Skeleton className="w-56 h-8 mt-4 mr-auto md:mx-auto" />

        {/* Paragraph skeleton 1 */}
        <div className="flex flex-col gap-3 w-full max-w-2xl mr-auto md:mx-auto">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-11/12" />
        </div>

        {/* Subtitle skeleton */}
        <Skeleton className="w-64 h-7 mt-6 mr-auto md:mx-auto" />

        {/* Paragraph skeleton 2 */}
        <div className="flex flex-col gap-3 w-full max-w-2xl mr-auto md:mx-auto">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-11/12" />
          <Skeleton className="h-4 w-10/12" />
        </div>
      </div>
    </div>
  );
};

export default PageLoader2;
