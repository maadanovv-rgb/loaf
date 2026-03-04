export default function Footer() {
  return (
    <footer className="bg-[#F7F5F1] border-t border-black/10">
      <div className="px-10 md:px-12 py-12 text-center">
        <div className="font-black tracking-tight text-[32px] leading-none">LOAF</div>
        <div className="mt-4 flex items-center justify-center gap-10 text-sm text-black/50">
          <a className="hover:text-black" href="https://www.instagram.com/loaf_kg/">Instagram</a>
          <a className="hover:text-black" href="https://api.whatsapp.com/send/?phone=996220145355&text&type=phone_number&app_absent=0&utm_source=ig">WhatsApp</a>
          <a className="hover:text-black" href="https://web.telegram.org/k/#@clickfood_bot">Telegram</a>
        </div>
        <div className="mt-7 text-xs text-black/40">© {new Date().getFullYear()} LOAF</div>
      </div>
    </footer>
  );
}