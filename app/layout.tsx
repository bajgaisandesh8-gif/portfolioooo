import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { siteUrl } from "@/lib/site";
import MotionProvider from "@/components/MotionProvider";
import PrivacyNotice from "@/components/PrivacyNotice";
import "./globals.css";

// Self-hosted at build time by next/font: no request to Google from the visitor's browser.
const display = Space_Grotesk({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-display", display: "swap" });
const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });

const description =
  "Portfolio of Sandesh Bajgai, a Computer Science student from Itahari, Nepal, heading into cybersecurity. Projects, competition results, internship and lab notes.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Sandesh Bajgai | Cybersecurity, Networking & Software",
    template: "%s | Sandesh Bajgai",
  },
  description,
  applicationName: "Sandesh Bajgai Portfolio",
  authors: [{ name: "Sandesh Bajgai", url: "https://github.com/bajgaisandesh8-gif" }],
  creator: "Sandesh Bajgai",
  keywords: [
    "Sandesh Bajgai",
    "cybersecurity student Nepal",
    "networking",
    "software development",
    "Itahari",
    "portfolio",
  ],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    title: "Sandesh Bajgai | Cybersecurity, Networking & Software",
    description,
    url: siteUrl,
    siteName: "Sandesh Bajgai Portfolio",
    type: "website",
    locale: "en_NP",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sandesh Bajgai | Cybersecurity, Networking & Software",
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#08090B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`} suppressHydrationWarning>
      <body>
        <MotionProvider>{children}</MotionProvider>
        <footer className="border-t border-line px-6 py-5 text-center text-xs text-mist"><a className="hover:text-ink" href="/privacy">Privacy</a><span className="mx-3">·</span><a className="hover:text-ink" href="/terms">Terms</a></footer>
        <PrivacyNotice />
      </body>
    </html>
  );
}
