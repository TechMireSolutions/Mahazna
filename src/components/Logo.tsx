export default function Logo({
  className = "h-11",
  inverted = false,
}: {
  className?: string;
  inverted?: boolean;
}) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <svg viewBox="0 0 48 48" className="h-10 w-10 shrink-0" aria-hidden>
        <rect
          x="1.5"
          y="1.5"
          width="45"
          height="45"
          rx="8"
          fill={inverted ? "#1B1A18" : "#111111"}
          stroke="#C9972C"
          strokeWidth="2"
        />
        <path
          d="M11 34V14l13 13 13-13v20"
          fill="none"
          stroke="#C9972C"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M17 34h14"
          stroke="#C9972C"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.7"
        />
      </svg>
      <span className="leading-tight text-left">
        <span
          className={`block font-display text-lg font-bold tracking-tight ${
            inverted ? "text-cream" : "text-ink"
          }`}
        >
          Mahazna
        </span>
        <span
          className={`block text-[11px] font-semibold uppercase tracking-[0.18em] ${
            inverted ? "text-gold" : "text-gold-dark"
          }`}
        >
          International
        </span>
      </span>
    </span>
  );
}
