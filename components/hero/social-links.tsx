'use client';

import { Fragment } from 'react';
import { m } from 'motion/react';
import { reveal, useHero, useIntroStarted, useReduce } from './context';

export function SocialLinks() {
  const { motion, socialLinks } = useHero();
  const reduceMotion = useReduce();
  const started = useIntroStarted();

  const enter = (step: number) => reveal(reduceMotion, motion.delays.socials + step * 0.07, 0.8);

  return (
    <ul
      aria-label='Social links'
      className='ea-socials text-ea-ink flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] lg:gap-2 lg:text-[13px]'
    >
      {socialLinks.map((link, index) => (
        <Fragment key={link.label}>
          {index > 0 && (
            <m.li
              aria-hidden
              className='text-ea-accent'
              initial={{ opacity: 0 }}
              animate={started ? { opacity: 1 } : undefined}
              transition={enter(index * 2 - 1)}
            >
              /
            </m.li>
          )}
          <m.li
            initial={{ opacity: 0, transform: 'translateY(8px)' }}
            animate={started ? { opacity: 1, transform: 'translateY(0px)' } : undefined}
            transition={enter(index * 2)}
          >
            <a href={link.href} target='_blank' rel='noreferrer' className='ea-link inline-flex min-h-10 items-center'>
              {link.label}
            </a>
          </m.li>
        </Fragment>
      ))}
    </ul>
  );
}
