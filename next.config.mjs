/** @type {import('next').NextConfig} */
export default {
  output: 'export',
  basePath: process.env.GITHUB_PAGES ? '/caliva-brothers-demo' : '',
  images: { unoptimized: true, formats: ['image/webp'] },
};
