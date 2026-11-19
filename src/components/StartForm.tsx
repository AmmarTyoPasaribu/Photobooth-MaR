"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { createHostKey, parseRoomMode, saveHostKey, saveRoomMode, type RoomMode } from "@/lib/host";
import { normalizeRoomCode } from "@/lib/room";
import { DEFAULT_CAPACITY, MAX_CAPACITY, MIN_CAPACITY, parseCapacity } from "@/lib/types";

const SIZES = Array.from({ length: MAX_CAPACITY - MIN_CAPACITY + 1 }, (_, i) => MIN_CAPACITY + i);

const MODES: { value: RoomMode; label: string; hint: string }[] = [
  { value: "all", label: "Semua orang", hint: "Semua bisa mengatur dan memulai foto." },
  { value: "host", label: "Hanya aku", hint: "Hanya kamu yang mengatur dan memulai." },
];

export function StartForm() {
  const router = useRouter();
  const [people, setPeople] = useState(DEFAULT_CAPACITY);
  const [mode, setMode] = useState<RoomMode>("all");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createRoom = async () => {
    setBusy(true);
    setError(null);
    try {
      // Room id diturunkan dari public key host; private key disimpan di browser ini.
      const { roomId, privateJwk } = await createHostKey();
      saveHostKey(roomId, privateJwk);
      saveRoomMode(roomId, mode);
      router.push(`/room/${roomId}?n=${people}&m=${mode}`);
    } catch {
      setError("Browser ini tidak bisa membuat kunci room. Buka lewat HTTPS atau localhost, lalu coba lagi.");
      setBusy(false);
    }
  };

  const joinRoom = (event: FormEvent) => {
    event.preventDefault();
    const normalized = normalizeRoomCode(code);
    if (!normalized) return;
    setBusy(true);
    // Kalau yang ditempel tautan lengkap, kapasitasnya ikut dibawa. Kode saja: ikut kapasitas room.
    const n = parseCapacity(code.match(/[?&]n=(\d+)/)?.[1]);
    const m = parseRoomMode(code.match(/[?&]m=(\w+)/)?.[1]);
    const query = [n ? `n=${n}` : "", m ? `m=${m}` : ""].filter(Boolean).join("&");
    router.push(`/room/${normalized}${query ? `?${query}` : ""}`);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3" role="group" aria-labelledby="people-label">
        <div className="flex items-baseline justify-between gap-3">
          <span id="people-label" className="text-sm font-bold text-paper">
            Berapa orang?
          </span>
          <span className="text-xs text-paper/60">
            {people === 1 ? "Foto sendiri, tanpa menunggu." : `Kamu dan ${people - 1} teman`}
          </span>
        </div>
        <div className="grid grid-cols-8 gap-1.5 sm:gap-2">
          {SIZES.map((n) => (
            <button
              key={n}
              type="button"
              aria-pressed={people === n}
              aria-label={`${n} orang`}
              onClick={() => setPeople(n)}
              className="chip aspect-square min-h-0 rounded-xl p-0 font-display text-xl font-black sm:text-2xl"
            >
              {n}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3" role="radiogroup" aria-labelledby="mode-label">
        <span id="mode-label" className="text-sm font-bold text-paper">
          Siapa yang boleh mengatur?
        </span>
        <div className="grid grid-cols-2 gap-2">
          {MODES.map((o) => (
            <button
              key={o.value}
              type="button"
              role="radio"
              aria-checked={mode === o.value}
              aria-label={o.label}
              onClick={() => setMode(o.value)}
              className="tile-option items-start gap-1 px-3.5 py-3 text-left aria-checked:border-flash aria-checked:bg-flash/12 aria-checked:shadow-[0_0_0_3px_rgb(255_198_69/0.18)]"
            >
              <span className="flex items-center gap-2 text-sm font-extrabold text-paper">
                <span
                  className={`grid h-4 w-4 place-items-center rounded-full border-2 ${mode === o.value ? "border-flash" : "border-paper/40"}`}
                  aria-hidden="true"
                >
                  {mode === o.value && <span className="h-2 w-2 rounded-full bg-flash" />}
                </span>
                {o.label}
              </span>
              <span className="text-[0.72rem] font-medium leading-snug text-paper/65">{o.hint}</span>
            </button>
          ))}
        </div>
      </div>

      <button type="button" onClick={createRoom} disabled={busy} className="btn-gold min-h-14 w-full px-8 text-lg">
        {busy ? "Menyiapkan booth…" : "Buat room baru"}
        {!busy && (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        )}
      </button>
      {error && (
        <p role="alert" className="-mt-3 text-sm text-alert">
          {error}
        </p>
      )}

      <div className="flex items-center gap-3 text-xs font-medium text-paper/50">
        <span className="h-px flex-1 bg-paper/15" />
        atau masuk ke room teman
        <span className="h-px flex-1 bg-paper/15" />
      </div>

      <form onSubmit={joinRoom} className="flex gap-2">
        <label htmlFor="room-code" className="sr-only">
          Kode atau tautan room
        </label>
        <input
          id="room-code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Tempel kode atau tautan"
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          className="min-w-0 flex-1 rounded-full border-[1.5px] border-paper/25 bg-ink/40 px-5 py-3 text-base text-paper placeholder:text-paper/40 focus:border-flash focus:outline-none"
        />
        <button type="submit" disabled={busy || !normalizeRoomCode(code)} className="btn-ghost px-6 py-3">
          Masuk
        </button>
      </form>
    </div>
  );
}
