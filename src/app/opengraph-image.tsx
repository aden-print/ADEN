import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function OpenGraphImage() {
  let logoSrc: string | null = null;
  try {
    const filePath = path.join(process.cwd(), "public", "brand", "aden-logo.png");
    const buffer = await readFile(filePath);
    logoSrc = `data:image/png;base64,${buffer.toString("base64")}`;
  } catch {
    logoSrc = null;
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          backgroundColor: "#050608",
          color: "#EAF0F6",
          border: "2px solid rgba(0, 229, 255, 0.3)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 20,
            letterSpacing: "0.25em",
            color: "#00E5FF",
          }}
        >
          <span>PERÚ</span>
          <span>電脳 · 起動 · 接続</span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "36px" }}>
          {logoSrc && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={logoSrc}
              alt="ADEN"
              width={132}
              height={132}
              style={{
                filter: "brightness(0) invert(1)",
              }}
            />
          )}
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div
              style={{
                fontSize: 108,
                fontWeight: 900,
                letterSpacing: "0.18em",
                color: "#EAF0F6",
              }}
            >
              ADEN
            </div>
            <div
              style={{
                fontSize: 30,
                color: "rgba(234, 240, 246, 0.85)",
              }}
            >
              Más allá de lo común. Bienvenido a mi universo.
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 18,
            letterSpacing: "0.2em",
            color: "#FFD166",
          }}
        >
          <span>SISTEMA: EN LÍNEA</span>
          <span>ADEN © 2026</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
