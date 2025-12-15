/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  reactStrictMode: true,
  turbopack: {
    root: __dirname,  
  },
};

module.exports = nextConfig;
