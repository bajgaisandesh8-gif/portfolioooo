import type { Metadata, Viewport } from "next";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Sandesh Bajgai | Cybersecurity Enthusiast & Developer",
  description: "Portfolio of Sandesh Bajgai, a Grade 12 Computer Science student from Itahari, Nepal focused on cybersecurity, ethical hacking and software engineering.",
  keywords: ["Sandesh Bajgai", "cybersecurity", "ethical hacking", "developer", "Nepal", "portfolio"],
  openGraph: { title: "Sandesh Bajgai: Building Beyond Limits", description: "Cybersecurity enthusiast, developer and tech explorer from Nepal.", images: ["/sandesh.jpg"], type: "website" },
};
export const viewport: Viewport = { themeColor: "#000000", width: "device-width", initialScale: 1 };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>);
}
