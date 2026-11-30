import type { Metadata, Viewport } from "next";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Sandesh Bajgai | Networking, Cybersecurity & Software",
  description: "Sandesh Bajgai is a Computer Science student from Itahari, Nepal exploring networking, cybersecurity and software through practical projects.",
  keywords: ["Sandesh Bajgai", "cybersecurity", "ethical hacking", "developer", "Nepal", "portfolio"],
  openGraph: { title: "Sandesh Bajgai | Networking, Cybersecurity & Software", description: "Learning networks, building software and exploring cybersecurity through practical projects.", images: ["/sandesh.jpg"], type: "website" },
};
export const viewport: Viewport = { themeColor: "#000000", width: "device-width", initialScale: 1 };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>);
}
