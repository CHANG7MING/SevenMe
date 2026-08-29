/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath: "/SevenMe",
  assetPrefix: "/SevenMe/",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: "/SevenMe",
  },
};

export default nextConfig;
