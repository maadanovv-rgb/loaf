import Link from "next/link";

export default function HomeHero() {
  return (
    <section className="bg-[#F7F5F1] border-b border-black/10">
      <div className="grid md:grid-cols-2">
        {/* Image first on mobile */}
        <div className="relative order-1 md:order-2 border-b md:border-b-0 md:border-l border-black/10 min-h-[220px] sm:min-h-[260px] md:min-h-[360px]">
          <div className="absolute inset-0 bg-[url('/gallery/banner.webp')] bg-cover bg-center" />
        </div>

        {/* Text */}
        <div className="order-2 md:order-1 px-6 sm:px-10 md:px-12 py-8 sm:py-10 md:py-12">
          <h1 className="serif text-[44px] sm:text-[54px] md:text-[66px] leading-[0.95] tracking-tight">
            Bakery &amp; Kitchen
          </h1>
          <p className="serif mt-3 sm:mt-4 text-[18px] sm:text-[20px] md:text-[22px] text-black/60">
            Место, где хочется остаться подольше
          </p>

          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
            <Link
              href="/menu"
              className="h-12 w-full sm:w-auto px-8 inline-flex items-center justify-center rounded-lg bg-black text-[#F7F5F1] text-sm font-medium shadow-[0_8px_18px_rgba(0,0,0,0.18)] hover:opacity-90"
            >
              Меню
            </Link>
            <a
              href="#visit"
              className="h-12 w-full sm:w-auto px-8 inline-flex items-center justify-center rounded-lg border border-black/15 bg-white/30 text-sm font-medium text-black/80 hover:bg-white/50"
            >
              Контакты
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}