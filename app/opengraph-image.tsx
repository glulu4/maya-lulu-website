import { ImageResponse } from "next/og";
import { site } from "@/lib/content";

// Social share card: the hero's lace doily, with the name in the same script face.
// Name and tagline come from lib/content.ts, so the card updates with the site.

export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK = "#141210";
const CREAM = "#f1ebe0";
const THREAD = "#f8f5ef";
const MUTED = "#6e665c";

// Lace frame geometry (an ellipse centred on the card)
const CX = size.width / 2;
const CY = size.height / 2;
const RX = 500;
const RY = 255;
const SCALLOPS = 46;

const point = (rx: number, ry: number, angle: number) =>
  [CX + rx * Math.cos(angle), CY + ry * Math.sin(angle)].map((n) => n.toFixed(1)).join(" ");

/** Scalloped outer edge: one quadratic bump per scallop, bulging outward. */
function scallopPath(depth: number) {
  let d = `M${point(RX, RY, 0)}`;
  for (let i = 0; i < SCALLOPS; i++) {
    const mid = ((i + 0.5) / SCALLOPS) * 2 * Math.PI;
    const end = ((i + 1) / SCALLOPS) * 2 * Math.PI;
    d += ` Q${point(RX + depth, RY + depth, mid)} ${point(RX, RY, end)}`;
  }
  return `${d} Z`;
}

/** A ring of evenly spaced dots, like the point d'esprit in the hero. */
function dotRing(rx: number, ry: number, count: number, r: number) {
  return Array.from({ length: count }, (_, i) => {
    const [x, y] = point(rx, ry, ((i + 0.5) / count) * 2 * Math.PI).split(" ");
    return `<circle cx="${x}" cy="${y}" r="${r}"/>`;
  }).join("");
}

function laceSvg() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size.width}" height="${size.height}">
    <defs>
      <pattern id="net" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <path d="M0 0H14M0 0V14" stroke="${THREAD}" stroke-opacity=".28" stroke-width="1"/>
      </pattern>
    </defs>
    <path d="${scallopPath(18)}" fill="url(#net)" stroke="${THREAD}" stroke-width="3"/>
    <ellipse cx="${CX}" cy="${CY}" rx="${RX - 14}" ry="${RY - 14}" fill="none" stroke="${THREAD}" stroke-width="2"/>
    <g fill="${THREAD}">${dotRing(RX - 34, RY - 34, 72, 3.2)}</g>
    <ellipse cx="${CX}" cy="${CY}" rx="${RX - 58}" ry="${RY - 58}" fill="none" stroke="${THREAD}" stroke-width="5"/>
    <ellipse cx="${CX}" cy="${CY}" rx="${RX - 70}" ry="${RY - 70}" fill="${CREAM}"/>
    <ellipse cx="${CX}" cy="${CY}" rx="${RX - 84}" ry="${RY - 84}" fill="none" stroke="${MUTED}" stroke-opacity=".5" stroke-width="1.5" stroke-dasharray="4 7"/>
  </svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

/** Fetch just the glyphs we need from Google Fonts (TrueType, which ImageResponse accepts). */
async function loadGoogleFont(family: string, text: string) {
  const url = `https://fonts.googleapis.com/css2?family=${family}&text=${encodeURIComponent(text)}`;
  const css = await (await fetch(url)).text();
  const src = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/);
  if (!src) throw new Error(`Could not load font ${family}`);
  return (await fetch(src[1])).arrayBuffer();
}

export default async function Image() {
  const [script, serif] = await Promise.all([
    loadGoogleFont("Pinyon+Script", site.name),
    loadGoogleFont("Cormorant+Garamond:ital@1", site.tagline),
  ]);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: INK, position: "relative" }}>
        <img src={laceSvg()} width={size.width} height={size.height} alt="" style={{ position: "absolute", top: 0, left: 0 }} />
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ fontFamily: "Pinyon Script", fontSize: 120, color: INK, lineHeight: 1.1 }}>{site.name}</div>
          <div style={{ fontFamily: "Cormorant Garamond", fontStyle: "italic", fontSize: 40, color: MUTED, marginTop: 6 }}>{site.tagline}</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Pinyon Script", data: script, style: "normal", weight: 400 },
        { name: "Cormorant Garamond", data: serif, style: "italic", weight: 400 },
      ],
    },
  );
}
