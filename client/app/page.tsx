import Navbar from "@/components/navbar/navbar";
import HeroSection from "@/components/hero/hero-section";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      <Navbar />
      <section className="mx-auto max-w-6xl px-4 py-6 md:px-6 md:py-10">
        <HeroSection />
      </section>
    </main>
  );
}