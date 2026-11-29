import { siInstagram, siNotion, siPinterest, siTiktok, siVsco } from "simple-icons";

// App tiles for the toolkit tin. Brands in simple-icons use their official glyph;
// Canva, CapCut and Procreate aren't in that set, so they're drawn by hand.

export type AppId = "tiktok" | "instagram" | "procreate" | "pinterest" | "canva" | "capcut" | "vsco" | "notion";

const LABELS: Record<AppId, string> = {
  tiktok: "TikTok",
  instagram: "Instagram",
  procreate: "Procreate",
  pinterest: "Pinterest",
  canva: "Canva",
  capcut: "CapCut",
  vsco: "VSCO",
  notion: "Notion",
};

function Glyph({ path, color }: { path: string; color: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={path} fill={color} />
    </svg>
  );
}

function artwork(id: AppId) {
  switch (id) {
    case "tiktok":
      return { tile: "#000", glyph: <Glyph path={siTiktok.path} color="#fff" /> };
    case "instagram":
      return {
        tile: "radial-gradient(circle at 30% 107%, #fdf497 0%, #fd5949 45%, #d6249f 60%, #285AEB 90%)",
        glyph: <Glyph path={siInstagram.path} color="#fff" />,
      };
    case "pinterest":
      return { tile: "#fff", glyph: <Glyph path={siPinterest.path} color={`#${siPinterest.hex}`} /> };
    case "notion":
      return { tile: "#fff", glyph: <Glyph path={siNotion.path} color="#000" /> };
    case "vsco":
      return { tile: "#fff", glyph: <Glyph path={siVsco.path} color="#000" /> };
    case "canva":
      return {
        tile: "linear-gradient(135deg, #00c4cc, #7d2ae8)",
        glyph: <span className="app-word">Canva</span>,
      };
    case "capcut":
      return {
        tile: "#000",
        glyph: (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 7l8 5-8 5M20 7l-8 5 8 5" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M4 7h16M4 17h16" stroke="#fff" strokeWidth="2.2" />
          </svg>
        ),
      };
    case "procreate":
      return {
        tile: "linear-gradient(135deg, #1b1b2f, #3a1c5c)",
        glyph: (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <defs>
              <linearGradient id="pc" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0" stopColor="#ffb86c" />
                <stop offset=".5" stopColor="#ff5edb" />
                <stop offset="1" stopColor="#5ec8ff" />
              </linearGradient>
            </defs>
            <path d="M4 20c3-1 5-4 8-8s5-7 8-8c-1 3-4 5-8 8s-5 6-8 8z" fill="url(#pc)" />
          </svg>
        ),
      };
  }
}

export default function AppIcon({ id }: { id: AppId }) {
  const { tile, glyph } = artwork(id);
  return (
    <span className="app" style={{ background: tile }} title={LABELS[id]} aria-label={LABELS[id]} role="img">
      {glyph}
    </span>
  );
}
