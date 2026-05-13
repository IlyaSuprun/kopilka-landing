import { ImageResponse } from "next/og";

export const alt = "Kopilka — учёт финансов экспата в Telegram";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background:
            "linear-gradient(135deg, #064e3b 0%, #047857 55%, #10b981 100%)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          color: "white",
          fontFamily:
            "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 36,
              background: "rgba(255, 255, 255, 0.18)",
              border: "1px solid rgba(255, 255, 255, 0.3)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              fontSize: 40,
              fontWeight: 700,
              letterSpacing: -1,
            }}
          >
            K
          </div>
          <div style={{ fontSize: 32, fontWeight: 600, letterSpacing: -0.5 }}>
            Kopilka
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              display: "flex",
              fontSize: 68,
              fontWeight: 600,
              letterSpacing: -2,
              lineHeight: 1.05,
              maxWidth: 980,
            }}
          >
            Учёт финансов экспата прямо в Telegram
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 30,
              color: "rgba(255, 255, 255, 0.85)",
              maxWidth: 880,
            }}
          >
            Любые валюты, фиат и крипто. Голосом или текстом. Без приложений и обучения.
          </div>
        </div>

        <div
          style={{
            fontSize: 24,
            color: "rgba(255, 255, 255, 0.7)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span>@kopilka_bot</span>
          <span>kopilka.chat</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
