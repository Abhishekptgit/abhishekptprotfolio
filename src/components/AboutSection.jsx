import React, { useState } from 'react';
import { 
  User, 
  CheckCircle, 
  BarChart, 
  Share2, 
  PenTool, 
  Cpu, 
  Award, 
  Building2, 
  Rocket, 
  Sparkles 
} from 'lucide-react';

export default function AboutSection() {
  const [activeTab, setActiveTab] = useState('digital');

  const skillsData = {
    digital: {
      title: 'Digital Marketing & Paid Ads',
      icon: BarChart,
      color: 'from-amber-500 to-amber-600',
      textColor: 'text-amber-400',
      bgLight: 'bg-amber-500/10 border-amber-500/30',
      items: [
        { name: 'Meta Ads Management', level: 95, desc: 'Full-funnel campaigns, retargeting & lookalikes' },
        { name: 'Google Ads (Search & Display)', level: 88, desc: 'High-intent keyword bidding & ad extensions' },
        { name: 'Lead Generation Strategies', level: 96, desc: 'High-converting instant lead forms & landing pages' },
        { name: 'Campaign Optimization & A/B Testing', level: 92, desc: 'Creative testing, audience split testing & copy tweaks' },
        { name: 'Marketing Analytics & Reporting', level: 90, desc: 'CPL, CAC, ROAS tracking & executive dashboards' },
        { name: 'Conversion Tracking & Pixel Setup', level: 90, desc: 'Meta Pixel, Conversions API & Event Manager' },
      ],
    },
    social: {
      title: 'Social Media Management & Growth',
      icon: Share2,
      color: 'from-pink-500 to-rose-600',
      textColor: 'text-pink-400',
      bgLight: 'bg-pink-500/10 border-pink-500/30',
      items: [
        { name: 'End-to-End Content Strategy', level: 94, desc: 'Monthly content pillars, theme grids & storytelling' },
        { name: 'LinkedIn Founder & Brand Building', level: 90, desc: 'Executive posts, thought leadership & B2B networking' },
        { name: 'Instagram Organic Growth', level: 95, desc: 'Hashtag architecture, engagement & viral hook design' },
        { name: 'Short-form Video & Reels Strategy', level: 92, desc: 'Trending audio curation, fast-paced edits & hooks' },
        { name: 'Community Management & DM Lead Captures', level: 88, desc: 'Automated DM flows, prompt inquiry follow-ups' },
      ],
    },
    content: {
      title: 'Content Creation & Copywriting',
      icon: PenTool,
      color: 'from-sky-500 to-blue-600',
      textColor: 'text-sky-400',
      bgLight: 'bg-sky-500/10 border-sky-500/30',
      items: [
        { name: 'High-Converting Copywriting', level: 92, desc: 'Ad copy, headline hooks & CTA optimization' },
        { name: 'Short-Form Video Scriptwriting', level: 90, desc: 'Property tours, service highlights & explainers' },
        { name: 'Instagram Reels & Short Video Production', level: 88, desc: 'Dynamic cuts, text overlays & audio sync' },
        { name: 'Canva Design & Ad Creatives', level: 92, desc: 'Carousel slides, single-image ads & story templates' },
        { name: 'Content Calendars & Scheduling', level: 95, desc: 'Notion & Buffer workflow automation' },
      ],
    },
    ai: {
      title: 'AI Marketing & Autonomous Engines',
      icon: Cpu,
      color: 'from-emerald-500 to-teal-600',
      textColor: 'text-emerald-400',
      bgLight: 'bg-emerald-500/10 border-emerald-500/30',
      items: [
        { name: 'ChatGPT & Claude AI Scripting', level: 96, desc: 'Custom prompts, multi-angle ad copy & personas' },
        { name: 'Google AI & Gemini Flow', level: 92, desc: 'Market intelligence, data mining & audience trends' },
        { name: 'Arena AI & Antigravity Workflows', level: 94, desc: 'Autonomous AI agents, prompt engineering & benchmarking' },
        { name: 'OpenCode AI Technical Automation', level: 90, desc: 'Marketing webhooks, CRM integrations & lead automation' },
        { name: 'CapCut & Canva AI Video Enhancements', level: 90, desc: 'Auto-captions, AI voiceovers & smart auto-framing' },
      ],
    },
  };

  return (
    <section className="py-16 px-4 sm:px-8 max-w-7xl mx-auto space-y-12">
      
      {/* Header Title */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-800 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-widest mb-2">
            <User className="w-4 h-4" />
            Page 1 • Executive Bio & Skill Set
          </div>
          <h2 className="text-3xl sm:text-5xl font-black font-heading text-slate-100">
            ABOUT <span className="text-gold-gradient">ME</span> & CORE COMPETENCIES
          </h2>
        </div>
        <div className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-300">
          📍 UAE Market Expertise • 3+ Years Track Record
        </div>
      </div>

      {/* Bio Overview Box */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left: Detailed Summary Card */}
        <div className="lg:col-span-7 glass-card p-8 rounded-3xl space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />
          
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-amber-400" />
            <h3 className="text-xl font-bold font-heading text-amber-300">Professional Summary</h3>
          </div>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Digital Marketing Specialist with <strong className="text-amber-300">3+ years of proven hands-on experience</strong> managing social media, paid advertising campaigns, content strategies, and high-volume lead generation for UAE-based companies across <strong className="text-slate-100">Real Estate, Renovation/Contracting, SaaS, and Business Services</strong>.
          </p>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Experienced in building authoritative brand presence, generating qualified B2B & B2C inquiries at scalable low CPL, optimizing ad spending performance, and implementing cutting-edge AI-assisted marketing workflows (ChatGPT, Claude AI, Google AI, Arena AI, Antigravity, OpenCode) that multiply team productivity.
          </p>

          {/* Key Value Drivers */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-800">
            {[
              { title: 'Real Estate', sub: 'Luxury Properties' },
              { title: 'Contracting', sub: 'Villa Renovation' },
              { title: 'SaaS / B2B', sub: 'Vendor Platforms' },
              { title: 'Services', sub: 'B2B Procurement' },
            ].map((ind, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-center">
                <div className="text-xs font-bold text-amber-400">{ind.title}</div>
                <div className="text-[10px] text-slate-400">{ind.sub}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Key Stats Summary Grid */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-4">
          <div className="glass-card p-6 rounded-3xl flex flex-col justify-between hover:border-amber-500/40 transition-all">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-400 mb-4">
              <Rocket className="w-5 h-5" />
            </div>
            <div>
              <div className="text-3xl font-black text-slate-100 font-heading">3+ YRS</div>
              <div className="text-xs text-slate-400 font-semibold mt-1">UAE Digital Growth Exp</div>
            </div>
          </div>

          <div className="glass-card p-6 rounded-3xl flex flex-col justify-between hover:border-sky-500/40 transition-all">
            <div className="w-10 h-10 rounded-xl bg-sky-500/20 flex items-center justify-center text-sky-400 mb-4">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <div className="text-3xl font-black text-slate-100 font-heading">6 BRANDS</div>
              <div className="text-xs text-slate-400 font-semibold mt-1">Managed Social Platforms</div>
            </div>
          </div>

          <div className="glass-card p-6 rounded-3xl flex flex-col justify-between hover:border-emerald-500/40 transition-all">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400 mb-4">
              <BarChart className="w-5 h-5" />
            </div>
            <div>
              <div className="text-3xl font-black text-slate-100 font-heading">AED 24.25</div>
              <div className="text-xs text-slate-400 font-semibold mt-1">Best Meta Ads CPL</div>
            </div>
          </div>

          <div className="glass-card p-6 rounded-3xl flex flex-col justify-between hover:border-purple-500/40 transition-all">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-400 mb-4">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <div className="text-3xl font-black text-slate-100 font-heading">AI-FIRST</div>
              <div className="text-xs text-slate-400 font-semibold mt-1">Automated Workflows</div>
            </div>
          </div>
        </div>

      </div>

      {/* Core Skills Interactive Matrix */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold font-heading text-slate-100 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-400" />
            Skill Matrix & Technical Proficiency
          </h3>
          <span className="text-xs text-slate-400 hidden sm:inline">Select category to inspect competencies</span>
        </div>

        {/* Skill Category Selector Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {Object.keys(skillsData).map((key) => {
            const tab = skillsData[key];
            const IconComp = tab.icon;
            const isSelected = activeTab === key;
            return (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`p-4 rounded-2xl border text-left transition-all flex items-center gap-3 ${
                  isSelected
                    ? `bg-slate-900 border-amber-500/50 shadow-lg shadow-amber-500/10 scale-[1.02]`
                    : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${tab.bgLight}`}>
                  <IconComp className={`w-5 h-5 ${tab.textColor}`} />
                </div>
                <div>
                  <div className={`text-xs font-extrabold ${isSelected ? 'text-slate-100' : 'text-slate-300'}`}>
                    {tab.title.split('&')[0]}
                  </div>
                  <div className="text-[10px] text-slate-400">
                    {key === 'digital' ? 'Meta & Google Ads' : key === 'social' ? 'Branding & Growth' : key === 'content' ? 'Reels & Copy' : 'ChatGPT, Claude & AI'}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Category Skill Items List */}
        <div className="glass-card p-8 rounded-3xl border-slate-800 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <div className="flex items-center gap-3">
              {React.createElement(skillsData[activeTab].icon, { className: `w-6 h-6 ${skillsData[activeTab].textColor}` })}
              <h4 className="text-lg font-bold font-heading text-slate-100">
                {skillsData[activeTab].title}
              </h4>
            </div>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-900 text-amber-300 border border-amber-500/20">
              Verified Hands-on Skill
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skillsData[activeTab].items.map((item, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 hover:border-slate-700 transition-all space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-200 flex items-center gap-2">
                    <CheckCircle className="w-3.5 h-3.5 text-amber-400" />
                    {item.name}
                  </span>
                  <span className="text-xs font-mono font-bold text-amber-400">{item.level}%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full bg-gradient-to-r ${skillsData[activeTab].color} transition-all duration-700`} 
                    style={{ width: `${item.level}%` }}
                  />
                </div>
                <p className="text-[11px] text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>

    </section>
  );
}
