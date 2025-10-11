import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    optimizePackageImports: ["@chakra-ui/react"],
  },
  // async rewrites() {
  //       return [
  //         {
  //           source: '/:path*',
  //           destination: '/',
  //         },
  //       ];
  //   }
};
export default nextConfig;
