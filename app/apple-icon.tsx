import { ImageResponse } from "next/og";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";
export default function AppleIcon() {
  return new ImageResponse(<div style={{ width: "100%", height: "100%", background: "#0f1b3d", color: "white", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontWeight: 800, lineHeight: 1, letterSpacing: -3 }}><span style={{ fontSize: 60 }}>TWO</span><span style={{ fontSize: 70, color: "#ff8dbd" }}>GO</span></div>, size);
}
