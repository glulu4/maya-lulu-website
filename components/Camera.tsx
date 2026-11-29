// A silver 35mm rangefinder: chrome top plate, black leatherette, offset lens.

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

export default function Camera() {
  return (
    <svg viewBox="0 0 280 180" className="camera" role="img" aria-label="Vintage film camera">
      <defs>
        <linearGradient id="chrome" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbfbfa" />
          <stop offset=".45" stopColor="#d4d4d1" />
          <stop offset=".55" stopColor="#bdbdb9" />
          <stop offset="1" stopColor="#e9e9e6" />
        </linearGradient>
        <linearGradient id="chromeSide" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#9d9d99" />
          <stop offset=".5" stopColor="#f2f2f0" />
          <stop offset="1" stopColor="#9d9d99" />
        </linearGradient>
        <pattern id="leather" width="5" height="5" patternUnits="userSpaceOnUse">
          <rect width="5" height="5" fill="#1d1c1b" />
          <circle cx="1.5" cy="1.5" r=".9" fill="#2b2a28" />
          <circle cx="4" cy="3.8" r=".7" fill="#262523" />
        </pattern>
        <radialGradient id="glass" cx=".38" cy=".35" r=".75">
          <stop offset="0" stopColor="#8fa8d8" />
          <stop offset=".25" stopColor="#3b3f74" />
          <stop offset=".6" stopColor="#151527" />
          <stop offset="1" stopColor="#050508" />
        </radialGradient>
        <linearGradient id="window" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5d6b80" />
          <stop offset=".5" stopColor="#1e2530" />
          <stop offset="1" stopColor="#0d1015" />
        </linearGradient>
      </defs>

      {/* top controls */}
      <rect x="36" y="20" width="30" height="12" rx="3" fill="url(#chromeSide)" stroke="#8d8d89" />
      <rect x="40" y="14" width="22" height="7" rx="2" fill="url(#chromeSide)" stroke="#8d8d89" />
      <rect x="196" y="22" width="34" height="10" rx="3" fill="url(#chromeSide)" stroke="#8d8d89" />
      <rect x="206" y="15" width="14" height="8" rx="3" fill="url(#chromeSide)" stroke="#8d8d89" />
      <path d="M232 26 L262 20 L263 25 L234 31 Z" fill="url(#chromeSide)" stroke="#8d8d89" />

      {/* strap lugs */}
      <rect x="4" y="52" width="10" height="14" rx="3" fill="url(#chromeSide)" stroke="#8d8d89" />
      <rect x="266" y="52" width="10" height="14" rx="3" fill="url(#chromeSide)" stroke="#8d8d89" />

      {/* body */}
      <rect x="12" y="30" width="256" height="136" rx="16" fill="#151413" />
      <path d="M12 46 Q12 30 28 30 L252 30 Q268 30 268 46 L268 74 L12 74 Z" fill="url(#chrome)" />
      <rect x="12" y="74" width="256" height="72" fill="url(#leather)" />
      <path d="M12 146 L268 146 L268 152 Q268 166 254 166 L26 166 Q12 166 12 152 Z" fill="url(#chrome)" />
      <rect x="12" y="30" width="256" height="136" rx="16" fill="none" stroke="#6f6f6b" strokeWidth="1.5" />
      <line x1="12" y1="74" x2="268" y2="74" stroke="#8a8a86" />
      <line x1="12" y1="146" x2="268" y2="146" stroke="#8a8a86" />

      {/* viewfinder + rangefinder windows */}
      <rect x="28" y="42" width="44" height="22" rx="3" fill="url(#window)" stroke="#7d7d79" strokeWidth="1.5" />
      <path d="M32 46 L46 46 L36 60 L32 60 Z" fill="rgba(255,255,255,.25)" />
      <rect x="168" y="44" width="22" height="18" rx="3" fill="url(#window)" stroke="#7d7d79" strokeWidth="1.5" />
      <rect x="198" y="44" width="54" height="18" rx="2" fill="#efefec" stroke="#a5a5a1" />
      {range(9).map((i) => (
        <line key={i} x1={203 + i * 5.5} y1="47" x2={203 + i * 5.5} y2="59" stroke="#c8c8c4" strokeWidth="1.4" />
      ))}
      <text x="120" y="58" textAnchor="middle" fontFamily="Georgia, serif" fontSize="11" letterSpacing="3" fill="#6d6d69">35 MM</text>

      {/* lens: barrel, focus ring, glass */}
      <g transform="translate(120 112)">
        <circle r="50" fill="url(#chromeSide)" stroke="#7d7d79" strokeWidth="1.5" />
        <circle r="42" fill="#1a1918" />
        {range(36).map((i) => (
          <line key={i} x1="0" y1="-42" x2="0" y2={i % 3 ? -38 : -35} stroke="#d9d9d5" strokeWidth={i % 3 ? 0.8 : 1.4} transform={`rotate(${i * 10})`} />
        ))}
        <circle r="32" fill="url(#chrome)" stroke="#6f6f6b" />
        <circle r="26" fill="url(#glass)" stroke="#0a0a0a" strokeWidth="2" />
        <circle r="13" fill="none" stroke="rgba(140,160,220,.35)" strokeWidth="1.5" />
        <ellipse cx="-9" cy="-10" rx="7" ry="4.5" fill="rgba(255,255,255,.55)" transform="rotate(-35 -9 -10)" />
        <circle cx="10" cy="9" r="2.4" fill="rgba(255,255,255,.3)" />
      </g>

      {/* self-timer lever */}
      <path d="M190 96 L206 92 L208 100 L192 104 Z" fill="url(#chromeSide)" stroke="#7d7d79" />
      <circle cx="194" cy="100" r="5" fill="url(#chrome)" stroke="#7d7d79" />
    </svg>
  );
}
