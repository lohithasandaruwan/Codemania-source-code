export default function Mascot() {
  return (
    <svg viewBox="0 0 240 180" aria-hidden="true" className="mx-auto mt-13 w-full max-w-xs">
      <style>{`
        .eye { animation: blink 4s infinite; transform-box: fill-box; transform-origin: center; }
        @keyframes blink { 0%, 92%, 100% { transform: scaleY(1); } 96% { transform: scaleY(0.1); } }
        @media (prefers-reduced-motion: reduce) { .eye { animation: none; } }
      `}</style>
      <path d="M120 40V15" stroke="#64748b" strokeWidth="6" />
      <circle cx="120" cy="14" r="9" fill="#fbbf24" />
      <rect x="30" y="40" width="180" height="130" rx="36" fill="#1e293b" stroke="#64748b" strokeWidth="4" />
      <rect className="eye" x="70" y="75" width="30" height="42" rx="15" fill="#fbbf24" />
      <rect className="eye" x="140" y="75" width="30" height="42" rx="15" fill="#fbbf24" />
      <path d="M95 140q25 16 50 0" fill="none" stroke="#fbbf24" strokeWidth="6" strokeLinecap="round" />
    </svg>
  )
}