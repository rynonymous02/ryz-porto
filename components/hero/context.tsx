'use client';

import { createContext, useCallback, useContext, useSyncExternalStore } from 'react';
import { useReducedMotion } from 'motion/react';
import type { Transition } from 'motion/react';
import type {
  HeroMotion,
  HeroNavItem,
  HeroPortrait,
  HeroSocialLink,
  HeroSplash,
  HeroTerminal,
} from './types';

export const EASE = [0.16, 1, 0.3, 1] as const;

export const DEFAULT_MOTION: HeroMotion = {
  delays: { nav: 0, first: 0.1, last: 0.25, portrait: 0.4, pad: 0.7, intro: 0.8, socials: 1.15 },
  letterStagger: 0.055,
  depth: { portrait: 14, first: 6, last: 9 },
  terminal: {
    perCharacter: 0.075,
    pauseAfterPunctuation: 0.36,
    beforeBuild: 1.4,
    press: 0.8,
    buildHold: 4.8,
  },
  spotlight: { radius: 145, readyAfter: 2.1 },
  cursor: { dot: 10, ring: 44 },
};

export const DEFAULT_SPLASH: HeroSplash = {
  drawAt: 0.1,
  drawDuration: 0.75,
  floodAt: 0.7,
  floodDuration: 0.65,
  openAt: 1.4,
  openDuration: 0.85,
  fontTimeout: 1.2,
};

export const MEDIA = {
  finePointer: '(hover: hover) and (pointer: fine)',
  composition: '(min-width: 1024px) and (min-aspect-ratio: 5/4)',
  reducedMotion: '(prefers-reduced-motion: reduce)',
};

export const EMPTY_TERMINAL: HeroTerminal = {
  eyebrow: '',
  command: '',
  badge: '',
  environment: '',
  monogram: '',
  statusLabel: '',
  snippets: [],
  counter: '',
};

export interface HeroContextValue {
  brand: { name: string; href: string };
  navLinks: { left: HeroNavItem[]; right: HeroNavItem[] };
  navCta?: { label: string; href: string };
  navStatus: { label: string; detail: string };
  name: { first: string; last: string };
  intro: { roles: string[]; headline: string[]; description: string };
  portrait?: HeroPortrait;
  terminal: HeroTerminal;
  socialLinks: HeroSocialLink[];
  motion: HeroMotion;
  splash: HeroSplash;
  reduced?: boolean;
}

export const HeroContext = createContext<HeroContextValue | null>(null);
export const IntroContext = createContext(true);
export const OnScreenContext = createContext(true);

export const useHero = () => {
  const value = useContext(HeroContext);
  if (!value) throw new Error('Hero sub-components must render inside <Hero>');
  return value;
};

export const useIntroStarted = () => useContext(IntroContext);
export const useHeroOnScreen = () => useContext(OnScreenContext);

export const useReduce = () => {
  const { reduced } = useHero();
  const system = useReducedMotion();
  return reduced ?? system;
};

export const useMediaQuery = (query: string) => {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia(query);
      list.addEventListener('change', onChange);
      return () => list.removeEventListener('change', onChange);
    },
    [query],
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
};

export const reveal = (reduceMotion: boolean | null, delay: number, duration = 1): Transition =>
  reduceMotion ? { duration: 0 } : { delay, duration, ease: EASE };
