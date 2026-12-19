"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, Code2, Mail, X } from "lucide-react";
import {
  CODE_PROJECTS,
  DESIGN_WORKS,
  SERVICES,
  STATS,
  type DesignWork,
} from "@/data/portfolio";
import { ImageTrail } from "@/components/ui/image-trail";

const toTrailThumb = (src: string) => src.replace("/images/", "/images/trail/");

const TRAIL_IMAGES = [
  ...DESIGN_WORKS.map((work) => toTrailThumb(work.image)),
  ...CODE_PROJECTS.map((project) => toTrailThumb(project.image)),
];


/** Fade-up + blur-to-sharp sekali saat elemen masuk viewport; hormati prefers-reduced-motion. */
function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: shown ? 1 : 0,
        filter: shown ? "blur(0px)" : "blur(8px)",
        transform: shown ? "none" : "translateY(24px)",
        transition: `opacity 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}ms, filter 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

/** Angka statistik menghitung naik saat terlihat. */
function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);
  useEffect(() => {
    const el = ref.current;
    const target = parseInt(value, 10);
    if (!el || Number.isNaN(target)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const suffix = value.replace(/^[0-9]+/, "");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / 1200, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          setDisplay(`${Math.round(target * eased)}${suffix}`);
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [value]);
  return <span ref={ref}>{display}</span>;
}

/** Bar skill mengisi saat masuk viewport. */
function OfferTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lineHeight, setLineHeight] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      const container = containerRef.current;
      if (!container) return;

      const viewportCenter = window.innerHeight * 0.5;
      let closestIdx = 0;
      let minDist = Infinity;

      stepRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const elCenter = rect.top + rect.height / 2;
        const dist = Math.abs(elCenter - viewportCenter);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = idx;
        }
      });

      setActiveIndex(closestIdx);

      const activeEl = stepRefs.current[closestIdx];
      if (activeEl) {
        const containerRect = container.getBoundingClientRect();
        const activeRect = activeEl.getBoundingClientRect();
        const dotOffset = activeRect.top - containerRect.top + activeRect.height * 0.28;
        setLineHeight(Math.max(0, Math.min(containerRect.height, dotOffset)));
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative mx-auto mt-14 max-w-[760px] pl-8 sm:mt-20 sm:pl-14">
      {/* Vertical track line */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 bottom-0 left-2 w-px bg-white/10 sm:left-3"
      />
      {/* Active lime progress line + dot */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 left-2 w-px bg-[#c8ff00] transition-[height] duration-300 ease-out sm:left-3"
        style={{ height: `${lineHeight}px` }}
      >
        <span className="absolute -bottom-1 -left-[3.5px] h-2 w-2 rounded-full bg-[#c8ff00] shadow-[0_0_12px_#c8ff00]" />
      </div>

      <div className="space-y-16 sm:space-y-24">
        {SERVICES.map((service, index) => {
          const isActive = index === activeIndex || reducedMotion;
          const stepNum = String(index + 1).padStart(2, "0");

          return (
            <div
              key={service.title}
              ref={(el) => {
                stepRefs.current[index] = el;
              }}
              className="grid grid-cols-1 items-start gap-2 sm:grid-cols-12 sm:gap-8"
              style={{
                opacity: isActive ? 1 : 0.3,
                filter: isActive ? "blur(0px)" : "blur(4px)",
                transition: "opacity 0.45s ease, filter 0.45s ease",
              }}
            >
              <div className="sm:col-span-4">
                <span className="font-heading text-6xl leading-none font-black tracking-tighter text-[#c8ff00] sm:text-7xl lg:text-8xl">
                  {stepNum}
                </span>
              </div>

              <div className="sm:col-span-8 sm:pt-1">
                <h4 className="font-heading text-2xl leading-[1.08] font-black tracking-tight text-[#f4f4f0] uppercase sm:text-3xl">
                  {service.title}
                </h4>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#a1a1aa] sm:text-base">
                  {service.detail}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function PortfolioShowcase() {
  const [selectedWork, setSelectedWork] = useState<DesignWork | null>(null);
  const contactStageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!selectedWork) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedWork(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedWork]);

  return (
    <div className="w-full bg-[#09090b] text-[#f4f4f0] font-sans">
      {/* Stats Strip */}
      <section className="border-y border-white/10 bg-[#0d0d10]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-x-4 gap-y-6 px-4 py-8 sm:gap-6 sm:px-6 sm:py-10 lg:grid-cols-4 lg:px-10">
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1 border-l-2 border-[#c8ff00] pl-3.5 sm:pl-4">
              <span className="font-heading text-2xl font-black tracking-tight text-[#c8ff00] sm:text-4xl">
                <CountUp value={stat.value} />
              </span>
              <span className="text-[11px] font-medium tracking-[0.14em] text-[#9a9aa3] uppercase sm:text-xs sm:tracking-[0.16em]">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Design Portfolio Infinite Carousel Loop */}
      <section id="portfolio" className="scroll-mt-24 py-14 sm:py-20">
        <div className="mx-auto mb-8 max-w-[1440px] px-4 sm:mb-10 sm:px-6 lg:px-10">
          <p className="mb-2 font-mono text-xs tracking-[0.22em] text-[#c8ff00] uppercase">
            Selected Works
          </p>
          <h2 className="font-heading text-3xl font-black tracking-tight uppercase sm:text-5xl">
            My Design <span className="text-[#c8ff00]">Portfolio</span>
          </h2>
        </div>

        <div className="portfolio-loop-mask w-full overflow-hidden">
          <div className="portfolio-loop-track">
            {[0, 1].map((copy) => (
              <div
                key={copy}
                aria-hidden={copy === 1}
                className="flex shrink-0 items-end gap-4 pr-4 sm:gap-6 sm:pr-6"
              >
                {DESIGN_WORKS.map((work) => (
                  <article
                    key={`${copy}-${work.id}`}
                    className={`group relative flex shrink-0 flex-col overflow-hidden rounded-xl border border-white/10 bg-[#141417] transition-colors hover:border-[#c8ff00]/60 ${
                      work.aspect === "1/1"
                        ? "w-[220px] sm:w-[300px]"
                        : "w-[205px] sm:w-[275px]"
                    }`}
                  >
                    <button
                      type="button"
                      tabIndex={copy === 1 ? -1 : 0}
                      onClick={() => setSelectedWork(work)}
                      className={`relative w-full overflow-hidden bg-[#0e0e11] text-left ${
                        work.aspect === "1/1" ? "aspect-square" : "aspect-[3/4]"
                      }`}
                    >
                      <img
                        src={work.image}
                        alt={work.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 rounded-full bg-[#09090b]/85 px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-[#c8ff00] uppercase backdrop-blur-sm">
                        {work.category}
                      </span>
                    </button>

                    <div className="flex items-center justify-between gap-3 p-4">
                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-semibold text-[#f4f4f0]">
                          {work.title}
                        </h3>
                        <p className="text-xs text-[#9a9aa3]">{work.shortLabel}</p>
                      </div>
                      <a
                        href={work.href}
                        target="_blank"
                        rel="noreferrer"
                        tabIndex={copy === 1 ? -1 : 0}
                        aria-label={`Open ${work.title}`}
                        className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/15 text-[#f4f4f0] transition-colors hover:border-[#c8ff00] hover:bg-[#c8ff00] hover:text-[#09090b]"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Code & Software Projects */}
      <section id="code" className="scroll-mt-24 border-t border-white/10 bg-[#0d0d10]">
        <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 sm:py-20 lg:px-10">
          <div className="mb-8 flex flex-col gap-3 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-2 inline-flex items-center gap-2 font-mono text-xs tracking-[0.22em] text-[#c8ff00] uppercase">
                <Code2 className="h-3.5 w-3.5" />
                Building Apps
              </p>
              <h2 className="font-heading text-3xl font-black tracking-tight uppercase sm:text-5xl">
                My Portfolio <span className="text-[#c8ff00]">Code</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm text-[#9a9aa3]">
              Built with Flutter, PHP Laravel Livewire, Next.js, and Firebase for SaaS, education, and commerce.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3.5 sm:gap-6 lg:grid-cols-5">
            {CODE_PROJECTS.map((project, index) => (
              <Reveal key={project.id} delay={index * 70} className="h-full">
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-[#141417] transition-all hover:-translate-y-1 hover:border-[#c8ff00]/60"
              >
                <div className="relative aspect-square w-full overflow-hidden bg-[#09090b]">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-[#c8ff00] px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-[0.12em] text-[#09090b] uppercase">
                    {project.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between gap-3 p-3.5 sm:p-4">
                  <div>
                    <h3 className="text-sm font-bold text-[#f4f4f0] group-hover:text-[#c8ff00] sm:text-base">
                      {project.name}
                    </h3>
                    <p className="mt-1 text-[11px] leading-relaxed text-[#9a9aa3] sm:text-xs">
                      {project.title}
                    </p>
                  </div>

                  <div className="space-y-2.5 pt-1">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-white/10 bg-[#0d0d10] px-2 py-0.5 font-mono text-[9.5px] tracking-[0.06em] text-[#d4d4d8] uppercase"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 font-mono text-[10.5px] text-[#c8ff00] uppercase">
                      Live App
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* About & Capabilities — Editorial Remake */}
      <section
        id="about"
        className="relative isolate scroll-mt-24 overflow-hidden border-t border-white/10 bg-[#09090b]"
      >
        {/* Full-bleed atmospheric backdrop (no outer card) */}
        <div aria-hidden className="offer-process-bg pointer-events-none absolute inset-0 z-0" />
        <div aria-hidden className="offer-process-grid pointer-events-none absolute inset-0 z-[1] opacity-70" />
        <div aria-hidden className="offer-process-grain pointer-events-none absolute inset-0 z-[2] opacity-25" />
        <div
          aria-hidden
          className="pointer-events-none absolute top-1/4 -left-32 z-[2] h-80 w-80 rounded-full bg-[#c8ff00]/10 blur-[110px]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute top-2/3 -right-32 z-[2] h-96 w-96 rounded-full bg-[#c8ff00]/10 blur-[120px]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-[3]"
          style={{
            background:
              "linear-gradient(to bottom, rgba(9,9,11,0.9) 0%, transparent 10%, transparent 90%, rgba(9,9,11,0.9) 100%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1440px] px-4 py-14 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
          {/* WHAT I OFFER — Minimal Scroll-Focus Timeline */}
          <div className="mx-auto max-w-[920px]">
            <Reveal>
              <p className="mb-3 font-mono text-xs tracking-[0.24em] text-[#c8ff00] uppercase">
                What I Offer
              </p>
              <h2 className="font-heading text-3xl leading-[0.95] font-black tracking-tight uppercase sm:text-5xl">
                <span className="text-[#f4f4f0]">Services &amp; </span>
                <span className="text-[#c8ff00]">Capabilities</span>
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#a1a1aa] sm:text-base">
                Visual communication and full-stack engineering — from campaign design to scalable web and mobile apps.
              </p>
            </Reveal>

            <OfferTimeline />
          </div>
        </div>
      </section>

      {/* Contact & Footer — Centered Stage with 4 Floating Golden 3D Assets + Image Trail */}
      <footer id="contact" className="scroll-mt-24 border-t border-white/10 bg-[#09090b]">
        <div
          ref={contactStageRef}
          className="relative flex min-h-[560px] w-full items-center justify-center overflow-hidden px-4 py-28 sm:min-h-[76vh] sm:px-6 sm:py-36 lg:min-h-[85svh] lg:px-10"
        >
          <ImageTrail containerRef={contactStageRef} images={TRAIL_IMAGES} distance={115} />
          {/* Subtle central ambient glow */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle 420px at 50% 50%, rgba(200, 255, 0, 0.06), transparent 72%)",
            }}
          />

          {/* 4 Floating Golden 3D Objects */}
          <img
            src="/images/contact01.webp"
            alt=""
            aria-hidden
            loading="lazy"
            className="contact-float pointer-events-none absolute -top-4 -left-4 w-20 select-none opacity-65 drop-shadow-[0_24px_40px_rgba(0,0,0,0.65)] sm:top-4 sm:left-6 sm:w-44 sm:opacity-100 lg:left-12 lg:w-56"
            style={
              {
                "--float-dur": "6.5s",
                "--float-delay": "0s",
                "--float-rot": "-8deg",
              } as React.CSSProperties
            }
          />
          <img
            src="/images/contact02.webp"
            alt=""
            aria-hidden
            loading="lazy"
            className="contact-float pointer-events-none absolute -top-4 -right-4 w-20 select-none opacity-65 drop-shadow-[0_24px_40px_rgba(0,0,0,0.65)] sm:top-6 sm:right-8 sm:w-40 sm:opacity-100 lg:right-14 lg:w-52"
            style={
              {
                "--float-dur": "7.2s",
                "--float-delay": "-1.5s",
                "--float-rot": "10deg",
              } as React.CSSProperties
            }
          />
          <img
            src="/images/contact03.webp"
            alt=""
            aria-hidden
            loading="lazy"
            className="contact-float pointer-events-none absolute -bottom-5 -left-3 w-20 select-none opacity-55 blur-[1.5px] drop-shadow-[0_24px_40px_rgba(0,0,0,0.65)] sm:bottom-6 sm:left-12 sm:w-40 sm:opacity-90 lg:left-24 lg:w-48"
            style={
              {
                "--float-dur": "8s",
                "--float-delay": "-3s",
                "--float-rot": "-6deg",
              } as React.CSSProperties
            }
          />
          <img
            src="/images/contact04.webp"
            alt=""
            aria-hidden
            loading="lazy"
            className="contact-float pointer-events-none absolute -right-3 -bottom-4 w-20 select-none opacity-65 drop-shadow-[0_24px_40px_rgba(0,0,0,0.65)] sm:right-10 sm:bottom-6 sm:w-36 sm:opacity-100 lg:right-20 lg:w-44"
            style={
              {
                "--float-dur": "6.8s",
                "--float-delay": "-2.2s",
                "--float-rot": "6deg",
              } as React.CSSProperties
            }
          />

          {/* Centered Contact Copy & Actions */}
          <Reveal className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
            <p className="mb-3 font-mono text-[11px] tracking-[0.24em] text-[#c8ff00]/80 uppercase sm:mb-4 sm:text-xs sm:tracking-[0.26em]">
              Get In Touch
            </p>
            <h2 className="font-heading text-4xl leading-[0.94] font-black tracking-tight text-[#f4f4f0] uppercase sm:text-7xl lg:text-8xl">
              Let&apos;s Build
              <br />
              Something <span className="text-[#c8ff00]">Great</span>
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#a1a1aa] sm:mt-6 sm:max-w-md sm:text-base">
              Have a project in mind? I&apos;m open to freelance opportunities, collaborations,
              and full-time roles. Let&apos;s make something memorable together.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:mt-9 sm:gap-3">
              <a
                href="mailto:rizal@email.com"
                className="inline-flex items-center gap-2 rounded-full bg-[#c8ff00] px-5 py-2.5 text-[11px] font-bold tracking-[0.12em] text-[#09090b] uppercase transition-transform hover:scale-[1.03] sm:gap-2.5 sm:px-6 sm:py-3 sm:text-xs"
              >
                <Mail className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                Email Me
              </a>
              <a
                href="https://www.instagram.com/ryzallachmad/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#141417]/80 px-4 py-2.5 text-[11px] font-semibold tracking-[0.1em] text-[#f4f4f0] uppercase backdrop-blur-sm transition-colors hover:border-[#c8ff00] hover:text-[#c8ff00] sm:gap-2.5 sm:px-5 sm:py-3 sm:text-xs"
              >
                <svg className="h-3.5 w-3.5 sm:h-4 sm:w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
                Instagram
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#141417]/80 px-4 py-2.5 text-[11px] font-semibold tracking-[0.1em] text-[#f4f4f0] uppercase backdrop-blur-sm transition-colors hover:border-[#c8ff00] hover:text-[#c8ff00] sm:gap-2.5 sm:px-5 sm:py-3 sm:text-xs"
              >
                <svg className="h-3.5 w-3.5 sm:h-4 sm:w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
                LinkedIn
              </a>
              <a
                href="https://ryz-dev.my.id/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#141417]/80 px-4 py-2.5 text-[11px] font-semibold tracking-[0.1em] text-[#f4f4f0] uppercase backdrop-blur-sm transition-colors hover:border-[#c8ff00] hover:text-[#c8ff00] sm:gap-2.5 sm:px-5 sm:py-3 sm:text-xs"
              >
                <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                Behance
              </a>
            </div>
          </Reveal>
        </div>

        <div className="border-t border-white/10 bg-[#0d0d10]">
          <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-[#9a9aa3] sm:flex-row sm:px-6 lg:px-10">
            <span className="font-heading text-base font-black tracking-tight text-[#c8ff00]">
              MR.
            </span>
            <span>© 2026 Muhammad Rizal — Graphic Designer</span>
            <span className="font-mono text-[#c8ff00]/75">
              Indonesia
            </span>
          </div>
        </div>
      </footer>

      {/* Lightbox Modal */}
      {selectedWork && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedWork.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm [animation:ea-fade-in_0.25s_ease_both]"
          onClick={() => setSelectedWork(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-hidden rounded-xl border border-[#c8ff00]/30 bg-[#141417] [animation:ea-card-in_0.35s_cubic-bezier(0.16,1,0.3,1)_both]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div>
                <p className="font-mono text-[10px] tracking-[0.16em] text-[#c8ff00] uppercase">
                  {selectedWork.category}
                </p>
                <h3 className="text-sm font-semibold text-[#f4f4f0]">{selectedWork.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedWork(null)}
                aria-label="Close preview"
                className="grid h-8 w-8 place-items-center rounded-full border border-white/15 text-[#f4f4f0] hover:border-[#c8ff00] hover:text-[#c8ff00]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex max-h-[75vh] items-center justify-center bg-[#09090b] p-4">
              <img
                src={selectedWork.image}
                alt={selectedWork.title}
                className="max-h-[70vh] w-auto rounded-lg object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
