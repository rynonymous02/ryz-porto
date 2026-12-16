"use client";

import { useState } from "react";
import { ArrowUpRight, Code2, Layers, Mail, Palette, PenTool, Printer, X } from "lucide-react";

export interface DesignWork {
  id: string;
  title: string;
  shortLabel: string;
  category: string;
  image: string;
  href: string;
  aspect: "3/4" | "1/1";
}

export interface CodeProject {
  id: string;
  name: string;
  title: string;
  category: string;
  image: string;
  href: string;
}

const DESIGN_WORKS: DesignWork[] = [
  {
    id: "01-pamflet-pmb-al-hikam",
    title: "Penerimaan Mahasiswa Baru STAIMA",
    shortLabel: "Pamflet PMB",
    category: "Pamflet",
    image: "/images/porto-01.webp",
    href: "https://ryz-dev.my.id/portfolio/01-pamflet-pmb-al-hikam",
    aspect: "3/4",
  },
  {
    id: "02-instagram-post-es-degan",
    title: "Cocotin — Es Degan Murni",
    shortLabel: "Instagram Post",
    category: "Social Media",
    image: "/images/porto-02.webp",
    href: "https://ryz-dev.my.id/portfolio/02-instagram-post-es-degan",
    aspect: "1/1",
  },
  {
    id: "03-banner-es-coklat",
    title: "Es Coklat Creamy — Crave Malang",
    shortLabel: "Banner Design",
    category: "Banner",
    image: "/images/porto-03.webp",
    href: "https://ryz-dev.my.id/portfolio/03-banner-es-coklat",
    aspect: "3/4",
  },
  {
    id: "04-sports-poster-cr7",
    title: "Cristiano Ronaldo — Al Nassr Living Legend",
    shortLabel: "Sports Poster",
    category: "Poster",
    image: "/images/porto-04.webp",
    href: "https://ryz-dev.my.id/portfolio/04-sports-poster-cr7",
    aspect: "3/4",
  },
  {
    id: "05-pamflet-ponpes-darussaadah",
    title: "Pendaftaran Santri Baru — Ponpes Darussa'adah",
    shortLabel: "Pamflet Ponpes",
    category: "Pamflet",
    image: "/images/porto-05.webp",
    href: "https://ryz-dev.my.id/portfolio/05-pamflet-ponpes-darussaadah",
    aspect: "3/4",
  },
  {
    id: "06-poster-pmb-staima",
    title: "PMB Prodi PAI — STAIMA Al-Hikam",
    shortLabel: "Poster PMB",
    category: "Pamflet",
    image: "/images/porto-06.webp",
    href: "https://ryz-dev.my.id/portfolio/06-poster-pmb-staima",
    aspect: "3/4",
  },
  {
    id: "07-digital-art-g30s-pki",
    title: "Hari Peringatan G30S/PKI — Karya Seni Digital",
    shortLabel: "Digital Art",
    category: "Digital Art",
    image: "/images/porto-07.webp",
    href: "https://ryz-dev.my.id/portfolio/07-digital-art-g30s-pki",
    aspect: "3/4",
  },
  {
    id: "08-majelis-istighosah-ar-ridho",
    title: "Majelis Istighosah Ar-Ridho",
    shortLabel: "Event Poster",
    category: "Social Media",
    image: "/images/porto-08.webp",
    href: "https://ryz-dev.my.id/portfolio/08-majelis-istighosah-ar-ridho",
    aspect: "1/1",
  },
];

const CODE_PROJECTS: CodeProject[] = [
  {
    id: "01-ryz-pos",
    name: "Ryz-POS",
    title: "Ryz-POS — Website SaaS Kasir",
    category: "SaaS",
    image: "/images/code01.webp",
    href: "https://ryz-dev.my.id/code/01-ryz-pos",
  },
  {
    id: "02-fiqoo",
    name: "Fiqoo",
    title: "Fiqoo — Duolingo Untuk Fiqih",
    category: "Mobile",
    image: "/images/code02.webp",
    href: "https://ryz-dev.my.id/code/02-fiqoo",
  },
  {
    id: "03-ryz-store",
    name: "Ryz.Store",
    title: "Ryz.Store — Platform Jual Beli Produk Digital",
    category: "E-Commerce",
    image: "/images/code03.webp",
    href: "https://ryz-dev.my.id/code/03-ryz-store",
  },
  {
    id: "04-sibm-guru",
    name: "SIBM Guru",
    title: "SIBM Guru — Sistem Informasi Yayasan Bahrul Maghfiroh",
    category: "System",
    image: "/images/code04.webp",
    href: "https://ryz-dev.my.id/code/04-sibm-guru",
  },
  {
    id: "05-erp-ryz",
    name: "ERP Ryz",
    title: "ERP Ryz — Manajemen Produk dan Karyawan",
    category: "ERP",
    image: "/images/code05.webp",
    href: "https://ryz-dev.my.id/code/05-erp-ryz",
  },
];

const STATS = [
  { value: "50+", label: "Project Design" },
  { value: "50+", label: "Personal Project" },
  { value: "100%", label: "Client Satisfaction" },
  { value: "6+", label: "Years Experience" },
];

const SERVICES = [
  {
    icon: Layers,
    title: "Brand Identity & Logo",
    detail: "Complete visual identity systems, typography, and brand guidelines.",
  },
  {
    icon: Palette,
    title: "Social Media Design",
    detail: "Instagram, TikTok, and LinkedIn visual content kits.",
  },
  {
    icon: Printer,
    title: "Print & Packaging",
    detail: "Brochures, banners, flyers, and production-ready packaging.",
  },
  {
    icon: PenTool,
    title: "Digital Illustration",
    detail: "Custom artwork, character illustration, and visual storytelling.",
  },
];

const SKILLS = [
  { name: "Brand Identity", pct: 95 },
  { name: "Print Design", pct: 90 },
  { name: "Illustration", pct: 85 },
  { name: "UI/UX Design", pct: 80 },
];

const CATEGORIES = ["All", "Pamflet", "Social Media", "Banner", "Poster", "Digital Art"];

export function PortfolioShowcase() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedWork, setSelectedWork] = useState<DesignWork | null>(null);

  const visibleWorks =
    activeCategory === "All"
      ? DESIGN_WORKS
      : DESIGN_WORKS.filter((item) => item.category === activeCategory);

  return (
    <div className="w-full bg-[#09090b] text-[#f4f4f0] font-[var(--font-figtree)]">
      {/* Stats Strip */}
      <section className="border-y border-white/10 bg-[#0d0d10]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-6 px-4 py-10 sm:px-6 lg:grid-cols-4 lg:px-10">
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1 border-l-2 border-[#c8ff00] pl-4">
              <span className="font-[var(--font-inter)] text-3xl font-black tracking-tight text-[#c8ff00] sm:text-4xl">
                {stat.value}
              </span>
              <span className="text-xs font-medium tracking-[0.16em] text-[#9a9aa3] uppercase">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Design Portfolio Grid */}
      <section id="portfolio" className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:px-10">
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-2 font-[var(--font-ibm-plex-mono)] text-xs tracking-[0.22em] text-[#c8ff00] uppercase">
              Selected Works
            </p>
            <h2 className="font-[var(--font-inter)] text-3xl font-black tracking-tight uppercase sm:text-5xl">
              Design <span className="text-[#c8ff00]">Portfolio</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold tracking-[0.12em] uppercase transition-colors ${
                    isActive
                      ? "bg-[#c8ff00] text-[#09090b]"
                      : "border border-white/15 bg-[#141417] text-[#9a9aa3] hover:border-[#c8ff00]/60 hover:text-[#f4f4f0]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibleWorks.map((work) => (
            <article
              key={work.id}
              className="group relative flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#141417] transition-colors hover:border-[#c8ff00]/50"
            >
              <button
                type="button"
                onClick={() => setSelectedWork(work)}
                className="relative aspect-[3/4] w-full overflow-hidden bg-[#0e0e11] text-left"
              >
                <img
                  src={work.image}
                  alt={work.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 rounded-full bg-[#09090b]/85 px-3 py-1 font-[var(--font-ibm-plex-mono)] text-[10px] tracking-[0.14em] text-[#c8ff00] uppercase backdrop-blur-sm">
                  {work.category}
                </span>
              </button>

              <div className="flex items-center justify-between gap-3 p-4">
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-semibold text-[#f4f4f0]">{work.title}</h3>
                  <p className="text-xs text-[#9a9aa3]">{work.shortLabel}</p>
                </div>
                <a
                  href={work.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${work.title}`}
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/15 text-[#f4f4f0] transition-colors hover:border-[#c8ff00] hover:bg-[#c8ff00] hover:text-[#09090b]"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Code & Software Projects */}
      <section id="code" className="border-t border-white/10 bg-[#0d0d10]">
        <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:px-10">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-2 inline-flex items-center gap-2 font-[var(--font-ibm-plex-mono)] text-xs tracking-[0.22em] text-[#c8ff00] uppercase">
                <Code2 className="h-3.5 w-3.5" />
                Building Apps & Website
              </p>
              <h2 className="font-[var(--font-inter)] text-3xl font-black tracking-tight uppercase sm:text-5xl">
                Code <span className="text-[#c8ff00]">Projects</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm text-[#9a9aa3]">
              HTML+CSS, Flutter, and JavaScript applications crafted for SaaS, education, and commerce.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {CODE_PROJECTS.map((project) => (
              <a
                key={project.id}
                href={project.href}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#141417] transition-all hover:-translate-y-1 hover:border-[#c8ff00]/60"
              >
                <div className="relative aspect-square w-full overflow-hidden bg-[#09090b]">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-[#c8ff00] px-2.5 py-0.5 font-[var(--font-ibm-plex-mono)] text-[10px] font-semibold tracking-[0.12em] text-[#09090b] uppercase">
                    {project.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between gap-2 p-4">
                  <div>
                    <h3 className="text-base font-bold text-[#f4f4f0] group-hover:text-[#c8ff00]">
                      {project.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#9a9aa3]">{project.title}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 pt-2 font-[var(--font-ibm-plex-mono)] text-[11px] text-[#c8ff00] uppercase">
                    View Case
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* About & Capabilities */}
      <section id="about" className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="mb-2 font-[var(--font-ibm-plex-mono)] text-xs tracking-[0.22em] text-[#c8ff00] uppercase">
              Who I Am
            </p>
            <h2 className="font-[var(--font-inter)] text-3xl font-black tracking-tight uppercase sm:text-4xl">
              Crafting Bold <span className="text-[#c8ff00]">Visual Stories</span>
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-[#9a9aa3]">
              Passionate graphic designer and front-end builder from Malang, East Java, with over 6
              years of experience helping brands build strong visual identities and digital
              products.
            </p>

            <div className="mt-8 space-y-4">
              {SKILLS.map((skill) => (
                <div key={skill.name}>
                  <div className="mb-1.5 flex items-center justify-between text-xs font-medium uppercase tracking-[0.12em]">
                    <span>{skill.name}</span>
                    <span className="font-[var(--font-ibm-plex-mono)] text-[#c8ff00]">
                      {skill.pct}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-[#c8ff00]"
                      style={{ width: `${skill.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#141417] p-6"
                >
                  <div className="grid h-10 w-10 place-items-center rounded-lg bg-[#c8ff00]/12 text-[#c8ff00]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="mt-6">
                    <h3 className="text-base font-semibold text-[#f4f4f0]">{service.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#9a9aa3]">{service.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact & Footer */}
      <footer id="contact" className="border-t border-white/10 bg-[#0d0d10]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 px-4 py-16 sm:px-6 lg:flex-row lg:items-end lg:px-10">
          <div>
            <p className="mb-2 font-[var(--font-ibm-plex-mono)] text-xs tracking-[0.22em] text-[#c8ff00] uppercase">
              Get In Touch
            </p>
            <h2 className="font-[var(--font-inter)] text-3xl font-black tracking-tight uppercase sm:text-5xl">
              Let&apos;s Build Something <span className="text-[#c8ff00]">Great</span>
            </h2>
          </div>

          <a
            href="mailto:rizal@email.com"
            className="inline-flex items-center gap-3 rounded-full bg-[#c8ff00] px-6 py-3 text-xs font-bold tracking-[0.14em] text-[#09090b] uppercase transition-transform hover:scale-[1.02]"
          >
            <Mail className="h-4 w-4" />
            Email Me
          </a>
        </div>

        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-[#9a9aa3] sm:flex-row sm:px-6 lg:px-10">
            <span className="font-[var(--font-inter)] text-base font-black tracking-tight text-[#c8ff00]">
              MR.
            </span>
            <span>Muhammad Rizal — Graphic Designer & Front-End Developer</span>
            <span className="font-[var(--font-ibm-plex-mono)] text-[#c8ff00]/75">
              Malang, East Java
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setSelectedWork(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-hidden rounded-xl border border-[#c8ff00]/30 bg-[#141417]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div>
                <p className="font-[var(--font-ibm-plex-mono)] text-[10px] tracking-[0.16em] text-[#c8ff00] uppercase">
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
