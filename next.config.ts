import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: '/strony-one-page', destination: '/strony-www/strona-one-page', permanent: true },
      { source: '/strony-internetowe-dla-firm', destination: '/strony-www/strony-internetowe-dla-firm', permanent: true },
    ];
  },
};

export default nextConfig;
