/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // Deployed to https://abhilash011.github.io/PortfolioWeb
  basePath: '/PortfolioWeb',
  assetPrefix: '/PortfolioWeb',
};

module.exports = nextConfig;
