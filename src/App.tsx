import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AMBASSADOR_FORM_URL, ASSOCIATE_APPLICATION_URL } from './config/links';
import { PARKED } from './config/parked';
import { isConfigured } from './config/setup';
import { ThemeProvider } from './components/ThemeProvider';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { SetupChecklist } from './components/SetupChecklist';
import { ReferralModalProvider } from './components/ReferralModal';
import { initRefTracking } from './lib/track';
import { HomePage } from './pages/HomePage';
import { BeyondThePaperPage } from './pages/BeyondThePaperPage';
import { HelpDeskPage } from './pages/HelpDeskPage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { ResearchSupportPage as ProgramPage } from './pages/ResearchSupportPage';
import { AboutPage } from './pages/AboutPage';
import { FaqPage } from './pages/FaqPage';
import { ContactPage } from './pages/ContactPage';
import { JoinPage } from './pages/JoinPage';
import { ReferPage } from './pages/ReferPage';
// import { PrivacyPage } from './pages/PrivacyPage';
// import { TermsPage } from './pages/TermsPage';
import { NotFoundPage } from './pages/NotFoundPage';

function ScrollHandler() {
  const { pathname, hash, search } = useLocation();

  useEffect(() => {
    initRefTracking();
  }, [search]);

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

export default function App() {
  useEffect(() => {
    initRefTracking();
  }, []);

  const hasJoinLinks =
    isConfigured(ASSOCIATE_APPLICATION_URL) || isConfigured(AMBASSADOR_FORM_URL);

  return (
    <ThemeProvider>
      <BrowserRouter>
        <ReferralModalProvider>
          <ScrollHandler />
          <div className="min-h-screen flex flex-col bg-[var(--surface-base)] text-[var(--text-primary)]">
            <Header />
            <div className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/beyond-the-paper" element={<BeyondThePaperPage />} />
                <Route path="/help-desk" element={<HelpDeskPage />} />
                <Route
                  path="/how-it-works"
                  element={
                    PARKED.howItWorksPage ? <HowItWorksPage /> : <Navigate to="/program" replace />
                  }
                />
                <Route path="/program" element={<ProgramPage />} />
                <Route
                  path="/research-support"
                  element={<Navigate to="/program#who-its-for" replace />}
                />
                <Route
                  path="/who-we-help"
                  element={<Navigate to="/program#who-its-for" replace />}
                />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/faq" element={<FaqPage />} />
                <Route path="/refer" element={<ReferPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route
                  path="/join"
                  element={hasJoinLinks ? <JoinPage /> : <Navigate to="/" replace />}
                />
                {/* <Route path="/privacy" element={<PrivacyPage />} />
                <Route path="/terms" element={<TermsPage />} /> */}
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </div>
            <Footer />
            <SetupChecklist />
          </div>
        </ReferralModalProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
}
