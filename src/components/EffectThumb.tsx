"use client";

import { useEffect, useRef } from "react";
import { drawFaceEffect, isEffect } from "@/lib/face-effects";
import type { PxFace } from "@/lib/face-math";

/** Ukuran gambar thumbnail dalam satuan canvas (ditampilkan lebih kecil supaya tajam di layar retina). */
const SIZE = 128;

/** Wajah kartun tetap, dengan titik-titik yang sama seperti hasil deteksi wajah sungguhan. */
const FACE: PxFace = {
  t: [64, 46],
  c: [64, 102],
  l: [38, 74],
  r: [90, 74],
  n: [64, 79],
  m: [64, 89],
  e: [64, 69],
  open: 0.06,
};

function drawCartoon(ctx: CanvasRenderingContext2D) {
  // bahu dan baju
  ctx.fillStyle = "#7c5cff";
  ctx.beginPath();
  ctx.moveTo(18, SIZE);
  ctx.bezierCurveTo(22, 112, 40, 104, 64, 104);
  ctx.bezierCurveTo(88, 104, 106, 112, 110, SIZE);
  ctx.closePath();
  ctx.fill();
  // leher dan kepala
  ctx.fillStyle = "#e8b48c";
  ctx.fillRect(57, 96, 14, 12);
  ctx.fillStyle = "#f2c6a0";
  ctx.beginPath();
  ctx.ellipse(64, 74, 26, 29, 0, 0, Math.PI * 2);
  ctx.fill();
  // rambut tipis
  ctx.fillStyle = "#3a2418";
  ctx.beginPath();
  ctx.moveTo(38, 70);
  ctx.bezierCurveTo(38, 46, 52, 43, 64, 43);
  ctx.bezierCurveTo(76, 43, 90, 46, 90, 70);
  ctx.bezierCurveTo(84, 58, 76, 54, 64, 54);
  ctx.bezierCurveTo(52, 54, 44, 58, 38, 70);
  ctx.fill();
  // pipi, mata, senyum
  ctx.fillStyle = "rgb(255 122 138 / 0.35)";
  ctx.beginPath();
  ctx.arc(50, 82, 4.5, 0, Math.PI * 2);
  ctx.arc(78, 82, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#2a1633";
  ctx.beginPath();
  ctx.arc(55, 69, 2.6, 0, Math.PI * 2);
  ctx.arc(73, 69, 2.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#2a1633";
  ctx.lineWidth = 2.4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(56, 87);
  ctx.quadraticCurveTo(64, 94, 72, 87);
  ctx.stroke();
}

/** Pratinjau efek wajah: wajah kartun dengan efek yang digambar oleh kode yang sama seperti di foto. */
export function EffectThumb({ id, className = "" }: { id: string; className?: string }) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, SIZE, SIZE);
    const bg = ctx.createRadialGradient(64, 60, 10, 64, 64, 80);
    bg.addColorStop(0, "#ffe3b0");
    bg.addColorStop(1, "#f7b98a");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, SIZE, SIZE);
    drawCartoon(ctx);
    if (isEffect(id)) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, SIZE, SIZE);
      ctx.clip();
      drawFaceEffect(ctx, id, FACE);
      ctx.restore();
    }
  }, [id]);

  return <canvas ref={ref} width={SIZE} height={SIZE} className={className} aria-hidden="true" />;
}
