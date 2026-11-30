/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'cdn.shopify.com',
      },
      {
        protocol: 'https',
        hostname: 'itsybitsy.in',
      },
      {
        protocol: 'https',
        hostname: 'jicreations.srv1566293.hstgr.cloud',
      },
      {
        protocol: 'https',
        hostname: 'jicreations.in',
      },
    ],
  },
  async redirects() {
    const wpAdminBase =
      process.env.NEXT_PUBLIC_WP_ADMIN_ORIGIN ||
      'https://jicreations.srv1566293.hstgr.cloud';
    return [
      {
        source: '/wp-admin',
        destination: `${wpAdminBase}/wp-admin/`,
        permanent: false,
      },
      {
        source: '/wp-admin/:path*',
        destination: `${wpAdminBase}/wp-admin/:path*`,
        permanent: false,
      },
      {
        source: '/wp-login.php',
        destination: `${wpAdminBase}/wp-login.php`,
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
