"use client";

export default function Atmosphere() {
  const photos = [
      "/gallery/loaf_cafe_atmosphere_banner.webp",
      "/gallery/loaf_coldbrew_improved.webp",
      "/gallery/loaf_food_beautiful.webp",
      "/gallery/loaf_table_scene.webp",
    ]
;

  return (
    <section id="gallery" className="bg-[#F7F5F1] border-b border-black/10 px-6 sm:px-10 md:px-12 py-10 sm:py-12">
      <div className="flex items-center justify-center gap-4 sm:gap-6">
        <div className="h-px w-5 sm:w-40 bg-black/15" />
        <h2 className="serif text-[34px] sm:text-[40px]">Уют и атмосфера</h2>
        <div className="h-px w-5 sm:w-40 bg-black/15" />
      </div>

      {/* Mobile: horizontal slider */}
      <div className="mt-7 sm:mt-8 md:hidden">
        <div className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory">
          {photos.map((src) => (
            <div
              key={src}
              className="snap-center shrink-0 w-[82%] aspect-[4/3] rounded-[16px] overflow-hidden border border-black/10 bg-black/5"
              style={{
                backgroundImage: `url(${src})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
          ))}
        </div>
      </div>

      {/* Desktop: 4-grid like mock */}
      <div className="mt-8 hidden md:grid grid-cols-4 gap-4">
        {photos.map((src) => (
          <div
            key={src}
            className="aspect-[4/3] rounded-[16px] overflow-hidden border border-black/10 bg-black/5"
            style={{
              backgroundImage: `url(${src})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
        ))}
      </div>

      {/* Controls desktop only */}
      <div className="mt-6 hidden md:flex items-center justify-center gap-6 text-black/50">
        <span>←</span>
        <div className="flex gap-2 text-[12px]" aria-hidden>
          <span>•</span><span>•</span><span>•</span>
        </div>
        <span>→</span>
      </div>
    </section>
  );
}