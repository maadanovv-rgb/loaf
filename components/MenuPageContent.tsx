import MenuStickyNav from "@/components/MenuStickyNav"
import MenuSections from "@/components/MenuSections";

export default function MenuPageContent() {
  return (
    <section className="mx-auto max-w-5xl px-4 pt-10 pb-12">
      <div className="flex items-end justify-between gap-6">
        <div>
          <h1 className="text-5xl md:text-6xl font-semibold tracking-tight leading-[0.95]">
            Menu
          </h1>
          <p className="mt-4 text-black/70 max-w-2xl">
            Simple ingredients. Clean coffee. Fresh bakery.
          </p>
        </div>
      </div>

      <MenuStickyNav />
      <MenuSections />
    </section>
  );
}