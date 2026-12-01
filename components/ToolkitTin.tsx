import AppIcon, { type AppId } from "@/components/AppIcon";

// An open mint tin: app icons in the lid, desk essentials in the base.
// The lid swings open when the tin scrolls into view (`.in` is added by <Reveal />).

function BaseItems() {
  return (
    <svg viewBox="0 0 300 168" aria-hidden="true" className="tin-items">
      <defs>
        <linearGradient id="toolkit-coffee" x2="0" y2="1">
          <stop stopColor="#efe3cb" />
          <stop offset=".28" stopColor="#c3a17b" />
          <stop offset=".68" stopColor="#a16e45" />
          <stop offset="1" stopColor="#795033" />
        </linearGradient>
        <linearGradient id="toolkit-laptop" x2="1" y2="1">
          <stop stopColor="#f5f5ec" />
          <stop offset="1" stopColor="#d7dcd4" />
        </linearGradient>
        <linearGradient id="toolkit-pen">
          <stop stopColor="#121417" />
          <stop offset=".45" stopColor="#666a6c" />
          <stop offset="1" stopColor="#25282a" />
        </linearGradient>
        <filter id="toolkit-item-shadow" x="-20%" y="-20%" width="140%" height="155%">
          <feDropShadow dx="1" dy="2" stdDeviation="2" floodColor="#28231a" floodOpacity=".28" />
        </filter>
      </defs>

      {/* Cream notebook under the closed silver laptop */}
      <g transform="rotate(-7 57 108)" filter="url(#toolkit-item-shadow)">
        <rect x="12" y="40" width="86" height="117" rx="3" fill="#e0ded4" />
        <rect x="12" y="38" width="85" height="115" rx="3" fill="#faf8ef" />
        <path d="M28 86H66 M28 99H68 M28 112H68 M28 125H69 M28 138H68" stroke="#e6e4db" />
      </g>
      <g transform="rotate(-8 105 93)" filter="url(#toolkit-item-shadow)">
        <rect x="50" y="29" width="115" height="123" rx="5" fill="#b8bfb8" />
        <rect x="49" y="26" width="115" height="122" rx="4" fill="url(#toolkit-laptop)" stroke="#e9ece3" />
        <circle cx="56" cy="33" r="2.6" fill="#333633" />
        <path d="M106 86c-2-3-5-1-5 2s2 6 4 6c1 0 1-1 2-1s2 1 3 0c1-1 2-3 2-4-3-1-3-4-1-5-2-1-3 1-5 2zm1-1c0-2 1-4 3-4 0 2-1 3-3 4z" fill="#373b37" />
        <path d="M54 144H159" stroke="#fff" strokeOpacity=".65" />
      </g>

      {/* Pen rests diagonally on the exposed notebook */}
      <g transform="rotate(-23 29 121)">
        <rect x="26" y="86" width="5" height="63" rx="2.5" fill="url(#toolkit-pen)" />
        <path d="M31 91v13m-5 1h5m-5 38h5" stroke="#b9bcba" strokeWidth="1" />
        <path d="m27 148 1.5 4 1.5-4" fill="#494846" />
      </g>

      {/* Coiled white wired earbuds */}
      <g fill="none" stroke="#eeeae1" strokeWidth="1.35" filter="url(#toolkit-item-shadow)">
        <path d="M204 19c15 7 22 21 14 30-9 10-38 2-41-10-5-16 24-19 38-5 14 13 5 27-12 30-18 3-38-10-38-23 0-17 30-19 46-4 16 16 4 33-14 33-17 0-33-12-32-23 1-16 24-13 40-4 14 8 20 22 15 38" />
        <path d="M222 31c13 11 17 26 6 35-11 8-29 7-36 14" />
        <path d="m203 19-6-6m25 18-6-7" stroke="#fbf9f1" strokeWidth="4" strokeLinecap="round" />
      </g>

      {/* Iced coffee in the reference's clear cup and straw */}
      <g transform="rotate(5 247 83)" filter="url(#toolkit-item-shadow)">
        <path d="M228 53h42l-5 53q-1 8-8 9h-16q-7-1-8-8z" fill="#f7f6ef" fillOpacity=".6" />
        <path d="M230 63h38l-5 43q-1 6-7 7h-14q-6-1-7-7z" fill="url(#toolkit-coffee)" />
        <path d="M235 70l6-2 4 5-5 5zm16-1 7-2 4 6-7 4zm-8 12 7-2 4 6-7 4z" fill="#f8e9d1" fillOpacity=".63" />
        <path d="m253 34-3 46" stroke="#f9f6ed" strokeWidth="2.7" strokeLinecap="round" />
        <ellipse cx="249" cy="54" rx="21" ry="3" fill="#fff" fillOpacity=".56" stroke="#f4f0e7" />
        <path d="M232 59l5 46" stroke="#fff" strokeOpacity=".42" strokeWidth="1.5" />
      </g>

      {/* Dark wire glasses across the front-right edge */}
      <g fill="none" stroke="#33272a" strokeWidth="2.1" strokeLinecap="round">
        <path d="M174 132q5-9 22-8 14 1 16 10-1 13-14 16-17 3-23-8-2-5-1-10zm48 1q3-9 18-10 17 0 20 8 0 14-14 17-15 3-22-7-2-3-2-8z" />
        <path d="M212 135q5-5 10 0m-47-1 75 7m10-9 7-4" />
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
