import { siApple } from "simple-icons";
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
        <linearGradient id="toolkit-ipad" x2="1" y2="1">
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

      {/* Cream notebook under the silver iPad mini */}
      <g transform="rotate(-7 57 108)" filter="url(#toolkit-item-shadow)">
        <rect x="12" y="40" width="86" height="117" rx="3" fill="#e0ded4" />
        <rect x="12" y="38" width="85" height="115" rx="3" fill="#faf8ef" />
        <path d="M28 86H66 M28 99H68 M28 112H68 M28 125H69 M28 138H68" stroke="#e6e4db" />
      </g>
      <g transform="translate(9 17) rotate(-8 105 93) scale(.81)" filter="url(#toolkit-item-shadow)">
        <rect x="50" y="29" width="115" height="123" rx="5" fill="#b8bfb8" />
        <rect x="49" y="26" width="115" height="122" rx="4" fill="url(#toolkit-ipad)" stroke="#e9ece3" />
        <circle cx="56" cy="33" r="2.6" fill="#333633" />
        <path d={siApple.path} transform="translate(99 78) scale(.58)" fill="#373b37" />
        <path d="M54 144H159" stroke="#fff" strokeOpacity=".65" />
      </g>

      {/* Pen rests diagonally on the exposed notebook */}
      <g transform="rotate(-23 29 121)">
        <rect x="26" y="86" width="5" height="63" rx="2.5" fill="url(#toolkit-pen)" />
        <path d="M31 91v13m-5 1h5m-5 38h5" stroke="#b9bcba" strokeWidth="1" />
        <path d="m27 148 1.5 4 1.5-4" fill="#494846" />
      </g>

      {/* Coiled cable with two earpieces and a phone plug */}
      <g filter="url(#toolkit-item-shadow)">
        <g fill="none" stroke="#eeeae1" strokeWidth="1.35" strokeLinecap="round">
          <path d="M190 84c-10-13-34-17-34-31 0-18 34-17 47-4 13 13 5 28-9 29-19 1-39-15-31-26 8-10 32-3 42 10 8 12-5 21-21 19-13-2-24-13-19-20 7-9 32 2 40 14 5 7 1 15-7 19" />
          <path d="M190 84c17-2 24-13 18-25-7-12-21-15-27-33m9 58c26-5 38-25 19-49" />
        </g>
        <g transform="translate(179 22) rotate(-35)">
          <rect x="-2" y="0" width="4" height="11" rx="2" fill="#f6f4ec" />
          <ellipse cx="-2" cy="0" rx="4" ry="3" fill="#fffdf5" />
          <ellipse cx="-4" cy="0" rx="1.1" ry="1.45" fill="#777873" />
        </g>
        <g transform="translate(207 31) rotate(-48)">
          <rect x="-2" y="0" width="4" height="10" rx="2" fill="#f6f4ec" />
          <ellipse cx="2" cy="0" rx="4" ry="3" fill="#fffdf5" />
          <ellipse cx="4" cy="0" rx="1.1" ry="1.45" fill="#777873" />
        </g>
        <g transform="translate(198 94) rotate(45)">
          <rect x="-2.4" width="4.8" height="8" rx="1.2" fill="#f6f4ec" />
          <rect x="-1.2" y="8" width="2.4" height="6.5" rx="1" fill="#b0afaa" />
          <path d="M-1.1 10h2.2m-2.2 2h2.2" stroke="#5e5e59" strokeWidth=".6" />
        </g>
      </g>

      {/* Short clear takeaway cup with a nearly flat lid */}
      <g transform="rotate(5 248 82)" filter="url(#toolkit-item-shadow)">
        <path d="M226 56h45l-6 49q-1 6-8 8h-17q-7-1-8-8z" fill="#f8f5e9" fillOpacity=".55" stroke="#f0ede3" strokeWidth=".8" />
        <path d="M228 62q22-5 41 0l-5 42q-1 6-7 7h-17q-6-1-7-7z" fill="url(#toolkit-coffee)" />
        <path d="M230 68q7-8 15-3t13 0l9 1-1 8q-8-2-14 2t-20-1z" fill="#ead8bb" fillOpacity=".46" />
        <path d="M231 77q6-6 11-3t4 9q-7 5-13 1m17-7q6-6 14-1l-1 8q-9 3-14-1" fill="#835b3c" fillOpacity=".27" />
        <path d="m254 36-6 25" stroke="#fbfaf3" strokeWidth="2.3" strokeLinecap="round" />
        <ellipse cx="248.5" cy="56" rx="22.5" ry="2.4" fill="#f8f5e9" fillOpacity=".64" stroke="#faf8ef" strokeWidth=".9" />
        <path d="M230 60l5 43m31-41-4 39" stroke="#fff" strokeOpacity=".38" strokeWidth="1.2" />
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
