/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // Remove basePath if deploying to username.github.io (root)
  // Add basePath: '/your-repo-name' if deploying to username.github.io/repo-name
  // basePath: '/portfolio',
};

module.exports = nextConfig;
