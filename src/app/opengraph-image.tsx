import { ImageResponse } from "next/og";

export const alt = "LYNX. Superficies perfectas. Diseño sin límites.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#1F2428",
          padding: 80,
          color: "#F1F3F4",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <svg width="96" height="96" viewBox="0 0 32 32">
            <rect width="32" height="32" rx="9" fill="#0E5C66" />
            <path d="M10 7v13a5 5 0 0 0 5 5h8" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" />
          </svg>
          <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: 6 }}>LYNX</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 64, fontWeight: 600, lineHeight: 1.1 }}>
          <div>Superficies perfectas.</div>
          <div>Diseño sin límites.</div>
        </div>
        <div style={{ display: "flex", height: 10, width: 240, background: "#0E5C66" }} />
      </div>
    ),
    size,
  );
}
