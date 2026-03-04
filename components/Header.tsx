import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-[#F7F5F1]">
      <div className="px-10 md:px-12 pt-10 pb-10">
        <div className="grid grid-cols-3 items-center">
          <div />
          <Link
            href="/"
            className="justify-self-center  font-black tracking-tight text-[30px] leading-none"
            aria-label="LOAF Home"
          >
            LOAF
          </Link>
          <nav className="justify-self-end hidden md:flex items-center gap-8 text-sm text-black/60">
            <Link href="/menu" className="hover:text-black">Menu</Link>
            <a href="#gallery" className="hover:text-black">Gallery</a>
            <a href="#visit" className="hover:text-black">Visit Us</a>
          </nav>
        </div>
      </div>
    </header>
  );
}

{/* <Link href="/" className="justify-self-center" aria-label="LOAF Home">
            <img src="/loaf-logo.png" alt="LOAF" className="h-7 w-auto" />
        </Link> */}