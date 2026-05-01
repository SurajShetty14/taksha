import dynamic from "next/dynamic";

function ThreeSectionSkeleton({ tall = false }: { tall?: boolean }) {
  return (
    <div
      className={`w-full animate-pulse bg-[#0F0F0F] ${tall ? "min-h-screen" : "min-h-[320px] md:min-h-[420px]"}`}
    />
  );
}

const Hero = dynamic(() => import("@/components/sections/Hero"), {
  ssr: false,
  loading: () => <ThreeSectionSkeleton tall />,
});
const Marquee = dynamic(() => import("@/components/sections/Marquee"));
const Services = dynamic(() => import("@/components/sections/Services"));
const AboutSnippet = dynamic(() => import("@/components/sections/AboutSnippet"), {
  ssr: false,
  loading: () => <ThreeSectionSkeleton />,
});
const Stats = dynamic(() => import("@/components/sections/Stats"));
const CTABanner = dynamic(() => import("@/components/sections/CTABanner"));

export default function Home() {
  return (
    <main className="bg-[#0A0A0A]">
      <Hero />
      <Marquee />
      <Services />
      <AboutSnippet />
      <Stats />
      <CTABanner />
    </main>
  );
}
