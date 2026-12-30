/** @type {import('next').NextConfig} */
export default {
  images: { formats: ['image/webp'] },
  async headers() {
    return [{ source: '/images/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] }];
  },
};
