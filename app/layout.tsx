import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { siteUrl } from "@/lib/site";
import MotionProvider from "@/components/MotionProvider";
import PrivacyNotice from "@/components/PrivacyNotice";
import "./globals.css";

// Bundle the display font locally so CI and production builds never depend on Google Fonts availability.
const display = localFont({
  src: "../public/fonts/SpaceGrotesk[wght].ttf",
  variable: "--font-display",
  weight: "300 700",
  display: "swap",
});

const description =
  "Portfolio of Sandesh Bajgai, a Computer Science student from Itahari, Nepal, focused on cybersecurity, software development and networking. Projects, competition results and lab notes.";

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
    <html lang="en" className={display.variable} suppressHydrationWarning>
      <body>
        <MotionProvider>{children}</MotionProvider>
        <footer className="border-t border-line px-6 py-5 text-center text-xs text-mist"><a className="hover:text-ink" href="/privacy">Privacy</a><span className="mx-3">·</span><a className="hover:text-ink" href="/terms">Terms</a></footer>
        <PrivacyNotice />
      </body>
    </html>
  );
}
