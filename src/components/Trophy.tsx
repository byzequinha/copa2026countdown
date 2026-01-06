export default function Trophy() {
  return (
    <svg
      viewBox="0 0 200 240"
      className="trophy-svg"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Troféu estilizado"
    >
      <title>Troféu estilizado</title>
      <defs>
        <linearGradient id="cupGradA" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffecb3" />
          <stop offset="50%" stopColor="#ffd54f" />
          <stop offset="100%" stopColor="#ffb300" />
        </linearGradient>
        <linearGradient id="cupGradB" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffd54f" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#ff8f00" stopOpacity="0.9" />
        </linearGradient>
        <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#000" floodOpacity="0.12" />
        </filter>
      </defs>

      <g filter="url(#softShadow)">
        {/* Base */}
        <rect x="44" y="170" width="112" height="18" rx="6" fill="url(#cupGradB)" />

        {/* Stem */}
        <path d="M90 168 L110 168 L115 140 L85 140 Z" fill="#b07c00" opacity="0.85" />

        {/* Cup body */}
        <path
          d="M50 84 Q60 40 100 40 Q140 40 150 84 Q150 110 120 128 Q110 136 100 136 Q90 136 80 128 Q50 110 50 84 Z"
          fill="url(#cupGradA)"
          stroke="#d49b00"
          strokeWidth="2"
        />

        {/* Handles (abstract curved shapes) */}
        <path d="M46 92 C30 92 28 110 46 118" fill="none" stroke="#d49b00" strokeWidth="4" strokeLinecap="round" />
        <path d="M154 92 C170 92 172 110 154 118" fill="none" stroke="#d49b00" strokeWidth="4" strokeLinecap="round" />

        {/* Decorative star emblem (generic, original) */}
        <g transform="translate(100,86)">
          <polygon points="0,-14 3,-4 13,-4 5,2 8,12 0,6 -8,12 -5,2 -13,-4 -3,-4" fill="#fff8e1" opacity="0.95" />
          <circle cx="0" cy="-2" r="2" fill="#ffb300" />
        </g>
      </g>
    </svg>
  );
}
