const menu = [
  {
    title: "Coffee",
    items: [
      { name: "Espresso", desc: "30 ml / Double 230", price: "150 som" },
      { name: "Americano", desc: "Espresso with water / 150 ml", price: "170 som" },
      { name: "Cappuccino", desc: "Espresso with milk / 200 ml", price: "190 som" },
      { name: "Flat White", desc: "Espresso with milk / 200 ml", price: "210 som" },
      { name: "Latte", desc: "Espresso, milk & foam / 300 ml", price: "210 som" },
    ],
  },
  {
    title: "Bakery",
    items: [
      { name: "Banana Loaf", desc: "Walnuts / 150 g", price: "180 som" },
      { name: "Cheesecake", desc: "Classic New York / 120 g", price: "220 som" },
      { name: "Croissant", desc: "Freshly baked, buttery", price: "130 som" },
    ],
  },
];

function LineRow({ name, price, desc }: { name: string; price: string; desc?: string }) {
  return (
    <div className="py-4 border-b border-black/10">
      <div className="flex items-baseline gap-3">
        <div className="serif text-xl">{name}</div>
        <div className="flex-1 border-b border-black/15 translate-y-[-2px]" />
        <div className="serif text-xl whitespace-nowrap">{price}</div>
      </div>
      {desc ? <div className="mt-1 text-sm text-black/60">{desc}</div> : null}
    </div>
  );
}

export default function MenuStyled() {
  return (
    <section className="p-10 md:p-12 bg-[#F7F5F1]">
      <div className="grid md:grid-cols-2 gap-10 items-start">
        <div>
          <h1 className="serif text-6xl leading-[0.95]">Menu</h1>
          <p className="mt-4 text-black/70 max-w-sm">
            Simple ingredients. Clean coffee. Fresh bakery.
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden border border-black/10 bg-black/5">
          <div className="aspect-[4/3] w-full bg-[url('https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center" />
        </div>
      </div>

      <div className="mt-12 grid gap-14">
        {menu.map((section) => (
          <div key={section.title}>
            <h2 className="serif text-4xl">{section.title}</h2>
            <div className="mt-4">
              {section.items.map((it) => (
                <LineRow key={it.name} name={it.name} price={it.price} desc={it.desc} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}