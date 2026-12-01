import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Social share card (LinkedIn, X, WhatsApp, Discord). The portrait alone gets cropped badly
// in 1.91:1 previews, so this composes name, focus and portrait into one landscape card.
export const runtime = "nodejs";
export const alt = "Sandesh Bajgai — Cybersecurity & Software Engineering";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const portrait = await readFile(join(process.cwd(), "public", "sandesh.jpg"));
  const portraitSrc = `data:image/jpeg;base64,${portrait.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: "#070711",
          backgroundImage: "radial-gradient(circle at 85% 10%, rgba(103,232,249,.16), transparent 45%), radial-gradient(circle at 5% 60%, rgba(139,92,246,.22), transparent 50%)",
          color: "#e8ecf8",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", flex: 1 }}>
          <div
            style={{
              display: "flex",
              alignSelf: "flex-start",
              border: "1px solid rgba(167,139,250,.4)",
              borderRadius: 999,
              padding: "10px 20px",
              fontSize: 18,
              letterSpacing: 4,
              color: "#ddd6fe",
            }}
          >
            ITAHARI, NEPAL · LEARNING IN PUBLIC
          </div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 36, fontSize: 104, fontWeight: 900, lineHeight: 0.9, letterSpacing: -5 }}>
            <span>SANDESH</span>
            <span
              style={{
                backgroundImage: "linear-gradient(100deg, #67e8f9, #8b5cf6 45%, #a78bfa)",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              BAJGAI.
            </span>
          </div>
          <div style={{ display: "flex", marginTop: 34, fontSize: 30, color: "#a7b0c8" }}>
            Cybersecurity · Networking · Software
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center" }}>
          <img
            src={portraitSrc}
            width={336}
            height={448}
            alt=""
            style={{ objectFit: "cover", borderRadius: 28, border: "2px solid rgba(103,232,249,.45)" }}
          />
        </div>
      </div>
    ),
    size,
  );
}
