import Link from "next/link";

const items = [
  { name: "Cappuccino", price: "190 сом" },
  { name: "Flat White", price: "210 сом" },
  { name: "Banana Loaf", price: "180 сом" },
  { name: "Cheesecake", price: "220 сом" },
];

function Row({ name, price }: { name: string; price: string }) {
  return (
    <div className="flex items-baseline gap-4">
      <div className="serif text-[18px] sm:text-[20px]">{name}</div>
      <div className="flex-1 border-b border-black/15 translate-y-[-2px]" />
      <div className="serif text-[18px] sm:text-[20px] whitespace-nowrap">{price}</div>
    </div>
  );
}

export default function HomeMenuPreview() {
  return (
    <section className="bg-[#F7F5F1] border-b border-black/10 px-6 sm:px-10 md:px-12 py-10 sm:py-12">
      <h2 className="serif text-[34px] sm:text-[40px]">Меню</h2>

      <div className="mt-6 grid gap-5 md:grid-cols-2 md:gap-12">
        <div className="grid gap-5">
          {items.slice(0, 2).map((i) => <Row key={i.name} name={i.name} price={i.price} />)}
          <Link href="/menu" className="mt-2 text-sm text-black/60 hover:text-black inline-flex items-center gap-2">
            Посмотреть всё меню <span aria-hidden>→</span>
          </Link>
        </div>

        <div className="grid gap-5">
          {items.slice(2).map((i) => <Row key={i.name} name={i.name} price={i.price} />)}
        </div>
      </div>
    </section>
  );
}