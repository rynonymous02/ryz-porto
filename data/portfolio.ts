import type { HeroProps } from "@/components/hero/types";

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
  stack: string[];
}

export interface ServiceItem {
  title: string;
  detail: string;
}

export interface SkillItem {
  name: string;
  pct: number;
}

export const HERO_DATA: HeroProps = {
  brand: { name: "MR.", href: "#top" },
  navLinks: {
    left: [
      { label: "Home", href: "#top", active: true },
      { label: "Portfolio", href: "#portfolio" },
    ],
    right: [
      { label: "Code", href: "#code" },
      { label: "About", href: "#about" },
    ],
  },
  navCta: { label: "Contact", href: "#contact" },
  name: { first: "Muhammad", last: "Rizal" },
  intro: {
    roles: ["Pamflet & UI/UX", "Flutter", "Laravel · Next.js"],
    headline: ["Crafting bold", "visual stories", "& digital apps."],
    description:
      "Hi, I'm from Indonesia — bridging sharp visual communication and reliable code across pamflet & UI/UX design, Flutter, PHP Laravel Livewire, Next.js, and Firebase.",
  },
  portrait: {
    src: "/images/profile.webp",
    hoverSrc: "/images/wireframe.webp",
    alt: "Muhammad Rizal — Graphic Designer",
    width: 708,
    height: 1004,
  },
  terminal: {
    eyebrow: "ryz-studio.tsx — dev",
    command: "pnpm run build:craft",
    badge: "Build",
    environment: "Production",
    monogram: "MR",
    statusLabel: "Build Passed · Ready",
    counter: "Snippet",
    snippets: [
      "const stack = ['Flutter', 'Laravel Livewire', 'Next.js', 'Firebase'];",
      "const design = ['Pamflet Design', 'UI/UX Design']; // sharp & clear",
      "export const status = 'Open for freelance apps, web systems & UI/UX';",
    ],
  },
  socialLinks: [
    { label: "ryz-dev.my.id", href: "https://ryz-dev.my.id/" },
    { label: "Email", href: "mailto:rizal@email.com" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Code", href: "#code" },
  ],
};

export const DESIGN_WORKS: DesignWork[] = [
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

export const CODE_PROJECTS: CodeProject[] = [
  {
    id: "01-ryz-pos",
    name: "Ryz-POS",
    title: "Ryz-POS — Website SaaS Kasir & Kitchen POS",
    category: "SaaS",
    image: "/images/code01.webp",
    href: "https://pos-kasir.ryz-dev.my.id/",
    stack: ["Vite", "JavaScript", "Firebase"],
  },
  {
    id: "02-fiqoo",
    name: "Fiqoo",
    title: "Fiqoo — App Belajar Fiqih & CMS Admin",
    category: "Mobile",
    image: "/images/code02.webp",
    href: "https://fiqoo.my.id/",
    stack: ["Flutter", "Next.js", "Astro"],
  },
  {
    id: "03-ryz-store",
    name: "Ryz.Store",
    title: "Ryz.Store — Live Stock & Digital Store",
    category: "E-Commerce",
    image: "/images/code03.webp",
    href: "https://store.ryz-dev.my.id/",
    stack: ["Vue.js", "Vite", "Supabase"],
  },
  {
    id: "04-sibm-guru",
    name: "SIBM Guru",
    title: "SIBM — Sistem Informasi Yayasan Bahrul Maghfiroh",
    category: "System",
    image: "/images/code04.webp",
    href: "https://sibm.bahrulmaghfirohmalang.or.id/",
    stack: ["PHP", "Laravel", "Livewire", "Flutter"],
  },
  {
    id: "05-erp-ryz",
    name: "ERP Ryz",
    title: "ERP Ryz — Portal Manajemen & HPP Sablon",
    category: "ERP",
    image: "/images/code05.webp",
    href: "https://erp.ryz-dev.my.id/",
    stack: ["React", "Flutter", "Firebase"],
  },
];

export const STATS = [
  { value: "50+", label: "Project Design" },
  { value: "50+", label: "Personal Project" },
  { value: "100%", label: "Client Satisfaction" },
  { value: "6+", label: "Years of Experience" },
];

export const SERVICES: ServiceItem[] = [
  {
    title: "Pamflet & Campaign Design",
    detail:
      "Promotional pamphlets, admission posters, and event visuals crafted with sharp typographic hierarchy and clear communication.",
  },
  {
    title: "UI/UX Design",
    detail:
      "Intuitive web and mobile interfaces, design systems, and clickable prototypes tailored for SaaS, education, and commerce.",
  },
  {
    title: "Mobile Apps — Flutter & Firebase",
    detail:
      "Cross-platform mobile applications built with Flutter and backed by realtime Firebase authentication, Firestore, and cloud services.",
  },
  {
    title: "Web Apps — Laravel Livewire & Next.js",
    detail:
      "Full-stack web systems, ERP portals, and CMS dashboards engineered with PHP Laravel Livewire and modern Next.js.",
  },
];

export const SKILLS: SkillItem[] = [
  { name: "Pamflet Design", pct: 95 },
  { name: "UI/UX Design", pct: 90 },
  { name: "Flutter & Firebase", pct: 92 },
  { name: "PHP · Laravel · Livewire", pct: 90 },
  { name: "Next.js", pct: 88 },
];
