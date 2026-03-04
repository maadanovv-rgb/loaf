type MenuItem = {
  name: string;
  desc?: string;
  price: number;
};

type MenuSection = {
  id: string;
  title: string;
  note?: string;
  items: MenuItem[];
};

const menu: MenuSection[] = [
  {
    id: "coffee",
    title: "Coffee",
    note: "Espresso-based. Milk options available.",
    items: [
      { name: "Espresso", desc: "Single / Double", price: 150 },
      { name: "Americano", desc: "Espresso + water", price: 170 },
      { name: "Cappuccino", desc: "Espresso + milk", price: 190 },
      { name: "Flat White", desc: "Silky, strong", price: 210 },
      { name: "Latte", desc: "Milk-forward", price: 210 },
    ],
  },
  {
    id: "bakery",
    title: "Bakery",
    note: "Fresh daily.",
    items: [
      { name: "Banana Loaf", desc: "Walnuts", price: 180 },
      { name: "Croissant", desc: "Butter", price: 130 },
      { name: "Cheesecake", desc: "Classic", price: 220 },
    ],
  },
  {
    id: "breakfast",
    title: "Breakfast",
    items: [
      { name: "Avocado Toast", desc: "Sourdough + avocado", price: 280 },
      { name: "Granola Bowl", desc: "Yogurt + berries", price: 240 },
    ],
  },
  {
    id: "drinks",
    title: "Drinks",
    items: [
      { name: "Matcha Latte", desc: "Ceremonial matcha", price: 240 },
      { name: "Lemonade", desc: "Homemade", price: 160 },
      { name: "Still Water", desc: "500 ml", price: 90 },
    ],
  },
];

export default function MenuSections() {
  return (
    <div className="mt-10 grid gap-14">
      {menu.map((section) => (
        <section key={section.id} id={section.id} className="scroll-mt-28">
          <div className="flex items-baseline justify-between gap-6">
            <h2 className="text-3xl font-semibold tracking-tight">{section.title}</h2>
            <div className="text-sm text-black/50">som</div>
          </div>

          {section.note ? (
            <p className="mt-2 text-sm text-black/60 max-w-2xl">{section.note}</p>
          ) : null}

          <div className="mt-6 grid gap-4">
            {section.items.map((it) => (
              <div
                key={it.name}
                className="flex items-start justify-between gap-6 border-b border-black/10 pb-4"
              >
                <div>
                  <div className="text-lg">{it.name}</div>
                  {it.desc ? <div className="mt-1 text-sm text-black/60">{it.desc}</div> : null}
                </div>

                <div className="text-lg tabular-nums whitespace-nowrap">
                  {it.price} <span className="text-black/50 text-sm">som</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}