import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "AoiXsy — Flexsy Bilbis, Full-Stack Software Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public", "logo-mark.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#0a0c12",
          backgroundImage:
            "radial-gradient(circle at 85% 0%, rgba(56,152,255,0.30), rgba(10,12,18,0) 55%)",
          color: "#f3f5f8",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <img src={logoSrc} width={64} height={64} alt="" />
          <div style={{ display: "flex", fontSize: 26, letterSpacing: 6, color: "#8ea3bd" }}>
            AOIXSY · PORTFOLIO
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", fontSize: 84, fontWeight: 700, lineHeight: 1.02, letterSpacing: -2 }}>
            Flexsy Bilbis
          </div>
          <div style={{ display: "flex", fontSize: 38, color: "#b8c4d4" }}>
            Building fast web & mobile software.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 24,
            color: "#7d8ca0",
          }}
        >
          <div style={{ display: "flex" }}>Next.js · Laravel · Flutter</div>
          <div style={{ display: "flex", color: "#3898ff" }}>aoixsy-portfolio.vercel.app</div>
        </div>
      </div>
    ),
    size
  );
}
