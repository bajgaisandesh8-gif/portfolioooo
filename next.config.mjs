/** @type {import("next").NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async headers() {
    return [{ source: "/(.*)", headers: [
      { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" }
    ] }];
  },
  images: { remotePatterns: [{ protocol: "https", hostname: "bajgaisandesh8-gif.github.io", pathname: "/sandesh/**" }] },
  env: {
    // "Pending confirmation" notes (lib/data.ts) show on local dev and Vercel previews only.
    // Vercel sets VERCEL_ENV=production for deployments from main; those never show them.
    SHOW_PENDING: process.env.VERCEL_ENV === "production" ? "0" : "1",
  },
};
export default nextConfig;
