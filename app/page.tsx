import { Hero } from "@/components/hero";
import { PortfolioShowcase } from "@/components/portfolio-showcase";
import { HERO_DATA } from "@/data/portfolio";

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-[#09090b]">
      <Hero {...HERO_DATA} />
      <PortfolioShowcase />
    </div>
  );
}
