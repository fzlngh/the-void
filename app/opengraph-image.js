import { ImageResponse } from "next/og";

export const alt = "The Void";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#05040a", color: "#e8e6f5" }}>
      <div style={{ width: 280, height: 280, display: "flex", borderRadius: 140, background: "#000", border: "10px solid #a99cff", boxShadow: "0 0 90px 30px #6b5cff88" }} />
      <div style={{ display: "flex", fontSize: 96, marginTop: 70 }}>The Void</div>
    </div>,
    size
  );
}
