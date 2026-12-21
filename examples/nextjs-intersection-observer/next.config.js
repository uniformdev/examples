const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: false,
})

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Next 16 Turbopack + Pages API can omit next-server runtimes from the
  // preview lambda; force-include them so /api/preview stays runnable.
  bundlePagesRouterDependencies: true,
  reactStrictMode: true
};

module.exports = withBundleAnalyzer(nextConfig)