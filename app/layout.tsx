import type { Metadata } from "next";
import { Figtree, IBM_Plex_Mono, Inter } from "next/font/google";
import "./globals.css";
import "../styles/hero.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["900"],
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Muhammad Rizal — Graphic Designer & Front-End Developer",
  description:
    "Crafting visual identities, brand experiences, and digital designs that leave a lasting impression. Turning ideas into bold, compelling visuals since 2018.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${figtree.variable} ${ibmPlexMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#09090b] text-[#f4f4f0] selection:bg-[#c8ff00] selection:text-[#09090b]">
        {children}
      </body>
    </html>
  );
}
