/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "tsecond.ai",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "localhost",
        pathname: "/**",
      },
    ],
    // Alternative: using domains (simpler)
    domains: ["tsecond.ai", "localhost", "tsecond-staging.vercel.app"],
  },
};

export default nextConfig;
