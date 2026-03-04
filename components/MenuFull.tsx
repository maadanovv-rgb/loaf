const sections = [
  {
    title: "Кофе",
    items: [
      { name: "Espresso", desc: "30 ml / Double 230", price: "150 сом" },
      { name: "Americano", desc: "Espresso with water / 150 ml", price: "170 сом" },
      { name: "Cappuccino", desc: "Espresso with milk / 200 ml", price: "190 сом" },
      { name: "Flat White", desc: "Espresso with milk / 200 ml", price: "210 сом" },
      { name: "Latte", desc: "Espresso, milk & foam / 300 ml", price: "210 сом" },
    ],
  },
  {
    title: "Выпечка",
    items: [
      { name: "Banana Loaf", desc: "Walnuts / 150 g", price: "180 сом" },
      { name: "Cheesecake", desc: "Classic New York / 120 g", price: "220 сом" },
      { name: "Croissant", desc: "Freshly baked, buttery", price: "130 сом" },
    ],
  },
];

function Row({ name, price, desc }: { name: string; price: string; desc?: string }) {
  return (
    <div className="py-4 border-b border-black/10">
      <div className="flex items-baseline gap-4">
        <div className="serif text-[20px]">{name}</div>
        <div className="flex-1 border-b border-black/15 translate-y-[-2px]" />
        <div className="serif text-[20px] whitespace-nowrap">{price}</div>
      </div>
      {desc ? <div className="mt-1 text-sm text-black/60">{desc}</div> : null}
    </div>
  );
}

export default function MenuFull() {
  return (
    <section className="bg-[#F7F5F1] border-t border-black/10 px-6 sm:px-10 md:px-12 py-8 sm:py-10 md:py-12">
      <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start">
        <div>
          <h1 className="serif text-[44px] sm:text-[54px] md:text-[66px] leading-[0.95] tracking-tight">Меню</h1>
          <p className="mt-3 sm:mt-4 serif text-[18px] sm:text-[20px] text-black/55">
            Кофе, разговоры и немного тишины.
          </p>
        </div>

        <div className="rounded-[16px] overflow-hidden border border-black/10 bg-black/5">
          <div className="aspect-[16/10] md:aspect-[4/3] w-full bg-[url('/gallery/loaf_food_beautiful.webp')] bg-cover bg-center" />
        </div>
      </div>
      <div className="mt-5 h-px w-20 bg-black/15" />

      <div className="mt-10 sm:mt-12 grid gap-14">
        {sections.map((s) => (
          <div key={s.title}>
            <h2 className="serif text-[40px]">{s.title}</h2>
            <div className="mt-4">
              {s.items.map((it) => (
                <Row key={it.name} name={it.name} price={it.price} desc={it.desc} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}