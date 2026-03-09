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
      {
        protocol: "https",
        hostname: "tsecond-staging.vercel.app",
        pathname: "/**",
      },
    ],
  },
};

// tsecond-staging.vercel.app

export default nextConfig;
