const photos = [
  "https://images.unsplash.com/photo-1504753793650-d4a2b783c15e?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=1200&q=80",
];

export default function GalleryStrip() {
  return (
    <section id="gallery" className="mx-auto max-w-5xl px-4 py-10 border-t border-black/10">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-semibold tracking-tight">Atmosphere</h2>
        <div className="text-sm text-black/60">Swipe →</div>
      </div>

      <div className="mt-6 flex gap-4 overflow-x-auto pb-2">
        {photos.map((src) => (
          <div
            key={src}
            className="min-w-[260px] md:min-w-[320px] aspect-[4/3] rounded-3xl overflow-hidden border border-black/10 bg-black/5"
            style={{
              backgroundImage: `url(${src})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
        ))}
      </div>
    </section>
  );
}