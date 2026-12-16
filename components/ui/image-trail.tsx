"use client";

import { useEffect, useRef, type RefObject } from "react";

const POOL_SIZE = 6;
const SLOTS = Array.from({ length: POOL_SIZE }, (_, i) => i);

interface ImageTrailProps {
  containerRef: RefObject<HTMLElement | null>;
  images: string[];
  /** Pointer travel in px between spawned photos. Default: 115 */
  distance?: number;
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export function ImageTrail({ containerRef, images, distance = 115 }: ImageTrailProps) {
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const host = containerRef.current;
    const nodes = slotRefs.current.filter((node): node is HTMLDivElement => node !== null);
    if (!host || nodes.length === 0 || images.length === 0) return;

    // Preload lightweight thumbnails so swapping src never triggers decode jank
    images.forEach((src) => {
      const pre = new Image();
      pre.decoding = "async";
      pre.src = src;
    });

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const activeAnims: Array<Animation | null> = new Array(nodes.length).fill(null);

    let last: { x: number; y: number } | null = null;
    let travelled = 0;
    let next = 0;
    let zIndex = 1;

    const spawn = (x: number, y: number, dx: number, dy: number) => {
      const slotIndex = next % nodes.length;
      const el = nodes[slotIndex];
      const img = el.querySelector("img");
      if (img) img.src = images[next % images.length];
      next += 1;

      activeAnims[slotIndex]?.cancel();

      const len = Math.hypot(dx, dy) || 1;
      const driftX = (dx / len) * 32;
      const driftY = (dy / len) * 32;
      const tilt = clamp(dx * 0.1, -8, 8);

      el.style.zIndex = String(++zIndex);

      if (reduceMotion) {
        activeAnims[slotIndex] = el.animate(
          [
            { opacity: 0, transform: `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)` },
            { opacity: 0.88, offset: 0.2, transform: `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)` },
            { opacity: 0, transform: `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)` },
          ],
          { duration: 900, easing: "ease-out", fill: "forwards" },
        );
        return;
      }

      // Compositor-only (transform + opacity) for steady 60fps
      activeAnims[slotIndex] = el.animate(
        [
          {
            opacity: 0,
            transform: `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(0.72) rotate(${(tilt * 1.5).toFixed(2)}deg)`,
          },
          {
            opacity: 0.92,
            offset: 0.26,
            transform: `translate3d(${(x + driftX * 0.45).toFixed(1)}px, ${(y + driftY * 0.45).toFixed(1)}px, 0) translate(-50%, -50%) scale(1) rotate(${tilt.toFixed(2)}deg)`,
          },
          {
            opacity: 0.88,
            offset: 0.62,
            transform: `translate3d(${(x + driftX * 0.8).toFixed(1)}px, ${(y + driftY * 0.8).toFixed(1)}px, 0) translate(-50%, -50%) scale(0.98) rotate(${(tilt * 0.85).toFixed(2)}deg)`,
          },
          {
            opacity: 0,
            transform: `translate3d(${(x + driftX).toFixed(1)}px, ${(y + driftY).toFixed(1)}px, 0) translate(-50%, -50%) scale(0.9) rotate(${(tilt * 0.7).toFixed(2)}deg)`,
          },
        ],
        {
          duration: 1050,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "forwards",
        },
      );
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const rect = host.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      if (!last) {
        last = { x, y };
        return;
      }

      const dx = x - last.x;
      const dy = y - last.y;
      travelled += Math.hypot(dx, dy);
      last = { x, y };

      if (travelled >= distance) {
        travelled = 0;
        spawn(x, y, dx, dy);
      }
    };

    const onPointerLeave = () => {
      last = null;
      travelled = 0;
    };

    host.addEventListener("pointermove", onPointerMove, { passive: true });
    host.addEventListener("pointerleave", onPointerLeave);

    return () => {
      host.removeEventListener("pointermove", onPointerMove);
      host.removeEventListener("pointerleave", onPointerLeave);
      activeAnims.forEach((anim) => anim?.cancel());
    };
  }, [containerRef, images, distance]);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-[5] overflow-hidden">
      {SLOTS.map((i) => (
        <div
          key={i}
          ref={(el) => {
            slotRefs.current[i] = el;
          }}
          style={{ contain: "layout style paint", willChange: "transform, opacity" }}
          className="pointer-events-none absolute top-0 left-0 h-40 w-28 overflow-hidden rounded-2xl border border-[#c8ff00]/25 bg-[#141417] opacity-0 shadow-lg sm:h-44 sm:w-32"
        >
          <img
            src={images[i % images.length]}
            alt=""
            width={256}
            height={352}
            decoding="async"
            draggable={false}
            className="h-full w-full object-cover"
          />
        </div>
      ))}
    </div>
  );
}
