import type { CSSProperties, ReactNode } from "react";

/**
 * Bingkai lampu marquee ala bilik foto: deretan bohlam di tepi yang berkedip bergantian.
 * Bohlam digambar sebagai garis putus-putus bulat pada SVG, jadi jaraknya rata di ukuran apa pun.
 * Beri isi padding minimal 14px supaya bohlam tidak menimpa konten.
 */
export function Marquee({
  className = "",
  style,
  radius = 18,
  children,
}: {
  className?: string;
  style?: CSSProperties;
  radius?: number;
  children: ReactNode;
}) {
  return (
    <div className={`relative ${className}`} style={style}>
      {children}
      <svg className="marquee-bulbs" aria-hidden="true">
        <rect className="glow" width="100%" height="100%" rx={radius} />
        <rect className="bulb-a" width="100%" height="100%" rx={radius} />
        <rect className="bulb-b" width="100%" height="100%" rx={radius} />
      </svg>
    </div>
  );
}
