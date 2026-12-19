'use client';

import { Fragment, useCallback, useEffect, useId, useRef, useState } from 'react';
import { animate, m, useMotionTemplate, useMotionValue, useTransform } from 'motion/react';
import { EASE, useHero } from './context';

const SWEEP_EASE = [0.76, 0, 0.24, 1] as const;
const FLOOD = { fromRadius: 70, toRadius: 840 };

export function InkSplash({ onOpen }: { onOpen: () => void }) {
  const { intro, name, splash } = useHero();
  const [tracing, setTracing] = useState(false);
  const [done, setDone] = useState(false);
  const openedRef = useRef(false);

  const clipId = useId();
  const wipeId = useId();
  const hole = useMotionValue(0);
  const holeEdge = useTransform(hole, (value) => value - 1);
  const maskImage = useMotionTemplate`radial-gradient(circle ${hole}px at 50% 50%, transparent ${holeEdge}px, #000 ${hole}px)`;

  const open = useCallback(() => {
    if (openedRef.current) return;
    openedRef.current = true;
    onOpen();

    const radius = Math.hypot(window.innerWidth, window.innerHeight) / 2 + 24;
    animate(hole, radius, { duration: splash.openDuration, ease: SWEEP_EASE }).then(() => setDone(true));
  }, [hole, onOpen, splash.openDuration]);

  useEffect(() => {
    let active = true;
    const timeout = new Promise((resolve) => window.setTimeout(resolve, splash.fontTimeout * 1000));
    Promise.race([document.fonts.ready, timeout]).then(() => {
      if (active) setTracing(true);
    });
    return () => {
      active = false;
    };
  }, [splash.fontTimeout]);

  useEffect(() => {
    if (!tracing) return;
    const timer = window.setTimeout(open, splash.openAt * 1000);
    return () => window.clearTimeout(timer);
  }, [tracing, open, splash.openAt]);

  useEffect(() => {
    if (done) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = 'hidden';
    window.addEventListener('keydown', open);
    return () => {
      root.style.overflow = previous;
      window.removeEventListener('keydown', open);
    };
  }, [done, open]);

  if (done) return null;

  const firstSize = name.first.length > 7 ? 140 : name.first.length > 6 ? 160 : 300;

  return (
    <m.div
      aria-hidden
      className='ea-splash bg-ea-page fixed top-0 left-0 z-50 flex h-svh w-full flex-col'
      style={{ maskImage, WebkitMaskImage: maskImage }}
      onPointerDown={open}
    >
      <div className='ea-wrap flex h-19 shrink-0 items-center'>
        <m.p
          className='text-ea-ink/70 flex gap-[0.6em] text-[11px] font-medium tracking-[0.2em] uppercase'
          initial={{ opacity: 0 }}
          animate={tracing ? { opacity: 1 } : undefined}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          {intro.roles.map((role, index) => (
            <Fragment key={role}>
              {index > 0 && <span className='text-ea-accent'>/</span>}
              <span>{role}</span>
            </Fragment>
          ))}
        </m.p>
      </div>

      <div className='pointer-events-none absolute inset-0 flex items-center justify-center px-4'>
        <svg viewBox='-60 15 1120 430' className='ea-splash-name font-ea-display font-black'>
          <defs>
            <clipPath id={wipeId}>
              <m.rect
                x={-120}
                y={-20}
                width={1240}
                height={480}
                style={{ originX: 0 }}
                initial={{ scaleX: 0 }}
                animate={tracing ? { scaleX: 1 } : undefined}
                transition={{ delay: splash.drawAt, duration: splash.drawDuration, ease: EASE }}
              />
            </clipPath>
            <clipPath id={clipId}>
              <m.circle
                cx={0}
                cy={230}
                r={FLOOD.fromRadius}
                initial={{ x: -260, scale: 1 }}
                animate={tracing ? { x: 500, scale: FLOOD.toRadius / FLOOD.fromRadius } : undefined}
                transition={{ delay: splash.floodAt, duration: splash.floodDuration, ease: SWEEP_EASE }}
              />
            </clipPath>
          </defs>

          <g clipPath={`url(#${wipeId})`} filter='url(#ea-ink-outline)' textAnchor='middle'>
            <text x={500} y={245} fontSize={firstSize} letterSpacing='0.02em' fill='var(--color-ea-accent)'>
              {name.first.toUpperCase()}
            </text>
            <text x={500} y={424} fontSize={196} letterSpacing='0.02em' fill='var(--color-ea-ink)'>
              {name.last.toUpperCase()}
            </text>
          </g>

          <g clipPath={`url(#${clipId})`} textAnchor='middle'>
            <text x={500} y={245} fontSize={firstSize} letterSpacing='0.02em' fill='var(--color-ea-accent)'>
              {name.first.toUpperCase()}
            </text>
            <text x={500} y={424} fontSize={196} letterSpacing='0.02em' fill='var(--color-ea-ink)'>
              {name.last.toUpperCase()}
            </text>
          </g>
        </svg>
      </div>
    </m.div>
  );
}
