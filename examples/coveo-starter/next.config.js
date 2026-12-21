/** @type {import('next').NextConfig} */
const nextConfig = {
  // Next 16 Turbopack + Pages API can omit next-server runtimes from the
  // preview lambda; force-include them so /api/preview stays runnable.
  bundlePagesRouterDependencies: true,
  serverExternalPackages: ["@coveo/headless"],
  reactStrictMode: true,
  env: {
    COVEO_ORGANIZATION_ID: process.env.COVEO_ORGANIZATION_ID,
    COVEO_API_KEY: process.env.COVEO_API_KEY,
    COVEO_ANALYTICS_API_KEY: process.env.COVEO_ANALYTICS_API_KEY,
  },
};

module.exports = nextConfig;
