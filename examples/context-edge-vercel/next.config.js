/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "images.ctfassets.net" },
    ],
    deviceSizes: [320, 420, 768, 1024, 1280],
  },
  typescript: {
    ignoreBuildErrors: true,
  },
};

module.exports = nextConfig;
