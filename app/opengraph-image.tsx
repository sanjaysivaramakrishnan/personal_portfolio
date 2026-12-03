import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name} — ${site.role}`;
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
          background: "#08080a",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 10,
              border: "1px solid rgba(255,255,255,0.18)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#ededf0",
              fontSize: 17,
              letterSpacing: 1,
            }}
          >
            SS
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ color: "#ededf0", fontSize: 20 }}>{site.name}</span>
            <span style={{ color: "#61616b", fontSize: 14, letterSpacing: 2, textTransform: "uppercase" }}>
              {site.role}
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              color: "#f5f6f8",
              fontSize: 68,
              lineHeight: 1.05,
              letterSpacing: -2,
              maxWidth: 900,
            }}
          >
            <span>I build AI systems that leave the&nbsp;</span>
            <span style={{ color: "#f59e0b" }}>notebook</span>
            <span>.</span>
          </div>
          <div style={{ display: "flex", color: "#9a9aa4", fontSize: 24 }}>
            LLM infrastructure · retrieval · applied computer vision
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: 28,
            color: "#61616b",
            fontSize: 18,
          }}
        >
          <span>{site.location} · {site.timezone}</span>
          <span style={{ color: "#f59e0b" }}>{site.availability}</span>
        </div>
      </div>
    ),
    { ...size },
  );
}