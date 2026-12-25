/** Logo (kamera emas bertulisan MaR, sama dengan app/icon.svg) dan nama aplikasi. */
export function Brand({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 font-display font-black tracking-wide ${className}`}>
      <svg viewBox="44 54 424 360" className="h-[1.7em] w-[2em] shrink-0 drop-shadow-[0_0_10px_rgb(255_198_69/0.55)]" aria-hidden="true">
        <defs>
          <linearGradient id="brand-gold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffe08a" />
            <stop offset="1" stopColor="#f0a91f" />
          </linearGradient>
        </defs>
        <rect x="88" y="136" width="64" height="50" rx="16" fill="#f0a91f" />
        <path d="M196 170l18-44a26 26 0 0 1 24-16h40a26 26 0 0 1 24 16l18 44z" fill="#ffe08a" />
        <rect x="52" y="160" width="408" height="246" rx="60" fill="url(#brand-gold)" />
        <path d="M404 62l13 35 35 13-35 13-13 35-13-35-35-13 35-13z" fill="#fff2c2" />
        <g fill="none" stroke="#1f0a12" strokeWidth="28" strokeLinecap="round" strokeLinejoin="round">
          <path d="M92 338V230l36 56 36-56v108" />
          <path d="M326 238v100" />
          <path d="M368 338V230h24a31 31 0 0 1 0 62h-24M392 292l30 46" />
        </g>
        <circle cx="256" cy="284" r="70" fill="#1f0a12" />
        <circle cx="256" cy="284" r="42" fill="#fff4e4" />
        <circle cx="240" cy="268" r="14" fill="#1f0a12" />
      </svg>
      <span>
        Fotbar Bareng <span className="text-gold">MaR</span>
      </span>
    </span>
  );
}
