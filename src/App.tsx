import CTA from './components/CTA';
import FAQ from './components/FAQ';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import Services from './components/Services';
import USP from './components/USP';

function App() {
  return (
    <div className="min-h-screen bg-brand-bg text-brand-text">
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 pb-12 pt-28 md:px-10 md:pb-20 md:pt-32">
        <Hero />
        <Services />
        <USP />
        <Projects />
        <FAQ />
        <CTA />
      </main>
      <footer className="border-t border-brand-line/80 bg-brand-surface/50 px-6 py-8 text-sm text-brand-muted md:px-10">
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
