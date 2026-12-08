import { ImageResponse } from "next/og";

export const alt = "PlacePath — Futuristic 3D Placement Ecosystem";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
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
          background:
            "radial-gradient(circle at 80% 30%, rgba(136,85,255,0.35), transparent 50%), radial-gradient(circle at 20% 80%, rgba(37,139,255,0.25), transparent 50%), #05091F",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "12px",
              background: "#0A1230",
              border: "2px solid #24D8FF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
              fontWeight: 700,
              color: "#24D8FF",
            }}
          >
            P
          </div>
          <span style={{ fontSize: "28px", fontWeight: 700, letterSpacing: "-0.02em" }}>
            PlacePath
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "820px" }}>
          <div
            style={{
              fontSize: "18px",
              color: "#24D8FF",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              fontWeight: 600,
            }}
          >
            Smarter Placements. Stronger You.
          </div>
          <div
            style={{
              fontSize: "56px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            Your Placement Journey. Connected. Intelligent. Limitless.
          </div>
          <div style={{ fontSize: "24px", color: "#AAB6D3", lineHeight: 1.4 }}>
            One intelligent ecosystem connecting placement opportunities, company
            insights, interview experiences and personalized preparation.
          </div>
        </div>

        <div style={{ display: "flex", gap: "16px", fontSize: "18px", color: "#AAB6D3" }}>
          <span>13 Connected Modules</span>
          <span>•</span>
          <span>PathAI Co-Pilot</span>
          <span>•</span>
          <span>3D Campus Ecosystem</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
