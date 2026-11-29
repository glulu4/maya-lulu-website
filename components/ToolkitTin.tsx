import AppIcon, { type AppId } from "@/components/AppIcon";

// An open mint tin: app icons in the lid, desk essentials in the base.
// The lid swings open when the tin scrolls into view (`.in` is added by <Reveal />).

function BaseItems() {
  return (
    <svg viewBox="0 0 300 150" aria-hidden="true" className="tin-items">
      <defs>
        <linearGradient id="matcha" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f4f7ea" />
          <stop offset=".35" stopColor="#cfe3a3" />
          <stop offset="1" stopColor="#8fbf4f" />
        </linearGradient>
        <linearGradient id="tablet" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#e4e4e2" />
        </linearGradient>
      </defs>

      {/* notebook */}
      <g transform="rotate(-6 70 75)">
        <rect x="18" y="22" width="92" height="112" rx="3" fill="#fbfaf6" stroke="#d8d5cc" />
        {[44, 56, 68, 80, 92, 104].map((y) => (
          <line key={y} x1="30" y1={y} x2="100" y2={y} stroke="#dfe5ee" strokeWidth="1" />
        ))}
        <rect x="18" y="22" width="8" height="112" fill="#efece4" />
      </g>

      {/* tablet */}
      <g transform="rotate(4 140 75)">
        <rect x="92" y="18" width="92" height="120" rx="9" fill="url(#tablet)" stroke="#cfcfcb" />
        <circle cx="138" cy="78" r="6" fill="#d9d9d6" />
        <circle cx="112" cy="30" r="3" fill="#c9c9c6" />
      </g>

      {/* earbud cable */}
      <path d="M190 40 C210 20 238 30 230 52 C224 70 200 64 206 86 C210 100 232 98 240 110" fill="none" stroke="#f7f7f5" strokeWidth="2.4" />
      <path d="M190 40 C210 20 238 30 230 52 C224 70 200 64 206 86 C210 100 232 98 240 110" fill="none" stroke="#cfcfcb" strokeWidth=".6" />

      {/* iced matcha */}
      <g>
        <path d="M232 18 L272 18 L266 98 L238 98 Z" fill="url(#matcha)" stroke="rgba(255,255,255,.9)" strokeWidth="1.5" />
        <rect x="240" y="40" width="10" height="9" rx="2" fill="rgba(255,255,255,.7)" transform="rotate(12 245 44)" />
        <rect x="254" y="58" width="9" height="9" rx="2" fill="rgba(255,255,255,.6)" transform="rotate(-18 258 62)" />
        <line x1="258" y1="4" x2="252" y2="70" stroke="#f2f2ef" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="252" cy="18" rx="20" ry="3" fill="rgba(255,255,255,.55)" />
      </g>

      {/* glasses */}
      <g fill="none" stroke="#6b5048" strokeWidth="2.2">
        <rect x="166" y="112" width="40" height="26" rx="12" />
        <rect x="216" y="112" width="40" height="26" rx="12" />
        <path d="M206 122 Q211 117 216 122" />
        <path d="M166 120 L150 116 M256 120 L272 116" />
      </g>
    </svg>
  );
}

export default function ToolkitTin({ apps }: { apps: readonly AppId[] }) {
  return (
    <div className="tin" data-reveal>
      <div className="tin-lid">
        <div className="lid-face lid-inside">
          <div className="tray app-grid">
            {apps.map((id) => <AppIcon key={id} id={id} />)}
          </div>
        </div>
        <div className="lid-face lid-outside">
          <span>curiously</span>
          <strong>Creative</strong>
          <span>mints</span>
        </div>
      </div>
      <div className="tin-base">
        <div className="tray">
          <BaseItems />
        </div>
      </div>
    </div>
  );
}
