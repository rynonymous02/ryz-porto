import Elias from "@/components/ui/elias-author-hero";
import type { EliasProps } from "@/components/ui/elias-author-hero";
import { PortfolioShowcase } from "@/components/portfolio-showcase";

const RYZ_DEV_HERO_PROPS: EliasProps = {
  brand: { name: "MR.", href: "#top" },
  navStatus: { label: "Based in", detail: "Malang, East Java" },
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
    roles: ["Graphic Designer", "UI/UX", "Front-End Dev"],
    headline: ["Crafting bold", "visual identities", "& digital apps."],
    description:
      "Turning ideas into compelling visuals, brand systems, and modern web applications from Malang since 2018.",
  },
  portrait: {
    src: "/images/profile.webp",
    alt: "Muhammad Rizal — Graphic Designer",
    width: 708,
    height: 1004,
  },
  books: [
    {
      label: "Featured SaaS",
      title: "Ryz-POS",
      coverLines: ["Ryz-POS", "SaaS", "Kasir"],
      topics: ["SaaS", "Web App"],
      art: "sunrise",
      image: "/images/code01.webp",
      colors: { cover: "#141417", type: "#f4f4f0", spine: "#c8ff00" },
      chapter: "Code 01",
      chapterTitle: "Website SaaS Kasir",
      text: "Point-of-sale web platform designed for fast retail checkout, inventory tracking, and clean daily reporting.",
    },
    {
      label: "Featured Poster",
      title: "Pamflet PMB STAIMA",
      coverLines: ["PMB", "STAIMA", "Al-Hikam"],
      topics: ["Pamflet", "Print"],
      art: "lamp",
      image: "/images/porto-01.webp",
      colors: { cover: "#141417", type: "#f4f4f0", spine: "#c8ff00" },
      chapter: "Design 01",
      chapterTitle: "Visual Campaign",
      text: "Editorial campaign poster crafted for student admissions with bold hierarchy and crisp typographic contrast.",
    },
    {
      label: "Mobile App",
      title: "Fiqoo",
      coverLines: ["Fiqoo", "Learning", "App"],
      topics: ["Flutter", "Mobile"],
      art: "path",
      image: "/images/code02.webp",
      colors: { cover: "#141417", type: "#f4f4f0", spine: "#c8ff00" },
      chapter: "Code 02",
      chapterTitle: "Duolingo Untuk Fiqih",
      text: "Interactive bite-sized learning experience built for mobile with gamified lessons and intuitive UX.",
    },
    {
      label: "Sports Art",
      title: "CR7 Living Legend",
      coverLines: ["Living", "Legend", "Poster"],
      topics: ["Poster", "Digital Art"],
      art: "days",
      image: "/images/porto-04.webp",
      colors: { cover: "#141417", type: "#f4f4f0", spine: "#c8ff00" },
      chapter: "Design 04",
      chapterTitle: "Sports Manipulation",
      text: "High-impact sports poster combining dramatic lighting, dynamic composition, and bold editorial display type.",
    },
  ],
  bookCard: {
    href: "#portfolio",
    open: "Open",
    close: "Close and show the next project",
    folio: "01",
  },
  letter: {
    eyebrow: "Studio Note",
    greeting: "Hello, I'm Rizal —",
    stamp: "Available",
    postmark: "Malang",
    seal: "MR",
    sealing: "Ready for",
    counter: "Note",
    messages: [
      "Great design is more than aesthetics — it is clear visual communication where every pixel serves a purpose.",
      "From brand identity and print campaigns to SaaS interfaces and Flutter apps, I craft cohesive digital experiences.",
      "Open to freelance collaborations, brand identity systems, and front-end development opportunities.",
    ],
  },
  socialLinks: [
    { label: "ryz-dev.my.id", href: "https://ryz-dev.my.id/" },
    { label: "Email", href: "mailto:rizal@email.com" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Code", href: "#code" },
  ],
};

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-[#09090b]">
      <Elias {...RYZ_DEV_HERO_PROPS} />
      <PortfolioShowcase />
    </div>
  );
}
