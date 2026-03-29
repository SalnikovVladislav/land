const faq = [
  {
    q: 'Можно ли заказать только одну услугу?',
    a: 'Да. Можно начать с точечной задачи: автополив, газон, освещение или мощение.',
  },
  {
    q: 'Вы делаете работы под ключ?',
    a: 'Да, берем весь цикл: проект, материалы, монтаж, финальная сдача объекта.',
  },
  {
    q: 'Сколько стоит старт проекта?',
    a: 'Стоимость зависит от площади, рельефа и набора работ. Предварительную оценку дадим после заявки.',
  },
  {
    q: 'В каких городах работаете?',
    a: 'Основной фокус: Самара и Самарская область. Выезды в соседние регионы обсуждаются отдельно.',
  },
];

function FAQ() {
  return (
    <section id="faq" className="mt-12 scroll-mt-28 md:mt-16">
      <h2 className="section-title text-3xl md:text-4xl">Частые вопросы</h2>
      <div className="mt-6 grid gap-3">
        {faq.map((item) => (
          <details key={item.q} className="section-card p-5 open:border-brand-accent/40 open:bg-brand-elevated/90">
            <summary className="cursor-pointer font-display text-2xl font-semibold text-brand-text">{item.q}</summary>
            <p className="mt-3 text-brand-muted">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export default FAQ;

