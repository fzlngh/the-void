import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#05040a" }}>
      <div style={{ width: 112, height: 112, display: "flex", borderRadius: 56, background: "#000", border: "14px solid #a99cff" }} />
    </div>,
    size
  );
}
