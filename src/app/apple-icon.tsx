import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Equivalente a icon.svg (cuadro quirófano con la marca en blanco).
export default function AppleIcon() {
  return new ImageResponse(
    (
      <svg width="180" height="180" viewBox="0 0 32 32">
        <rect width="32" height="32" rx="9" fill="#0E5C66" />
        <path d="M10 7v13a5 5 0 0 0 5 5h8" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" />
      </svg>
    ),
    size,
  );
}
