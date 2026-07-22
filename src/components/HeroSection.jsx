import React from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  MapPin, 
  Zap, 
  Phone, 
  Mail 
} from 'lucide-react';
import abhishekPhoto from '../assets/abhishek.jpg';

export default function HeroSection({ onOpenContact }) {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[85vh] flex items-center justify-center pt-28 pb-16 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Headline, Bio & Specializations */}
        <div className="lg:col-span-7 space-y-8 z-10">
          
          {/* Dubai Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-slate-900/90 border border-amber-500/30 backdrop-blur shadow-lg shadow-amber-500/10">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
            <MapPin className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-bold text-slate-200 uppercase tracking-wider">
              Dubai, UAE • Executive Performance Marketer
            </span>
          </div>

          {/* Name & Title */}
          <div className="space-y-3">
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight font-heading leading-none text-slate-100">
              ABHISHEK <span className="text-gold-gradient">PT</span>
            </h1>
            <p className="text-xl sm:text-2xl font-bold text-amber-300/90 font-heading">
              Digital Marketing Specialist <span className="text-slate-600">|</span> Social Media Manager <span className="text-slate-600">|</span> Performance Marketer
            </p>
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
              Driving revenue growth, high-converting Meta Ads campaigns, and organic social authority for UAE companies across Real Estate, Renovation, SaaS, and Business Services.
            </p>
          </div>

          {/* Quick Contact Chips */}
          <div className="flex flex-wrap items-center gap-3">
            <a 
              href="mailto:abhishekpt98@gmail.com" 
              className="px-4 py-2 rounded-xl bg-slate-900 border border-amber-500/30 text-amber-300 text-xs font-mono font-bold flex items-center gap-2 hover:border-amber-400 transition-all"
            >
              <Mail className="w-3.5 h-3.5 text-amber-400" />
              abhishekpt98@gmail.com
            </a>
            <a 
              href="https://wa.me/971568150714" 
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-xl bg-slate-900 border border-emerald-500/30 text-emerald-300 text-xs font-mono font-bold flex items-center gap-2 hover:border-emerald-400 transition-all"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
              +971 56 815 0714
            </a>
          </div>

          {/* Core Specialization Tags */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              Specialized Core Capabilities
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {[
                'Social Media Strategy',
                'Content Marketing',
                'Meta Ads & Lead Gen',
                'Founder Branding',
                'Performance Analytics',
                'AI-Powered Workflows',
              ].map((spec, i) => (
                <div 
                  key={i} 
                  className="px-3.5 py-1.5 rounded-xl border border-amber-500/20 text-xs font-bold text-slate-200 bg-amber-500/5 transition-all hover:border-amber-400"
                >
                  ✓ {spec}
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={() => scrollToSection('brands-section')}
              className="px-6 py-3.5 rounded-xl bg-gold-gradient text-slate-950 font-extrabold text-sm shadow-xl shadow-amber-500/20 hover:scale-105 transition-all flex items-center gap-2"
            >
              View Managed Brands
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => scrollToSection('contact-section')}
              className="px-6 py-3.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 font-bold text-sm hover:border-amber-400 transition-all flex items-center gap-2"
            >
              <Zap className="w-4 h-4 text-amber-400" />
              Contact Direct
            </button>
          </div>

          {/* Executive Stats Row */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-800/80">
            <div>
              <div className="text-2xl font-black text-amber-400 font-heading">AED 24.25</div>
              <div className="text-xs text-slate-400 font-medium">Lowest Meta Ads CPL</div>
            </div>
            <div>
              <div className="text-2xl font-black text-slate-100 font-heading">150–300</div>
              <div className="text-xs text-slate-400 font-medium">Monthly Real Estate Leads</div>
            </div>
            <div>
              <div className="text-2xl font-black text-amber-300 font-heading">6 UAE Brands</div>
              <div className="text-xs text-slate-400 font-medium">Managed & Scaled</div>
            </div>
          </div>

        </div>

        {/* Right Column: Executive Suit Photo */}
        <div className="lg:col-span-5 relative flex justify-center z-10">
          <div className="absolute inset-0 bg-amber-500/10 rounded-full blur-3xl scale-95 animate-pulse-glow" />
          
          <div className="relative group w-full max-w-sm">
            <div className="absolute -inset-1 rounded-3xl bg-gold-gradient opacity-40 group-hover:opacity-100 blur-sm transition duration-500" />
            
            <div className="relative rounded-3xl bg-slate-900 border border-slate-800 p-2 overflow-hidden shadow-2xl">
              <img
                src={abhishekPhoto}
                alt="Abhishek PT - Digital Marketing Specialist Dubai"
                className="w-full h-[440px] object-cover object-top rounded-2xl filter contrast-[1.05]"
              />
              
              <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-slate-950/90 backdrop-blur border border-amber-500/30 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-amber-400">Abhishek PT</div>
                  <div className="text-[10px] text-slate-300">Digital Marketing Executive</div>
                </div>
                <div className="px-2.5 py-1 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-extrabold text-[11px]">
                  Dubai, UAE
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
