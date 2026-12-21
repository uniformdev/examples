/** @type {import('next').NextConfig} */
const nextConfig = {
  // Next 16 Turbopack + Pages API can omit next-server runtimes from the
  // preview lambda; force-include them so /api/preview stays runnable.
  bundlePagesRouterDependencies: true,
  reactStrictMode: true,
  i18n: {
    locales: ['en-US', 'de-DE'],
    defaultLocale: 'en-US',
  }
};

module.exports = nextConfig;
