import { CRESCENT_PATH } from "./Logo";

// The product jar, drawn in SVG so there are no image files to load.
// `id` keeps gradient ids unique when the jar appears more than once on a page.
export function ProductArt({ id, className = "" }: { id: string; className?: string }) {
  const ref = (name: string) => `${id}-${name}`;
  const url = (name: string) => `url(#${ref(name)})`;

  return (
    <svg viewBox="0 0 320 420" role="img" aria-label="Evenfall Night Recovery jar" className={className}>
      <defs>
        <linearGradient id={ref("body")} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#06060b" />
          <stop offset="0.32" stopColor="#1b1931" />
          <stop offset="0.55" stopColor="#272444" />
          <stop offset="1" stopColor="#05050a" />
        </linearGradient>
        <linearGradient id={ref("lid")} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#0b0b11" />
          <stop offset="0.42" stopColor="#3b3858" />
          <stop offset="0.62" stopColor="#2a2841" />
          <stop offset="1" stopColor="#08080d" />
        </linearGradient>
        <linearGradient id={ref("label")} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#8b7cff" stopOpacity="0.3" />
          <stop offset="1" stopColor="#8b7cff" stopOpacity="0.04" />
        </linearGradient>
        <linearGradient id={ref("shine")} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.16" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={ref("moon")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#f3e2b3" stopOpacity="0.5" />
          <stop offset="1" stopColor="#f3e2b3" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="160" cy="404" rx="118" ry="12" fill="#000" opacity="0.7" />

      {/* Jar body */}
      <rect x="44" y="96" width="232" height="306" rx="30" fill={url("body")} />
      <rect
        x="44.5"
        y="96.5"
        width="231"
        height="305"
        rx="29.5"
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.08"
      />

      {/* Label */}
      <rect x="44" y="166" width="232" height="180" fill={url("label")} />
      <line x1="44" x2="276" y1="166" y2="166" stroke="#c4bbff" strokeOpacity="0.35" />
      <line x1="44" x2="276" y1="346" y2="346" stroke="#c4bbff" strokeOpacity="0.2" />
      <circle cx="160" cy="220" r="40" fill={url("moon")} />
      <path d={CRESCENT_PATH} transform="translate(139 199) scale(1.75)" fill="#f3e2b3" />
      <text
        x="164"
        y="286"
        textAnchor="middle"
        fill="#ffffff"
        fontSize="25"
        fontWeight="600"
        letterSpacing="8"
      >
        EVENFALL
      </text>
      <text x="162" y="308" textAnchor="middle" fill="#c4bbff" fontSize="10" letterSpacing="4">
        NIGHT RECOVERY
      </text>
      <text x="161" y="330" textAnchor="middle" fill="#8f8aa8" fontSize="8.5" letterSpacing="2.5">
        30 SERVINGS · WILD BERRY
      </text>

      {/* Lid */}
      <rect x="56" y="52" width="208" height="56" rx="14" fill={url("lid")} />
      <g stroke="#ffffff" strokeOpacity="0.07">
        {Array.from({ length: 25 }, (_, i) => (
          <line key={i} x1={68 + i * 7.6} x2={68 + i * 7.6} y1="58" y2="102" />
        ))}
      </g>

      {/* Highlights */}
      <rect x="78" y="100" width="34" height="298" rx="17" fill={url("shine")} />
      <rect x="72" y="56" width="26" height="48" rx="10" fill={url("shine")} />
    </svg>
  );
}
