import { useCallback, useEffect, useRef, useState } from 'react';
import { GlobalFooter } from './components/GlobalFooter';
import { GlobalHeader } from './components/GlobalHeader';
import { QuoteCalculatorModal } from './components/QuoteCalculatorModal';
import { VoiceAssistantWidget } from './components/VoiceAssistantWidget';
import { RouterProvider, useRouter } from './lib/router';
import {
  AreaDetailPage,
  AreasPage,
  ContactPage,
  GetQuotePage,
  PrivacyPage,
  ProjectDetailPage,
  ProjectsPage,
  ReviewsPage,
} from './pages/CorePages';
import { HomePage } from './pages/HomePage';
import {
  CostGuidePage,
  FaqPage,
  HowWeWorkPage,
  ProblemGuidePage,
  QuestionsPage,
  TeamPage,
  WhyUsPage,
} from './pages/KnowledgePages';
import { ServiceDetailPage, ServicesPage } from './pages/ServicesPages';

function AppShell() {
  const { pathname } = useRouter();
  const barRef = useRef<HTMLDivElement>(null);

  const [calculatorOpen, setCalculatorOpen] = useState(false);
  const [calculatorService, setCalculatorService] = useState<string | undefined>(undefined);
  const [voiceOpen, setVoiceOpen] = useState(false);

  const openCalculator = useCallback((serviceTitle?: string) => {
    setCalculatorService(serviceTitle);
    setCalculatorOpen(true);
  }, []);

  const closeCalculator = useCallback(() => {
    setCalculatorOpen(false);
  }, []);

  useEffect(() => {
    let ticking = false;
    const updateScroll = () => {
      const docEl = document.documentElement;
      const maxScroll = Math.max(1, docEl.scrollHeight - window.innerHeight);
      const scrollRatio = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${scrollRatio})`;
      }
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateScroll);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  const renderPage = () => {
    if (pathname === '/') {
      return <HomePage onOpenCalculator={openCalculator} />;
    }
    if (pathname === '/services') {
      return <ServicesPage onOpenCalculator={openCalculator} />;
    }
    if (pathname.startsWith('/services/')) {
      const slug = pathname.replace('/services/', '').split('/')[0];
      return <ServiceDetailPage slug={slug} onOpenCalculator={openCalculator} />;
    }
    if (pathname === '/areas') {
      return <AreasPage onOpenCalculator={openCalculator} />;
    }
    if (pathname.startsWith('/areas/')) {
      const slug = pathname.replace('/areas/', '').split('/')[0];
      return <AreaDetailPage slug={slug} onOpenCalculator={openCalculator} />;
    }
    if (pathname === '/projects' || pathname === '/our-work') {
      return <ProjectsPage onOpenCalculator={openCalculator} />;
    }
    if (pathname.startsWith('/projects/')) {
      const slug = pathname.replace('/projects/', '').split('/')[0];
      return <ProjectDetailPage slug={slug} onOpenCalculator={openCalculator} />;
    }
    if (pathname === '/reviews') {
      return <ReviewsPage onOpenCalculator={openCalculator} />;
    }
    if (pathname === '/why-us' || pathname === '/about') {
      return <WhyUsPage onOpenCalculator={openCalculator} />;
    }
    if (pathname === '/how-we-work') {
      return <HowWeWorkPage onOpenCalculator={openCalculator} />;
    }
    if (pathname === '/team') {
      return <TeamPage onOpenCalculator={openCalculator} />;
    }
    if (pathname.startsWith('/costs/')) {
      const slug = pathname.replace('/costs/', '').split('/')[0];
      return <CostGuidePage slug={slug} onOpenCalculator={openCalculator} />;
    }
    if (pathname.startsWith('/problems/')) {
      const slug = pathname.replace('/problems/', '').split('/')[0];
      return <ProblemGuidePage slug={slug} onOpenCalculator={openCalculator} />;
    }
    if (pathname === '/faq') {
      return <FaqPage onOpenCalculator={openCalculator} />;
    }
    if (pathname === '/questions') {
      return <QuestionsPage onOpenCalculator={openCalculator} />;
    }
    if (pathname === '/get-quote') {
      return <GetQuotePage onOpenCalculator={openCalculator} />;
    }
    if (pathname === '/contact') {
      return <ContactPage onOpenCalculator={openCalculator} />;
    }
    if (pathname === '/privacy') {
      return <PrivacyPage />;
    }
    return <HomePage onOpenCalculator={openCalculator} />;
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="bar" ref={barRef} aria-hidden="true" />
      <GlobalHeader
        onOpenCalculator={openCalculator}
        onOpenVoiceAssistant={() => setVoiceOpen(true)}
      />

      <main id="main-content">{renderPage()}</main>

      <GlobalFooter onOpenCalculator={openCalculator} />

      <QuoteCalculatorModal
        isOpen={calculatorOpen}
        initialServiceTitle={calculatorService}
        onClose={closeCalculator}
      />

      <VoiceAssistantWidget
        isOpen={voiceOpen}
        onOpenChange={setVoiceOpen}
        onOpenCalculator={() => openCalculator()}
      />
    </>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  );
}
