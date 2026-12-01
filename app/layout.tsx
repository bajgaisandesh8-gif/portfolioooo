import type { Metadata, Viewport } from "next";
import { INTRO_SEEN_KEY, siteUrl } from "@/lib/site";
import MotionProvider from "@/components/MotionProvider";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Sandesh Bajgai — Cybersecurity & Software Engineering",
    template: "%s | Sandesh Bajgai",
  },
  description:
    "The portfolio of Sandesh Bajgai, a Computer Science student from Itahari, Nepal, documenting practical work across cybersecurity, networking and software engineering.",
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
    title: "Sandesh Bajgai — Cybersecurity & Software Engineering",
    description:
      "Practical projects, security learning notes and software experiments by Sandesh Bajgai.",
    url: siteUrl,
    siteName: "Sandesh Bajgai Portfolio",
    type: "website",
    locale: "en_NP",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sandesh Bajgai — Cybersecurity & Software Engineering",
    description:
      "Practical learning notes, projects and experiments across cybersecurity, networking and software.",
  },
};

export const viewport: Viewport = {
  themeColor: "#070711",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Hide the welcome intro before first paint when it already played this session. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem("${INTRO_SEEN_KEY}")==="1")document.documentElement.classList.add("intro-seen")}catch(e){}`,
          }}
        />
      </head>
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
