export default function AboutVisit() {
  return (
    <section className="bg-[#F7F5F1] px-6 sm:px-10 md:px-12 py-10 sm:py-12">
      <div className="grid md:grid-cols-2 gap-12 md:gap-14">

        <div>
          <h3 className="serif text-[34px] sm:text-[40px] leading-tight">О нас</h3>
          <p className="mt-4 sm:mt-6 text-[15px] sm:text-[16px] text-black/60 leading-relaxed max-w-md">
            LOAF — кухня американского стиля, где хороший хлеб, простые ингредиенты и уютная атмосфера встречаются каждый день.
          </p>


          <div className="mt-6 h-px w-16 bg-black/15" />
        </div>


        <div id="visit">
          <h3 className="serif text-[34px] sm:text-[40px] leading-tight">Контакты</h3>


          <div className="mt-4 sm:mt-6 rounded-[18px] border border-black/10 bg-white/35 p-5 sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-[15px] sm:text-[16px] font-medium text-black/80">
                 г. Бишкек, ул. Боконбаева 222
                </div>
                <div className="mt-2 text-black/60">Пн-Вс</div>
                <div className="text-black/80 tabular-nums">8:00 — 23:00</div>
              </div>

              <a
                href="https://www.google.com/maps/place/222+%D1%83%D0%BB.+%D0%91%D0%BE%D0%BA%D0%BE%D0%BD%D0%B1%D0%B0%D0%B5%D0%B2%D0%B0,+%D0%91%D0%B8%D1%88%D0%BA%D0%B5%D0%BA+710001/@42.8680354,74.5747241,17z/data=!3m1!4b1!4m6!3m5!1s0x389ec83a48fa7ac9:0x3bfcbba2533a1a3e!8m2!3d42.8680354!4d74.577299!16s%2Fg%2F11lrf38n8j?hl=ru&entry=ttu&g_ep=EgoyMDI2MDMwMS4xIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noreferrer"
                className="shrink-0 w-[92px] h-[92px] rounded-[14px] border border-black/10 overflow-hidden bg-white/40 relative"
                aria-label="Open map"
              >
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage: "url('/map.png')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/15 to-transparent" />

                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="h-7 w-7 rounded-full bg-white/80 border border-black/10 flex items-center justify-center text-black/70 text-sm">
                    ⌖
                  </div>
                </div>
              </a>
            </div>


            <div className="mt-5 grid grid-cols-2 gap-3">
              <a
                href="https://www.google.com/maps/place/222+%D1%83%D0%BB.+%D0%91%D0%BE%D0%BA%D0%BE%D0%BD%D0%B1%D0%B0%D0%B5%D0%B2%D0%B0,+%D0%91%D0%B8%D1%88%D0%BA%D0%B5%D0%BA+710001/@42.8680354,74.5747241,17z/data=!3m1!4b1!4m6!3m5!1s0x389ec83a48fa7ac9:0x3bfcbba2533a1a3e!8m2!3d42.8680354!4d74.577299!16s%2Fg%2F11lrf38n8j?hl=ru&entry=ttu&g_ep=EgoyMDI2MDMwMS4xIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noreferrer"
                className="h-11 inline-flex items-center justify-center rounded-lg bg-black text-[#F7F5F1] text-sm font-medium shadow-[0_8px_18px_rgba(0,0,0,0.18)] hover:opacity-90"
              >
                Открыть карту
              </a>

              <a
                href="https://www.instagram.com/loaf_kg/"
                target="_blank"
                rel="noreferrer"
                className="h-11 inline-flex items-center justify-center rounded-lg border border-black/15 bg-white/30 text-sm font-medium text-black/80 hover:bg-white/50"
              >
                Instagram
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}