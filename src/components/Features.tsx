const features = [
	{
		title: 'Быстрый старт',
		text: 'Чистая структура проекта без лишней сложности, чтобы сразу перейти к контенту.',
	},
	{
		title: 'Адаптив из коробки',
		text: 'Сетка и отступы уже настроены под мобильные, планшеты и десктоп.',
	},
	{
		title: 'Поддержка роста',
		text: 'Компоненты легко расширять, когда лендинг превращается в полноценный сайт.',
	},
];

function Features() {
	return (
		<section id="features" className="mt-10 scroll-mt-28 md:mt-14">
			<h2 className="text-2xl font-semibold md:text-3xl">
				Что ты получаешь на старте
			</h2>
			<div className="mt-6 grid gap-4 md:grid-cols-3">
				{features.map((feature) => (
					<article key={feature.title} className="section-card p-6">
						<h3 className="text-lg font-semibold text-cyan-200">
							{feature.title}
						</h3>
						<p className="mt-2 text-slate-300">{feature.text}</p>
					</article>
				))}
			</div>
		</section>
	);
}

export default Features;

