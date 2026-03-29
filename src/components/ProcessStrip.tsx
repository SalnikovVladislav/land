const steps = [
  {
    title: 'Заявка и звонок',
    text: 'Уточняем площадь, задачи и желаемый стиль.',
  },
  {
    title: 'Выезд и концепт',
    text: 'Снимаем исходные данные и готовим концепцию.',
  },
  {
    title: 'Смета и этапы',
    text: 'Формируем стоимость и календарь работ.',
  },
  {
    title: 'Реализация',
    text: 'Выполняем работы по согласованному плану.',
  },
];

function ProcessStrip() {
  return (
    <section className="mt-14 md:mt-20">
      <div className="section-card p-6 md:p-8">
        <p className="text-sm uppercase tracking-[0.24em] text-brand-moss">Как работаем</p>
        <div className="mt-5 grid gap-4 md:grid-cols-4">
          {steps.map((step, index) => (
            <article key={step.title} className="rounded-2xl border border-brand-line bg-brand-elevated/70 p-4">
              <p className="text-sm font-semibold text-brand-accent">0{index + 1}</p>
              <h3 className="mt-2 font-display text-2xl text-brand-text">{step.title}</h3>
              <p className="mt-1 text-sm text-brand-muted">{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProcessStrip;

