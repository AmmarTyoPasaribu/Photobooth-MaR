"use client";

import { useEffect, useState } from "react";
import { FRAME_LIST } from "@/lib/frames";
import { renderStrip, stripLayout } from "@/lib/strip";

type Props = {
  people: number;
  shots: number;
  caption: string;
  value: string;
  disabled?: boolean;
  onChange: (frameId: string) => void;
};

/** Sisi terpanjang thumbnail (px). Ditampilkan setengahnya supaya tajam di layar retina. */
const THUMB_SIDE = 192;

/**
 * Pemilih bingkai dengan thumbnail asli: hasil `renderStrip` berisi kotak kosong,
 * sesuai jumlah orang dan jumlah jepretan saat ini.
 */
export function FramePicker({ people, shots, caption, value, disabled, onChange }: Props) {
  const [thumbs, setThumbs] = useState<Record<string, string>>({});

  useEffect(() => {
    let cancelled = false;
    const timer = setTimeout(async () => {
      const entries = await Promise.all(
        FRAME_LIST.map(async (frame) => {
          const base = stripLayout(people, shots, frame);
          const scale = THUMB_SIDE / Math.max(base.width, base.height);
          try {
            const canvas = await renderStrip({
              people,
              shots,
              photos: [],
              frame: frame.id,
              filter: "none",
              caption,
              scale,
            });
            return [frame.id, canvas.toDataURL("image/png")] as const;
          } catch {
            return [frame.id, ""] as const;
          }
        }),
      );
      if (!cancelled) setThumbs(Object.fromEntries(entries));
    }, 200);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [people, shots, caption]);

  return (
    <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-3">
      {FRAME_LIST.map((frame) => (
        <button
          key={frame.id}
          type="button"
          aria-pressed={value === frame.id}
          disabled={disabled}
          onClick={() => onChange(frame.id)}
          aria-label={frame.label}
          className="tile-option"
        >
          <span className="grid h-24 w-full place-items-center">
            {thumbs[frame.id] ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={thumbs[frame.id]} alt="" className="max-h-24 max-w-24 shadow-md" />
            ) : (
              <span className="block h-20 w-14 shadow-md" style={{ backgroundColor: frame.bg }} />
            )}
          </span>
          <span>
            {frame.label}
          </span>
        </button>
      ))}
    </div>
  );
}
