'use client';

import { domAnimation, LazyMotion } from 'motion/react';
import { cn } from '@/lib/utils';
import { DEFAULT_MOTION, DEFAULT_SPLASH, EMPTY_TERMINAL, HeroContext } from './context';
import type { HeroContextValue } from './context';
import { HeroSection } from './hero-section';
import type { HeroProps } from './types';

export type {
  HeroMotion,
  HeroNavItem,
  HeroPortrait,
  HeroProps,
  HeroSocialLink,
  HeroSplash,
  HeroTerminal,
} from './types';

export function Hero({
  brand = { name: '', href: '#' },
  navLinks = { left: [], right: [] },
  navCta,
  navStatus = { label: '', detail: '' },
  name = { first: '', last: '' },
  intro = { roles: [], headline: [], description: '' },
  portrait,
  terminal,
  socialLinks = [],
  motion,
  splash,
  reducedMotion,
  className,
}: HeroProps) {
  const value: HeroContextValue = {
    brand,
    navLinks,
    navCta,
    navStatus,
    name,
    intro,
    portrait,
    terminal: terminal ?? EMPTY_TERMINAL,
    socialLinks,
    motion: {
      ...DEFAULT_MOTION,
      ...motion,
      delays: { ...DEFAULT_MOTION.delays, ...motion?.delays },
      depth: { ...DEFAULT_MOTION.depth, ...motion?.depth },
      terminal: { ...DEFAULT_MOTION.terminal, ...motion?.terminal },
      spotlight: { ...DEFAULT_MOTION.spotlight, ...motion?.spotlight },
      cursor: { ...DEFAULT_MOTION.cursor, ...motion?.cursor },
    },
    splash: { ...DEFAULT_SPLASH, ...splash },
    reduced: reducedMotion,
  };

  return (
    <HeroContext.Provider value={value}>
      <LazyMotion features={domAnimation}>
        <main data-slot='elias' className={cn('bg-ea-page w-full', className)}>
          <HeroSection />
        </main>
      </LazyMotion>
    </HeroContext.Provider>
  );
}

export default Hero;
