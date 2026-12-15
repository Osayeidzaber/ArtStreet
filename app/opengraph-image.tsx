import { ImageResponse } from "next/og";

export const alt = "ArtStreet Studio — We build beyond pixels.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "radial-gradient(circle at 30% 30%, #0F5A3A 0%, #07090A 60%)",
          color: "#EDEDED",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 96, letterSpacing: 18, fontWeight: 700 }}>ARTSTREET</div>
        <div style={{ fontSize: 28, letterSpacing: 40, marginTop: 20, color: "#8A8F8C" }}>STUDIO</div>
        <div style={{ fontSize: 22, letterSpacing: 10, marginTop: 60, color: "#8A8F8C" }}>WE BUILD BEYOND PIXELS.</div>
      </div>
    ),
    size,
  );
}
