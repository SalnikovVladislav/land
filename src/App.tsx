import CTA from './components/CTA';
import GalleryChaos from './components/GalleryChaos';
import HeroCollage from './components/HeroCollage';
import Navbar from './components/Navbar';
import ProcessStrip from './components/ProcessStrip';
import ProjectsMosaic from './components/ProjectsMosaic';
import ServicesFlow from './components/ServicesFlow';

function App() {
  return (
    <div className="min-h-screen bg-brand-bg text-brand-text">
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 pb-14 pt-24 md:px-10 md:pb-24 md:pt-36">
        <HeroCollage />
        <ServicesFlow />
        <GalleryChaos />
        <ProjectsMosaic />
        <ProcessStrip />
        <CTA />
      </main>
      <footer className="border-t border-brand-line bg-brand-surface/80 px-6 py-8 text-sm text-brand-muted md:px-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <p>Landscape Studio, Самара и область</p>
          <div className="flex gap-4">
            <a className="transition hover:text-brand-accentSoft" href="/privacy.html" target="_blank" rel="noreferrer">
              Политика конфиденциальности
            </a>
            <a
              className="transition hover:text-brand-accentSoft"
              href="/personal-data-consent.html"
              target="_blank"
              rel="noreferrer"
            >
              Согласие на обработку данных
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
