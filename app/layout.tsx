import type { Metadata, Viewport } from "next";
import { siteUrl } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Sandesh Bajgai — Cybersecurity, Networking & Software",
    template: "%s | Sandesh Bajgai",
  },
  description:
    "The portfolio of Sandesh Bajgai, a Computer Science student from Itahari, Nepal, documenting practical work across cybersecurity, networking and software development.",
  applicationName: "Sandesh Bajgai Portfolio",
  authors: [{ name: "Sandesh Bajgai", url: "https://github.com/bajgaisandesh8-gif" }],
  creator: "Sandesh Bajgai",
  keywords: [
    "Sandesh Bajgai",
    "cybersecurity student Nepal",
    "networking",
    "software development",
    "Kali Linux",
    "portfolio",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Sandesh Bajgai — Cybersecurity, Networking & Software",
    description:
      "Practical learning notes, projects and experiments across cybersecurity, networking and software.",
    url: siteUrl,
    siteName: "Sandesh Bajgai Portfolio",
    images: [{ url: "/sandesh.jpg", alt: "Sandesh Bajgai" }],
    type: "website",
    locale: "en_NP",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sandesh Bajgai — Cybersecurity, Networking & Software",
    description:
      "Practical learning notes, projects and experiments across cybersecurity, networking and software.",
    images: ["/sandesh.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#070b09",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
