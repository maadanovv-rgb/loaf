const tabs = [
  { id: "coffee", label: "Coffee" },
  { id: "bakery", label: "Bakery" },
  { id: "breakfast", label: "Breakfast" },
  { id: "drinks", label: "Drinks" },
];

export default function MenuStickyNav() {
  return (
    <div className="sticky top-[56px] z-40 mt-8 -mx-4 px-4 py-3 bg-[#F5F3EF]/90 backdrop-blur border-y border-black/10">
      <div className="flex gap-2 overflow-x-auto pb-1">
        {tabs.map((t) => (
          <a
            key={t.id}
            href={`#${t.id}`}
            className="shrink-0 rounded-full border border-black/15 px-4 py-2 text-sm hover:bg-black/5"
          >
            {t.label}
          </a>
        ))}
      </div>
    </div>
  );
}