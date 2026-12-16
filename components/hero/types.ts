export interface HeroNavItem {
  label: string;
  href: string;
  active?: boolean;
}

export interface HeroTerminal {
  eyebrow: string;
  command: string;
  badge: string;
  environment: string;
  monogram: string;
  statusLabel: string;
  snippets: string[];
  counter: string;
}

export interface HeroSocialLink {
  label: string;
  href: string;
}

export interface HeroPortrait {
  src: string;
  hoverSrc?: string;
  alt: string;
  width: number;
  height: number;
}

export interface HeroMotion {
  delays: {
    nav: number;
    first: number;
    last: number;
    portrait: number;
    pad: number;
    intro: number;
    socials: number;
  };
  letterStagger: number;
  depth: { portrait: number; first: number; last: number };
  terminal: {
    perCharacter: number;
    pauseAfterPunctuation: number;
    beforeBuild: number;
    press: number;
    buildHold: number;
  };
  spotlight: { radius: number; readyAfter: number };
  cursor: { dot: number; ring: number };
}

export interface HeroSplash {
  drawAt: number;
  drawDuration: number;
  floodAt: number;
  floodDuration: number;
  openAt: number;
  openDuration: number;
  fontTimeout: number;
}

type Overrides<T> = { [K in keyof T]?: T[K] extends object ? Partial<T[K]> : T[K] };

export interface HeroProps {
  brand?: { name: string; href: string };
  navLinks?: { left: HeroNavItem[]; right: HeroNavItem[] };
  navCta?: { label: string; href: string };
  navStatus?: { label: string; detail: string };
  name?: { first: string; last: string };
  intro?: { roles: string[]; headline: string[]; description: string };
  portrait?: HeroPortrait;
  terminal?: HeroTerminal;
  socialLinks?: HeroSocialLink[];
  motion?: Overrides<HeroMotion>;
  splash?: Partial<HeroSplash>;
  reducedMotion?: boolean;
  className?: string;
}
