import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0A0A0A",
          position: "relative",
          overflow: "hidden",
          color: "white",
          fontFamily: "Inter, sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 520,
            height: 520,
            borderRadius: "9999px",
            filter: "blur(90px)",
            background:
              "radial-gradient(circle at 35% 30%, rgba(255,107,0,0.6), rgba(123,94,255,0.45) 60%, rgba(123,94,255,0.12) 100%)",
          }}
        />
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", zIndex: 2 }}>
          <img
            src="https://taaksha.com/images/TakshaLogo.png"
            alt="Taksha logo"
            width="500"
            height="140"
            style={{ objectFit: "contain" }}
          />
          <div style={{ marginTop: 16, fontSize: 44, fontWeight: 700 }}>We Shape. You Grow.</div>
          <div style={{ marginTop: 18, fontSize: 24, color: "#B3B3B3" }}>
            Full-service technology and creative agency in Bengaluru
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
