import React, { useState, useEffect } from 'react';
import BackgroundParticles from './components/BackgroundParticles';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import TimelineSection from './components/TimelineSection';
import BrandsSection from './components/BrandsSection';
import MetaAdsSection from './components/MetaAdsSection';
import AiWorkflowSection from './components/AiWorkflowSection';
// import RoiCalculator from './components/RoiCalculator'; // Removed per user request
import CaseStudySection from './components/CaseStudySection';
import ContactSection from './components/ContactSection';
import { ArrowUp } from 'lucide-react';


export default function App() {
  const [reducedMotion, setReducedMotion] = React.useState(() => {
    // Initialize from localStorage or default to false
    const saved = window.localStorage.getItem('reducedMotion');
    return saved === 'true';
  });

  const [theme, setTheme] = React.useState(() => {
    // possible values: 'dark', 'gold', 'cyan'
    return window.localStorage.getItem('theme') || 'dark';
  });

  const toggleReducedMotion = () => {
    setReducedMotion(prev => {
      const next = !prev;
      window.localStorage.setItem('reducedMotion', next);
      return next;
    });
  };

  const toggleTheme = () => {
    setTheme(prev => {
      const next = prev === 'dark' ? 'gold' : prev === 'gold' ? 'cyan' : 'dark';
      window.localStorage.setItem('theme', next);
      return next;
    });
  };

  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Apply theme class to root element
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('theme-dark', 'theme-gold', 'theme-cyan');
    root.classList.add(`theme-${theme}`);
  }, [theme]);

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-[#07090e]' : theme === 'gold' ? 'bg-[#1a1a1a]' : 'bg-[#0a0f1a]'} text-slate-100 relative selection:bg-amber-500/30 selection:text-amber-300`}>
      
      {/* Dynamic Ambient Particles Engine */}
      { !reducedMotion && <BackgroundParticles /> }

      {/* Sticky Executive Navbar */}
      <Navbar
        onOpenContact={() => {
          const contactEl = document.getElementById('contact-section');
          if (contactEl) contactEl.scrollIntoView({ behavior: 'smooth' });
        }}
        reducedMotion={reducedMotion}
        onToggleReducedMotion={toggleReducedMotion}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {/* Main Single Continuous Executive Page */}
      <main className="relative z-10 space-y-16 pb-24">
        <div id="hero-section"><HeroSection onOpenContact={() => {}} /></div>
        <div id="about-section"><AboutSection /></div>
        <div id="timeline-section"><TimelineSection /></div>
        <div id="brands-section"><BrandsSection /></div>
        <div id="meta-section"><MetaAdsSection /></div>
        <div id="ai-section"><AiWorkflowSection /></div>
        <div id="casestudy-section"><CaseStudySection /></div>
        <div id="contact-section"><ContactSection /></div>
      </main>

      {/* Floating Scroll-to-Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-50 p-3 rounded-2xl bg-gold-gradient text-slate-950 shadow-xl shadow-amber-500/20 hover:scale-110 active:scale-95 transition-all"
          title="Scroll to Top"
        >
          <ArrowUp className="w-5 h-5 font-bold" />
        </button>
      )}

      {/* Footer Executive Signature Bar */}
      <footer className="relative z-10 border-t border-slate-900 bg-slate-950 py-8 px-4 sm:px-8 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-slate-200">Abhishek PT</span>
            <span>• Digital Marketing & Performance Specialist • Dubai, UAE</span>
          </div>
          <div>
            © {new Date().getFullYear()} Abhishek PT Executive Portfolio. All rights reserved.
          </div>
        </div>
      </footer>

    </div>
  );
}
