const stats = [
  { label: 'Выезд на объект', value: 'до 24 часов' },
  { label: 'Формат работ', value: 'под ключ' },
  { label: 'Регион', value: 'Самара и область' },
];

function Hero() {
  return (
    <section id="hero" className="section-card relative scroll-mt-28 overflow-hidden p-8 md:p-12">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,rgba(197,164,109,0.18),transparent_40%)]" />
      <div className="relative grid gap-10 md:grid-cols-2 md:items-center">
        <div className="animate-rise">
          <p className="mb-4 inline-flex rounded-full border border-brand-accent/40 bg-brand-accent/10 px-4 py-1 text-sm text-brand-accentSoft">
            Ландшафт, двор и участок
          </p>
          <h1 className="section-title">
            Проектируем и обустраиваем участок так, чтобы в него хотелось возвращаться
          </h1>
          <p className="section-subtitle max-w-xl">
            От очистки участка и газона до навесов, бассейнов, освещения и мангальной зоны.
            Делаем продуманный ландшафт с акцентом на практичность и стиль.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#cta"
              className="rounded-xl bg-brand-accent px-5 py-3 font-semibold text-[#231a0d] transition hover:bg-brand-accentSoft"
            >
              Получить расчет
            </a>
            <a
              href="#services"
              className="rounded-xl border border-brand-line px-5 py-3 font-semibold text-brand-text transition hover:border-brand-accent/60"
            >
              Смотреть услуги
            </a>
          </div>
        </div>

        <div className="grid gap-3 animate-rise [animation-delay:120ms]">
          {stats.map((item, index) => (
            <article
              key={item.label}
              className="rounded-xl border border-brand-line bg-brand-elevated/80 p-5 shadow-card"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <p className="text-sm uppercase tracking-wide text-brand-muted">{item.label}</p>
              <p className="mt-1 font-display text-3xl font-semibold text-brand-accentSoft">{item.value}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;
