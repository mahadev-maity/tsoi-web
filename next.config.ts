import path from 'path';
import type { NextConfig } from 'next';

/**
 * Dev-only: allow HMR / _next from other hosts (LAN IP, tunnel, etc.).
 * Next.js has no literal “allow all”; these patterns match most hostnames + IPv4.
 * @see https://nextjs.org/docs/app/api-reference/config/next-config-js/allowedDevOrigins
 */
const permissiveDevOrigins = [
  '*.*.*.*',
  '*.*.*.*.*',
  '*.*.*',
  '*.*',
  '**.local',
  '**.lan',
];

const nextConfig: NextConfig = {
  ...(process.env.NODE_ENV !== 'production' && {
    allowedDevOrigins: permissiveDevOrigins,
  }),
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 31536000,
    qualities: [65, 70, 75],
  },
  sassOptions: {
    includePaths: [path.join(__dirname, 'styles')],
  },
};

export default nextConfig;
