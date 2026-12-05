/** @type {import("next").NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: { remotePatterns: [{ protocol: "https", hostname: "bajgaisandesh8-gif.github.io", pathname: "/sandesh/**" }] },
  env: {
    // "Pending confirmation" notes (lib/data.ts) show on local dev and Vercel previews only.
    // Vercel sets VERCEL_ENV=production for deployments from main; those never show them.
    SHOW_PENDING: process.env.VERCEL_ENV === "production" ? "0" : "1",
  },
};
export default nextConfig;
