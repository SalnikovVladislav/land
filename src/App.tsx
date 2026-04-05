import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import DecorativeLayer from './components/DecorativeLayer';
import FloatingMenu from './components/FloatingMenu';
import GiftBanner from './components/GiftBanner';
import QuizPopup from './components/QuizPopup';
import SiteFooter from './components/SiteFooter';
import SiteHeader from './components/SiteHeader';
import { servicePages } from './content';
import HomePage from './pages/HomePage';
import PersonalDataConsent from './pages/PersonalDataConsent';
import PrivacyPolicy from './pages/PrivacyPolicy';
import ServicePage from './pages/ServicePage';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [showHeaderGiftBadge, setShowHeaderGiftBadge] = useState(false);

  return (
    <BrowserRouter>
      <div className="relative min-h-screen bg-brand-bg text-brand-text">
        <ScrollToTop />
        <SiteHeader showGiftBadge={showHeaderGiftBadge} onGiftClick={() => setIsQuizOpen(true)} />
        <main className="relative isolate z-[1] mx-auto max-w-6xl px-2 pb-14 pt-6 sm:px-3 sm:pt-8 md:px-6 md:pb-24 md:pt-10">
          <DecorativeLayer />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/personal-data-consent" element={<PersonalDataConsent />} />
            {servicePages.map((page) => (
              <Route key={page.slug} path={page.slug} element={<ServicePage content={page} />} />
            ))}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <SiteFooter />
        <FloatingMenu />
        <GiftBanner 
          onOpenQuiz={() => setIsQuizOpen(true)} 
          onShowHeaderBadge={() => setShowHeaderGiftBadge(true)} 
        />
        <QuizPopup isOpen={isQuizOpen} onClose={() => setIsQuizOpen(false)} />
      </div>
    </BrowserRouter>
  );
}

export default App;
