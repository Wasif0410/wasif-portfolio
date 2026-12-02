import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const alt = "Wasif Saeed, AI and software developer in Toronto";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

// The site's cartoon palette (src/styles/base.css).
const PAPER = "#f7f7f2";
const INK = "#000000";
const SUN = "#ffd43b";
const TOMATO = "#ff7a59";
const SKY = "#7cc8ff";
const MINT = "#7ee2b0";
const BUBBLE = "#ff9fcb";

// Same starburst outline the comic transitions use (240 x 160 box).
const BURST =
  "M219.7 91.8L198.6 99.1L197.6 113.6L177.0 115.4L169.6 130.9L145.9 124.3L127.4 138.0L115.7 123.6L92.9 131.1L87.1 117.2L60.6 117.2L65.9 101.1L37.3 88.5L57.2 75.5L43.9 64.0L60.9 58.7L64.3 39.0L83.9 39.5L88.9 25.0L110.8 30.6L126.0 17.0L143.7 31.5L163.1 26.0L173.1 39.2L200.1 42.6L197.4 56.3L219.1 61.8L203.1 72.6Z";

// The site's two faces, fetched from Google Fonts at build time (the card is
// rendered once, statically). If a fetch fails the card still renders.
async function loadFont(family: string) {
  try {
    const css = await (await fetch(`https://fonts.googleapis.com/css2?family=${family}`)).text();
    const url = css.match(/src: url\((.+?)\) format/)?.[1];
    if (!url) return null;
    return await (await fetch(url)).arrayBuffer();
  } catch {
    return null;
  }
}

function Sticker({ label, color, tilt }: { label: string; color: string; tilt: number }) {
  return (
    <div
      style={{
        display: "flex",
        padding: "10px 24px",
        background: color,
        border: `4px solid ${INK}`,
        borderRadius: 999,
        boxShadow: `5px 5px 0 ${INK}`,
        fontSize: 30,
        letterSpacing: 1,
        textTransform: "uppercase",
        transform: `rotate(${tilt}deg)`,
      }}
    >
      {label}
    </div>
  );
}

export default async function OpenGraphImage() {
  const [first, last] = siteConfig.name.toUpperCase().split(" ");
  const [displayFont, monoFont] = await Promise.all([
    loadFont("Archivo+Black"),
    loadFont("JetBrains+Mono:wght@800"),
  ]);
  const display = "Archivo Black";
  const fonts = [
    ...(monoFont ? [{ name: "JetBrains Mono", data: monoFont, style: "normal" as const, weight: 800 as const }] : []),
    ...(displayFont ? [{ name: "Archivo Black", data: displayFont, style: "normal" as const, weight: 400 as const }] : []),
  ];

  // Solid ink letters on a hard yellow drop shadow: reads even as a thumbnail.
  const titleStyle = {
    fontFamily: display,
    fontSize: 168,
    lineHeight: 0.9,
    color: INK,
    textShadow: `10px 10px 0 ${SUN}`,
  };

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: PAPER,
          backgroundImage: `linear-gradient(rgba(0,0,0,0.07) 2px, transparent 2px), linear-gradient(90deg, rgba(0,0,0,0.07) 2px, transparent 2px)`,
          backgroundSize: "44px 44px",
          border: `14px solid ${INK}`,
          color: INK,
          fontFamily: "JetBrains Mono",
        }}
      >
        {/* Top-left stickers */}
        <div style={{ position: "absolute", top: 50, left: 60, display: "flex", gap: 22 }}>
          <Sticker label="AI + ML" color={SUN} tilt={-4} />
          <Sticker label="Now @ Achievers" color={MINT} tilt={3} />
          <Sticker label="Toronto, CA" color={SKY} tilt={-2} />
        </div>

        {/* Name */}
        <div
          style={{
            position: "absolute",
            top: 140,
            left: 60,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div style={titleStyle}>{first}</div>
          <div style={titleStyle}>{last}</div>
        </div>

        {/* Starburst */}
        <div
          style={{
            position: "absolute",
            top: 120,
            right: 40,
            width: 420,
            height: 280,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: "rotate(-8deg)",
          }}
        >
          <svg width="420" height="280" viewBox="0 0 240 160" style={{ position: "absolute", top: 0, left: 0 }}>
            <path d={BURST} fill={INK} transform="translate(6 6)" />
            <path d={BURST} fill={TOMATO} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
          </svg>
          <div
            style={{
              display: "flex",
              fontFamily: display,
              fontSize: 100,
              color: INK,
              marginTop: -14,
            }}
          >
            HI!
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            position: "absolute",
            left: 60,
            right: 60,
            bottom: 46,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              padding: "14px 26px",
              background: "#ffffff",
              border: `4px solid ${INK}`,
              borderRadius: 18,
              boxShadow: `6px 6px 0 ${INK}`,
              fontSize: 38,
            }}
          >
            AI & Software Developer
          </div>
          <Sticker label="wasifsaeed.com" color={BUBBLE} tilt={-3} />
        </div>
      </div>
    ),
    {
      ...size,
      fonts: fonts.length > 0 ? fonts : undefined,
    },
  );
}
