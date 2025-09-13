/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // ADD THIS WEBPACK CONFIG FOR REOWN APPKIT
  webpack: (config) => {
    config.externals.push("pino-pretty", "lokijs", "encoding");
    
    // Prevent Prisma from being bundled for the browser
    if (config.isServer) {
      config.externals.push("@prisma/client");
    }
    
    return config;
  },
}

export default nextConfig