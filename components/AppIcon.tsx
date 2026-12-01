import { siClaude, siHootsuite, siInstagram, siTiktok } from "simple-icons";

// App tiles for the toolkit tin.

export type AppId = "tiktok" | "instagram" | "canva" | "capcut" | "adobe" | "hootsuite" | "office" | "claude";

const LABELS: Record<AppId, string> = {
  tiktok: "TikTok",
  instagram: "Instagram",
  canva: "Canva",
  capcut: "CapCut",
  adobe: "Adobe",
  hootsuite: "Hootsuite",
  office: "Microsoft Office",
  claude: "Claude",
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
    case "adobe":
      return {
        tile: "#ed1c24",
        glyph: <Glyph path="M2 3h8L2 21V3zm12 0h8v18L14 3zm-2 7 5 11h-4l-1.5-3.5H8.5L12 10z" color="#fff" />,
      };
    case "hootsuite":
      return { tile: "#fff", glyph: <Glyph path={siHootsuite.path} color="#161616" /> };
    case "claude":
      return { tile: "#d97757", glyph: <Glyph path={siClaude.path} color="#fff8ef" /> };
    case "office":
      return {
        tile: "#fff5ed",
        glyph: (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 6 14 2v4L7 8v9l-4-2z" fill="#f14624" />
            <path d="m14 2 7 2.5v15L14 22V2z" fill="#d83915" />
            <path d="m3 15 11 3v4L3 17z" fill="#f66a24" />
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
