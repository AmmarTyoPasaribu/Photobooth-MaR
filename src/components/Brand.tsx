/** Logo (kamera emas dengan kilatan) dan nama aplikasi. */
export function Brand({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 font-display font-black tracking-wide ${className}`}>
      <svg viewBox="0 0 36 32" className="h-[1.2em] w-[1.35em] drop-shadow-[0_0_10px_rgb(255_198_69/0.55)]" aria-hidden="true">
        <defs>
          <linearGradient id="brand-gold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffe08a" />
            <stop offset="1" stopColor="#f0a91f" />
          </linearGradient>
        </defs>
        <rect x="2" y="8" width="28" height="20" rx="6" fill="url(#brand-gold)" />
        <rect x="9" y="4.5" width="9" height="5" rx="2" fill="url(#brand-gold)" />
        <circle cx="16" cy="18" r="6.6" fill="#1f0a12" />
        <circle cx="16" cy="18" r="3.4" fill="#fff4e4" />
        <circle cx="14.6" cy="16.6" r="1.1" fill="#1f0a12" />
        <path d="M31.5 1.5l.9 2.4 2.4.9-2.4.9-.9 2.4-.9-2.4-2.4-.9 2.4-.9z" fill="#fff2c2" />
      </svg>
      <span>
        Fotbar Bareng <span className="text-gold">MaR</span>
      </span>
    </span>
  );
}
