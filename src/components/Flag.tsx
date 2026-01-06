interface FlagProps {
  country:
    | 'usa'
    | 'mexico'
    | 'canada'
    | 'brazil'
    | 'argentina'
    | 'germany'
    | 'france'
    | 'england'
    | 'spain'
    | 'netherlands'
    | 'portugal'
    | 'italy'
    | 'uruguay'
    | 'belgium'
    | 'switzerland'
    | 'japan';
}

export default function Flag({ country }: FlagProps) {
  const flags: Record<string, JSX.Element> = {
    usa: (
      <svg viewBox="0 0 60 40" className="flag-svg" aria-hidden="true">
        <rect width="60" height="40" fill="#b22234" />
        {[0, 2, 4, 6, 8].map((i) => (
          <rect key={i} y={i * 4} width="60" height="2" fill="#fff" />
        ))}
        <rect width="24" height="17" fill="#3c5aa6" />
      </svg>
    ),
    mexico: (
      <svg viewBox="0 0 60 40" className="flag-svg" aria-hidden="true">
        <rect width="20" height="40" fill="#006847" />
        <rect x="20" width="20" height="40" fill="#fff" />
        <rect x="40" width="20" height="40" fill="#ce1126" />
      </svg>
    ),
    canada: (
      <svg viewBox="0 0 60 40" className="flag-svg" aria-hidden="true">
        <rect width="60" height="40" fill="#fff" />
        <rect width="12" height="40" fill="#ff0000" />
        <rect x="48" width="12" height="40" fill="#ff0000" />
      </svg>
    ),
    brazil: (
      <svg viewBox="0 0 60 40" className="flag-svg" aria-hidden="true">
        <rect width="60" height="40" fill="#009b3a" />
        <polygon points="30,6 46,20 30,34 14,20" fill="#ffdf00" />
        <circle cx="30" cy="20" r="6" fill="#002776" />
      </svg>
    ),
    argentina: (
      <svg viewBox="0 0 60 40" className="flag-svg" aria-hidden="true">
        <rect width="60" height="40" fill="#74acdf" />
        <rect y="12" width="60" height="16" fill="#fff" />
        <circle cx="30" cy="20" r="4" fill="#f7d24a" />
      </svg>
    ),
    germany: (
      <svg viewBox="0 0 60 40" className="flag-svg" aria-hidden="true">
        <rect width="60" height="13.33" y="0" fill="#000" />
        <rect width="60" height="13.33" y="13.33" fill="#dd0000" />
        <rect width="60" height="13.33" y="26.66" fill="#ffce00" />
      </svg>
    ),
    france: (
      <svg viewBox="0 0 60 40" className="flag-svg" aria-hidden="true">
        <rect width="20" height="40" fill="#0055a4" />
        <rect x="20" width="20" height="40" fill="#fff" />
        <rect x="40" width="20" height="40" fill="#ef4135" />
      </svg>
    ),
    england: (
      <svg viewBox="0 0 60 40" className="flag-svg" aria-hidden="true">
        <rect width="60" height="40" fill="#fff" />
        <rect x="27" width="6" height="40" fill="#c8102e" />
        <rect y="17" width="60" height="6" fill="#c8102e" />
      </svg>
    ),
    spain: (
      <svg viewBox="0 0 60 40" className="flag-svg" aria-hidden="true">
        <rect width="60" height="40" fill="#aa151b" />
        <rect y="10" width="60" height="20" fill="#f1bf00" />
      </svg>
    ),
    netherlands: (
      <svg viewBox="0 0 60 40" className="flag-svg" aria-hidden="true">
        <rect width="60" height="13.33" y="0" fill="#ae1c28" />
        <rect width="60" height="13.33" y="13.33" fill="#fff" />
        <rect width="60" height="13.33" y="26.66" fill="#21468b" />
      </svg>
    ),
    portugal: (
      <svg viewBox="0 0 60 40" className="flag-svg" aria-hidden="true">
        <rect width="26" height="40" fill="#006600" />
        <rect x="26" width="34" height="40" fill="#d00027" />
      </svg>
    ),
    italy: (
      <svg viewBox="0 0 60 40" className="flag-svg" aria-hidden="true">
        <rect width="20" height="40" fill="#009246" />
        <rect x="20" width="20" height="40" fill="#fff" />
        <rect x="40" width="20" height="40" fill="#ce2b37" />
      </svg>
    ),
    uruguay: (
      <svg viewBox="0 0 60 40" className="flag-svg" aria-hidden="true">
        <rect width="60" height="40" fill="#fff" />
        <rect width="60" height="6" y="0" fill="#56a0d3" />
        <rect width="60" height="6" y="6" fill="#fff" />
        <rect width="60" height="6" y="12" fill="#56a0d3" />
      </svg>
    ),
    belgium: (
      <svg viewBox="0 0 60 40" className="flag-svg" aria-hidden="true">
        <rect width="20" height="40" fill="#000" />
        <rect x="20" width="20" height="40" fill="#fdd201" />
        <rect x="40" width="20" height="40" fill="#e31b23" />
      </svg>
    ),
    switzerland: (
      <svg viewBox="0 0 60 40" className="flag-svg" aria-hidden="true">
        <rect width="60" height="40" fill="#ff0000" />
        <rect x="24" y="10" width="12" height="20" fill="#fff" />
        <rect x="20" y="16" width="20" height="8" fill="#fff" />
      </svg>
    ),
    japan: (
      <svg viewBox="0 0 60 40" className="flag-svg" aria-hidden="true">
        <rect width="60" height="40" fill="#fff" />
        <circle cx="30" cy="20" r="8" fill="#bc002d" />
      </svg>
    ),
  };

  return <div className="flag-container">{flags[country] ?? <div className="flag-fallback" />}</div>;
}
