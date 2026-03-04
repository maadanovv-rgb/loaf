import Header from "@/components/Header";
import MenuFull from "@/components/MenuFull";
import Footer from "@/components/Footer";

export default function MenuPage() {
  return (
    <main className="min-h-screen bg-[#F5F3EF] text-[#111]">
      <div className="mx-auto max-w-[980px] px-4 py-10">
        <div className="rounded-[26px] border border-black/10 bg-[#F7F5F1] shadow-[0_14px_40px_rgba(0,0,0,0.08)] overflow-hidden">
          <Header />
          <MenuFull />
          <Footer />
        </div>
      </div>
    </main>
  );
}