/** @type {import('next').NextConfig} */
export default { reactStrictMode: true, transpilePackages: ["three"], images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "bajgaisandesh8-gif.github.io",
        pathname: "/sandesh/ASSETS/IMAGES/myphoto.jpg",
      },
    ],
  } };
