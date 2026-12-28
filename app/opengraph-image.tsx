import { ImageResponse } from "next/og"

export const alt = "Faiz Khan"
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = "image/png"

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#050505",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          fontFamily: "monospace",
          color: "#e5e5e5",
          border: "1px solid #222222",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: 28,
            color: "#4ade80",
          }}
        >
          <span>$</span>
          <span style={{ color: "#9ca3af" }}>~/faiz_khan</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: 78, fontWeight: 700, letterSpacing: "-0.03em" }}>
            Faiz Khan
          </div>
          <div style={{ fontSize: 38, color: "#9ca3af" }}>
            AI &amp; Backend Engineer
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #222222",
            paddingTop: "28px",
            fontSize: 24,
            color: "#9ca3af",
          }}
        >
          <span>RAG Systems · Multi-Agent AI · Low-Latency Backends</span>
          <span style={{ color: "#4ade80" }}>faiz.engineer</span>
        </div>
      </div>
    ),
    { ...size }
  )
}
