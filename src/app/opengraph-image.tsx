import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "JadLabs — Des idées qui créent de l’impact";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  // Original logo file, embedded unchanged (scaled with contain).
  const logo = await readFile(join(process.cwd(), "public/brand/jadlabs-logo-original.png"), "base64");
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 64,
          padding: "0 90px",
          background: "#0c1014",
          color: "#f7f6f2",
        }}
      >
        <img src={`data:image/png;base64,${logo}`} width={240} height={300} alt="" style={{ objectFit: "contain" }} />
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 24, letterSpacing: 6, color: "#aaa69e" }}>
            <div style={{ width: 40, height: 3, background: "#bbe253" }} />
            AGENCE DE COMMUNICATION & DIGITALISATION
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 76, lineHeight: 1.05 }}>
            <span>Des idées qui créent</span>
            <span style={{ color: "#bbe253" }}>de l’impact</span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
