import Header from "@/components/Header";
import HomeHero from "@/components/HomeHero";
import HomeMenuPreview from "@/components/HomeMenuPreview";
import Atmosphere from "@/components/Atmosphere";
import AboutVisit from "@/components/AboutVisit";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F5F3EF] text-[#111]">
      <div className="mx-auto max-w-[980px] px-3 sm:px-4 py-6 sm:py-10">
        <div className="rounded-[26px] border border-black/10 bg-[#F7F5F1] shadow-[0_14px_40px_rgba(0,0,0,0.08)] overflow-hidden">
          <Header />
          <HomeHero />
          <HomeMenuPreview />
          <Atmosphere />
          <AboutVisit />
          <Footer />
        </div>
      </div>
    </main>
  );
}