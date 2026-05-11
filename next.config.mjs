/** @type {import('next').NextConfig} */
const nextConfig = {
  // Optimize images
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
  // Compress responses
  compress: true,
  // Enable the React strict mode for development
  reactStrictMode: true,
};

export default nextConfig;
