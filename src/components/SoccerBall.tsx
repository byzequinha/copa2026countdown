export default function SoccerBall() {
  return (
    <div className="soccer-ball-container">
      <svg
        viewBox="0 0 100 100"
        className="soccer-ball"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="ballGradient" cx="30%" cy="30%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="50%" stopColor="#f0f0f0" />
            <stop offset="100%" stopColor="#d0d0d0" />
          </radialGradient>
          <filter id="ballShadow">
            <feGaussianBlur in="SourceAlpha" stdDeviation="2" />
            <feOffset dx="2" dy="2" result="offsetblur" />
            <feMerge>
              <feMergeNode in="offsetblur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Bola base */}
        <circle cx="50" cy="50" r="40" fill="url(#ballGradient)" filter="url(#ballShadow)" />

        {/* Pentágonos pretos */}
        <polygon points="50,15 60,25 55,38 45,38 40,25" fill="#1a1a1a" />
        <polygon points="28,30 20,40 25,52 38,50 38,38" fill="#1a1a1a" />
        <polygon points="72,30 80,40 75,52 62,50 62,38" fill="#1a1a1a" />
        <polygon points="35,60 30,72 40,80 50,75 45,62" fill="#1a1a1a" />
        <polygon points="65,60 70,72 60,80 50,75 55,62" fill="#1a1a1a" />

        {/* Destaques brancos */}
        <circle cx="35" cy="25" r="2" fill="#ffffff" opacity="0.6" />
        <circle cx="50" cy="30" r="1.5" fill="#ffffff" opacity="0.8" />
      </svg>
    </div>
  );
}
