/** @type {import("next").NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ["three"],
  images: { remotePatterns: [{ protocol: "https", hostname: "bajgaisandesh8-gif.github.io", pathname: "/sandesh/**" }] },
};
export default nextConfig;
