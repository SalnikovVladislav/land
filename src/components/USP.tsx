const usps = [
  {
    title: 'Понятный процесс',
    text: 'Фиксируем этапы работ, сроки и смету до старта. Без хаоса и постоянных переделок.',
  },
  {
    title: 'Дизайн + инженерия',
    text: 'Сочетаем визуал участка с практикой: дренаж, автополив, свет и удобная логистика зон.',
  },
  {
    title: 'Единая команда',
    text: 'Проектирование, поставка материалов и реализация под ключ в одном подрядчике.',
  },
];

function USP() {
  return (
    <section className="mt-12 md:mt-16">
      <p className="text-sm uppercase tracking-[0.25em] text-brand-moss">Преимущества</p>
      <h2 className="section-title mt-2 text-3xl md:text-4xl">Почему выбирают нас</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {usps.map((item) => (
          <article key={item.title} className="section-card p-6">
            <h3 className="font-display text-2xl font-semibold text-brand-accentSoft">{item.title}</h3>
            <p className="mt-3 text-brand-muted">{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default USP;

