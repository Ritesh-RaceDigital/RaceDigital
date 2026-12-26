import { useEffect, useRef } from "react";

// Half the width and half the height of one tile on screen, in CSS pixels.
const TW = 25;
const TH = 12.5;
const REACH = 210; // how far around the pointer the ground rises
const LIFT = 84;

type Pillar = { x: number; y: number; depth: number; rest: number; h: number };

/** Resting shape of the ground: one tall peak in the middle and low hills to the sides. */
function ground(u: number, v: number) {
  const hill = (cu: number, cv: number, su: number, sv: number) =>
    Math.exp(-((u - cu) ** 2 / su + (v - cv) ** 2 / sv));
  return (
    4 +
    168 * hill(0, 0.42, 0.011, 0.022) +
    46 * hill(0.12, 0.34, 0.012, 0.02) +
    58 * hill(-0.36, 0.3, 0.016, 0.03) +
    48 * hill(0.4, 0.4, 0.014, 0.04) +
    6 * Math.sin(u * 19 + v * 7) * Math.cos(v * 13)
  );
}

/**
 * Line-drawn landscape for the hero. The ground rises around the pointer and settles back when it
 * leaves. It is still when nobody is interacting, so it needs no pause button. Decorative only.
 * The idea comes from the "terrain" figure in Hairline (MIT, github.com/lucasmarkes/hairline).
 */
export function HeroField({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    let W = 0;
    let H = 0;
    let pillars: Pillar[] = [];
    let pointer: { x: number; y: number } | null = null;
    let frame = 0;

    const face = (points: number[], fill: string, stroke: string) => {
      ctx.beginPath();
      ctx.moveTo(points[0], points[1]);
      for (let i = 2; i < points.length; i += 2) ctx.lineTo(points[i], points[i + 1]);
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.strokeStyle = stroke;
      ctx.stroke();
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      ctx.lineWidth = 1;
      const w = TW - 3;
      const d = TH - 1.5;
      for (const p of pillars) {
        const top = p.y - p.h;
        const heat = Math.min(1, Math.max(0, (p.h - 26) / 110));
        const near = 0.16 + 0.34 * p.depth;
        // Lines go from warm grey to the brand orange as a pillar gets taller.
        const line = `rgba(${Math.round(214 + 41 * heat)},${Math.round(198 - 64 * heat)},${Math.round(186 - 118 * heat)},${near + (0.95 - near) * heat})`;
        const lid = `rgb(${Math.round(34 + 190 * heat)},${Math.round(28 + 62 * heat)},${Math.round(24 + 6 * heat)})`;
        face([p.x - w, top, p.x, top + d, p.x, p.y + d, p.x - w, p.y], "#1b1613", line);
        face([p.x + w, top, p.x, top + d, p.x, p.y + d, p.x + w, p.y], "#241c17", line);
        face([p.x, top - d, p.x + w, top, p.x, top + d, p.x - w, top], lid, line);
      }
    };

    const target = (p: Pillar) => {
      if (!pointer) return p.rest;
      // The ground is seen at an angle, so a vertical pixel covers twice the distance.
      const far = Math.hypot(p.x - pointer.x, (p.y - pointer.y) * 2) / REACH;
      return p.rest + (far < 1 ? LIFT * (1 - far * far) ** 2 : 0);
    };

    const tick = () => {
      let moving = false;
      for (const p of pillars) {
        const gap = target(p) - p.h;
        if (Math.abs(gap) > 0.15) {
          p.h += gap * 0.11;
          moving = true;
        }
      }
      draw();
      frame = moving ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const build = () => {
      const box = canvas.getBoundingClientRect();
      const first = pillars.length === 0;
      W = box.width;
      H = box.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const horizon = H * 0.3;
      const spread = Math.max(W, 900); // keeps the peak a sensible width on phones
      pillars = [];
      // Back row first, so nearer pillars cover the ones behind.
      for (let row = 0, y = horizon; y < H + 60; row++, y += TH) {
        const depth = Math.min(1, (y - horizon) / (H - horizon));
        const half = Math.ceil(W / 2 / (2 * TW)) + 1;
        for (let c = -half; c <= half; c++) {
          const x = W / 2 + (c * 2 + (row % 2)) * TW;
          const rest = Math.max(2, ground((x - W / 2) / spread, depth)) * Math.min(1, H / 420);
          pillars.push({ x, y, depth, rest, h: first && !still ? 2 : rest });
        }
      }
      if (still) draw();
      else wake();
    };

    const area = canvas.parentElement ?? canvas;
    const move = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      pointer = { x: e.clientX - box.left, y: e.clientY - box.top };
      wake();
    };
    const leave = () => {
      pointer = null;
      wake();
    };

    build();
    const observer = new ResizeObserver(() => {
      const box = canvas.getBoundingClientRect();
      if (Math.abs(box.width - W) > 1 || Math.abs(box.height - H) > 1) build();
    });
    observer.observe(canvas);
    if (mouse && !still) {
      area.addEventListener("pointermove", move);
      area.addEventListener("pointerleave", leave);
    }
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerleave", leave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={className} />;
}
