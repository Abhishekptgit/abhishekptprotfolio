import React from 'react';
import { MapPin, Phone, ArrowUpRight, Moon, Sun, Palette } from 'lucide-react';

export default function Navbar({ onOpenContact, reducedMotion, onToggleReducedMotion, theme, onToggleTheme }) {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 py-4 bg-slate-950/90 backdrop-blur-2xl border-b border-slate-800/80 shadow-2xl transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Brand identity */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="w-10 h-10 rounded-xl bg-gold-gradient p-0.5 shadow-lg shadow-amber-500/10 flex items-center justify-center">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center font-extrabold text-amber-400 text-lg font-heading">
              A
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg text-slate-100 tracking-tight font-heading">ABHISHEK PT</span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-300 border border-amber-500/30">
                DUBAI, UAE
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-medium">Digital Marketing & Performance Specialist</p>
          </div>
        </div>

        {/* Clean Smooth-Scroll Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 text-xs font-semibold text-slate-300">
          <button onClick={() => scrollToSection('about-section')} className="hover:text-amber-300 transition-colors">About</button>
          <button onClick={() => scrollToSection('timeline-section')} className="hover:text-amber-300 transition-colors">Experience</button>
          <button onClick={() => scrollToSection('brands-section')} className="hover:text-amber-300 transition-colors">UAE Brands</button>
          <button onClick={() => scrollToSection('meta-section')} className="hover:text-amber-300 transition-colors">Meta Ads</button>
          <button onClick={() => scrollToSection('ai-section')} className="hover:text-amber-300 transition-colors">AI Stack</button>
          <button onClick={() => scrollToSection('casestudy-section')} className="hover:text-amber-300 transition-colors">Case Study</button>
        </nav>

        {/* Executive Action Button */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => scrollToSection('contact-section')}
            className="px-5 py-2.5 rounded-xl bg-gold-gradient text-slate-950 font-extrabold text-xs shadow-xl shadow-amber-500/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
          >
            <Phone className="w-3.5 h-3.5 fill-slate-950" />
            Get In Touch
          </button>
        </div>
        <button
          onClick={onToggleReducedMotion}
          className="p-2 rounded-full bg-slate-800 hover:bg-slate-700 transition-colors"
          title={reducedMotion ? "Enable Animations" : "Reduce Motion"}
        >
          {reducedMotion ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-amber-400" />}
        </button>
        <button
          onClick={onToggleTheme}
          className="p-2 rounded-full bg-slate-800 hover:bg-slate-700 transition-colors"
          title={`Switch theme (current: ${theme})`}
        >
          <Palette className="w-4 h-4 text-amber-400" />
        </button>
      </div>
    </header>
  );
}
