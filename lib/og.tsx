import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

/** Gambar Open Graph 1200×630 bertema nila + matahari kunyit (tanpa foto). */
export function renderOg({
  title,
  subtitle,
  kicker = "aigen",
}: {
  title: string;
  subtitle: string;
  kicker?: string;
}) {
  const t = title.length > 70 ? `${title.slice(0, 67)}…` : title;
  const circle = (size: number, right: number, top: number, bg: string, border?: string) => ({
    position: "absolute" as const,
    width: size,
    height: size,
    right,
    top,
    borderRadius: size,
    background: bg,
    // Satori error ("reading 'trim'") bila `border: undefined`; sertakan hanya jika ada.
    ...(border ? { border } : {}),
  });
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          position: "relative",
          background: "linear-gradient(165deg, #07131f 0%, #0a1b2b 55%, #12324a 100%)",
          color: "#e9eff5",
        }}>
        {/* matahari kunyit dengan cincin */}
        <div style={circle(360, 40, 20, "transparent", "2px solid rgba(233,239,245,0.12)")} />
        <div style={circle(280, 80, 60, "transparent", "2px solid rgba(233,239,245,0.18)")} />
        <div style={circle(200, 120, 100, "#f2b33d")} />
        {/* awan bertingkat */}
        <div style={circle(300, 40, 360, "rgba(51,107,143,0.55)")} />
        <div style={circle(220, 230, 410, "rgba(40,92,128,0.7)")} />
        <div style={circle(260, -40, 440, "rgba(30,78,112,0.85)")} />

        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 34, fontWeight: 700, color: "#f2b33d" }}>
          <div style={{ width: 18, height: 18, borderRadius: 18, background: "#f2b33d", display: "flex" }} />
          {kicker}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 820 }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>{t}</div>
          <div style={{ fontSize: 32, color: "#a3b5c8", lineHeight: 1.3 }}>{subtitle}</div>
        </div>
      </div>
    ),
    { ...ogSize }
  );
}