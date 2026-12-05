/** @type {import('next').NextConfig} */
const path = require("path");
const nextConfig = {
  turbopack: {
    root: __dirname,
  },
  sassOptions: {
    loadPaths: [path.join(__dirname, "styles")],
  },
  images: {
    qualities: [75, 100],
  },
};

module.exports = nextConfig;
