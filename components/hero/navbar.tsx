'use client';

import { m } from 'motion/react';
import { cn } from '@/lib/utils';
import { reveal, useHero, useIntroStarted, useReduce } from './context';
import { InkButton } from './ink-button';

type NavLinkProps = { label: string; href: string; active?: boolean; step: number };

function NavLink({ label, href, active = false, step }: NavLinkProps) {
  const { motion } = useHero();
  const reduceMotion = useReduce();
  const started = useIntroStarted();

  return (
    <m.li
      initial={{ opacity: 0, transform: 'translateY(8px)' }}
      animate={started ? { opacity: 1, transform: 'translateY(0px)' } : undefined}
      transition={reveal(reduceMotion, motion.delays.nav + 0.15 + step * 0.08, 0.8)}
    >
      <a
        href={href}
        aria-current={active ? 'page' : undefined}
        className={cn(
          'ea-nav-link inline-flex min-h-10 items-center gap-2 font-medium uppercase',
          active ? 'text-ea-accent' : 'text-ea-ink',
        )}
      >
        <span className='ea-roll'>
          <span>{label}</span>
          <span aria-hidden>{label}</span>
        </span>
      </a>
    </m.li>
  );
}

export function HeroNavbar() {
  const { brand, motion, navCta, navLinks, navStatus } = useHero();
  const reduceMotion = useReduce();
  const started = useIntroStarted();
  const { left, right } = navLinks;

  return (
    <header className='ea-header font-ea-sans text-ea-ink'>
      <div className='ea-wrap'>
        <nav aria-label='Main' className='ea-nav'>
          <a
            href={brand.href}
            className='ea-nav-logo font-ea-display text-ea-accent overflow-y-clip leading-none font-black tracking-[-0.045em] uppercase'
          >
            <m.span
              className='block'
              initial={{ transform: 'translateY(105%)' }}
              animate={started ? { transform: 'translateY(0%)' } : undefined}
              transition={reveal(reduceMotion, motion.delays.nav, 0.9)}
            >
              {brand.name}
            </m.span>
          </a>

          {(navStatus.label || navStatus.detail) && (
            <m.p
              className='ea-nav-status'
              initial={{ opacity: 0 }}
              animate={started ? { opacity: 1 } : undefined}
              transition={reveal(reduceMotion, motion.delays.nav + 0.5, 0.8)}
            >
              <span aria-hidden className='ea-nav-status-dot' />
              {navStatus.label}
              <span aria-hidden className='text-ea-accent'>·</span>
              <span className='text-ea-ink'>{navStatus.detail}</span>
            </m.p>
          )}

          <ul className='ea-nav-left'>
            {left.map((link, index) => (
              <NavLink key={link.label} {...link} step={left.length - 1 - index} />
            ))}
          </ul>

          <ul className='ea-nav-right'>
            {right.map((link, index) => (
              <NavLink key={link.label} {...link} step={index} />
            ))}
          </ul>

          <m.div
            className='ea-nav-cta'
            initial={{ opacity: 0, transform: 'translateY(8px)' }}
            animate={started ? { opacity: 1, transform: 'translateY(0px)' } : undefined}
            transition={reveal(reduceMotion, motion.delays.nav + 0.15 + right.length * 0.08, 0.8)}
          >
            {navCta && <InkButton label={navCta.label} href={navCta.href} icon='up-right' />}
          </m.div>
        </nav>
      </div>
    </header>
  );
}
