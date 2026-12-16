'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { cn } from '@/lib/utils';
import { EASE, reveal, useHero, useHeroOnScreen, useIntroStarted, useReduce } from './context';

type Stage = 'typing' | 'pressing' | 'building';

const pad = (value: number) => String(value).padStart(2, '0');

const todayLabel = () =>
  new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

function BuildConfirmation({ date }: { date: string }) {
  const { terminal } = useHero();
  const reduceMotion = useReduce();

  const timing = (delay: number, duration: number) =>
    reduceMotion ? { duration: 0 } : { delay, duration, ease: EASE };

  return (
    <span aria-hidden className='ea-build-card'>
      <span className='ea-build-top'>
        <span className='ea-build-dots'>
          <span />
          <span />
          <span />
        </span>
        <span className='ea-build-tag'>{terminal.environment}</span>
      </span>

      <span className='ea-build-body'>
        <m.span
          className='ea-build-badge font-ea-display'
          initial={{ transform: 'scale(1.6)', opacity: 0 }}
          animate={{ transform: 'scale(1)', opacity: 1 }}
          transition={timing(0.15, 0.55)}
        >
          {terminal.monogram}
        </m.span>

        <span className='ea-build-info'>
          <m.span
            className='ea-build-status'
            initial={{ opacity: 0, transform: 'translateY(6px)' }}
            animate={{ opacity: 1, transform: 'translateY(0px)' }}
            transition={timing(0.35, 0.45)}
          >
            {terminal.statusLabel}
          </m.span>
          <span className='ea-build-bar'>
            <m.span
              className='ea-build-bar-fill'
              initial={{ transform: 'scaleX(0)' }}
              animate={{ transform: 'scaleX(1)' }}
              transition={timing(0.25, 1.1)}
            />
          </span>
          <span className='ea-build-foot'>
            <span>0 ERRORS · 0 WARNINGS</span>
            <span>{date}</span>
          </span>
        </span>
      </span>
    </span>
  );
}

export function CodeTerminal() {
  const { terminal, motion } = useHero();
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState(0);
  const [stage, setStage] = useState<Stage>('typing');
  const waitedRef = useRef({ step: '', ms: 0 });

  const reduceMotion = useReduce();
  const started = useIntroStarted();
  const onScreen = useHeroOnScreen();

  const timing = motion.terminal;
  const snippet = terminal.snippets[index];
  const shown = reduceMotion ? snippet : snippet.slice(0, typed);
  const finished = shown.length === snippet.length;
  const swap = reduceMotion ? { duration: 0 } : { duration: 0.65, ease: EASE };

  useEffect(() => {
    if (!started || reduceMotion || !onScreen) return;

    let delay: number;
    let step: () => void;

    if (stage === 'typing' && typed < snippet.length) {
      const previous = snippet[typed - 1] ?? '';
      delay = timing.perCharacter + (/[,.]/.test(previous) ? timing.pauseAfterPunctuation : 0);
      step = () => setTyped((count) => count + 1);
    } else if (stage === 'typing') {
      delay = timing.beforeBuild;
      step = () => setStage('pressing');
    } else if (stage === 'pressing') {
      delay = timing.press;
      step = () => setStage('building');
    } else {
      delay = timing.buildHold;
      step = () => {
        setIndex((current) => (current + 1) % terminal.snippets.length);
        setTyped(0);
        setStage('typing');
      };
    }

    const key = `${index}:${stage}:${typed}`;
    const waited = waitedRef.current.step === key ? waitedRef.current.ms : 0;
    const begun = performance.now() - waited;
    const timer = window.setTimeout(step, Math.max(0, delay * 1000 - waited));

    return () => {
      waitedRef.current = { step: key, ms: performance.now() - begun };
      window.clearTimeout(timer);
    };
  }, [started, reduceMotion, onScreen, index, stage, typed, snippet, timing, terminal.snippets.length]);

  return (
    <m.section
      aria-label={terminal.eyebrow}
      className='ea-pad'
      initial={{ clipPath: 'inset(0% 0% 0% 100%)' }}
      animate={started ? { clipPath: 'inset(-10% -10% 0% -10%)' } : undefined}
      transition={reveal(reduceMotion, motion.delays.pad, 1.15)}
    >
      <p className='sr-only'>{`${terminal.command} ${terminal.snippets[0]}`}</p>

      <div aria-hidden className='ea-pad-inner'>
        <AnimatePresence mode='wait' initial={false}>
          {stage !== 'building' ? (
            <m.div
              key={`terminal-${index}`}
              className='ea-terminal'
              initial={{ opacity: 0, transform: 'translateY(22px)' }}
              animate={{ opacity: 1, transform: 'translateY(0px)' }}
              exit={{ opacity: 0, transform: 'translateY(28px) scale(0.96)' }}
              transition={swap}
            >
              <div className='ea-terminal-bar'>
                <span className='ea-terminal-dots'>
                  <span />
                  <span />
                  <span />
                </span>
                <p className='ea-terminal-title'>{terminal.eyebrow}</p>
                <span className={cn('ea-terminal-pill', finished && 'is-ready', stage === 'pressing' && 'is-pressed')}>
                  {terminal.badge}
                </span>
              </div>

              <div className='ea-terminal-body'>
                <p className='ea-terminal-prompt'>
                  <span className='text-ea-accent'>$</span> {terminal.command}
                </p>
                <p className='ea-letter-field ea-letter-read'>
                  {shown}
                  {stage === 'typing' && !reduceMotion && <span className='ea-letter-caret' />}
                </p>
              </div>

              <div className='ea-terminal-footer'>
                <span>
                  {terminal.counter} {pad(index + 1)} / {pad(terminal.snippets.length)}
                </span>
                <span>TSX · FIGMA</span>
              </div>
            </m.div>
          ) : (
            <m.div
              key={`build-${index}`}
              className='ea-letter-envelope-view'
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, y: -18 }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.65, ease: EASE }}
            >
              <BuildConfirmation date={todayLabel()} />
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </m.section>
  );
}
