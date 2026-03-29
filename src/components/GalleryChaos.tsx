const gallery = [
  '/images/gallery/yard-1.jpg',
  '/images/gallery/yard-2.jpg',
  '/images/gallery/yard-3.jpg',
  '/images/gallery/yard-4.jpg',
  '/images/gallery/yard-5.jpg',
  '/images/gallery/yard-6.jpg',
  '/images/gallery/yard-7.jpg',
  '/images/gallery/yard-8.jpg',
];

const itemClasses = [
  'md:col-span-2 md:row-span-2 rotate-[-2deg]',
  'md:col-span-1 md:row-span-1 rotate-[2deg]',
  'md:col-span-1 md:row-span-2 rotate-[-1deg]',
  'md:col-span-2 md:row-span-1 rotate-[1deg]',
  'md:col-span-1 md:row-span-1 rotate-[2deg]',
  'md:col-span-1 md:row-span-1 rotate-[-2deg]',
  'md:col-span-2 md:row-span-1 rotate-[1deg]',
  'md:col-span-1 md:row-span-1 rotate-[-1deg]',
];

function GalleryChaos() {
  return (
    <section id="gallery" className="mt-14 scroll-mt-28 md:mt-20">
      <h2 className="section-title text-4xl md:text-5xl">Стилистика и настроение проекта</h2>
      <p className="section-subtitle">
        Подобрали подборку в формате чуть хаотичной коллажной сетки, чтобы визуально показать
        разнообразие форм, фактур и сценариев двора.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-4 md:auto-rows-[170px]">
        {gallery.map((src, index) => (
          <figure key={src} className={`photo-chaos h-64 md:h-auto ${itemClasses[index]}`}>
            <img
              src={src}
              alt={`Референс ландшафтного стиля ${index + 1}`}
              loading="lazy"
              className="h-full w-full object-cover transition duration-500 hover:scale-[1.03]"
            />
          </figure>
        ))}
      </div>
    </section>
  );
}

export default GalleryChaos;

