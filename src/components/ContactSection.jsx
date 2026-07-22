import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Send, 
  Award, 
  Wrench, 
  Sparkles, 
  CheckCircle,
  ExternalLink,
  MessageSquare,
  Cpu,
  Bot
} from 'lucide-react';

const LinkedinIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.762-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
  </svg>
);

export default function ContactSection() {
  const [formSent, setFormSent] = useState(false);
  const [formData, setFormData] = useState({ name: '', company: '', message: '' });

  const handleSendMessage = (e) => {
    e.preventDefault();
    setFormSent(true);
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (err) {
      console.log('Confetti triggered');
    }
  };

  const certifications = [
    { title: 'Google Ads Search & Display Certified', issuer: 'Google Analytics Academy', icon: '🎯' },
    { title: 'Meta Blueprint Lead Generation', issuer: 'Meta Ads Manager', icon: '♾️' },
    { title: 'HubSpot Performance Marketing', issuer: 'HubSpot Academy', icon: '🧡' },
    { title: 'AI Marketing & Advanced Workflows', issuer: 'Antigravity & OpenCode AI', icon: '🤖' },
  ];

  const tools = [
    { name: 'Meta Ads Manager', desc: 'Campaign Setup, Retargeting & Lookalikes', icon: '♾️' },
    { name: 'ChatGPT & Claude AI', desc: 'Ad Copy, Scripting & Persona Research', icon: '⚡' },
    { name: 'Google AI & Gemini Flow', desc: 'Data Analytics & Workflow Automation', icon: '🤖' },
    { name: 'Arena AI & Antigravity', desc: 'Autonomous AI Workflows & Prompting', icon: '🌌' },
    { name: 'OpenCode AI', desc: 'Code Integration & Marketing Automations', icon: '💻' },
    { name: 'Canva Pro AI', desc: 'Creative Concepts, Carousels & Design', icon: '🎨' },
    { name: 'CapCut AI', desc: 'Video Editing, Reels & Auto-Captions', icon: '🎬' },
    { name: 'Google Analytics 4', desc: 'Web Analytics & Conversion Funnels', icon: '📊' },
  ];

  return (
    <section className="py-16 px-4 sm:px-8 max-w-7xl mx-auto space-y-16">
      
      {/* Header Title */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-800 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-widest mb-2">
            <Phone className="w-4 h-4" />
            Page 10 • Certifications, AI Tools & Contact
          </div>
          <h2 className="text-3xl sm:text-5xl font-black font-heading text-slate-100">
            LET'S <span className="text-gold-gradient">CONNECT</span> & GROW
          </h2>
        </div>
        <div className="px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          Active In Dubai, UAE
        </div>
      </div>

      {/* Tools Arsenal & Certifications Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Certifications Grid */}
        <div className="lg:col-span-5 glass-card p-8 rounded-3xl space-y-6">
          <div className="flex items-center gap-3">
            <Award className="w-5 h-5 text-amber-400" />
            <h3 className="text-xl font-bold font-heading text-slate-100">Industry Certifications</h3>
          </div>

          <div className="space-y-3">
            {certifications.map((cert, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center gap-4 hover:border-amber-500/40 transition-all">
                <div className="text-2xl">{cert.icon}</div>
                <div>
                  <div className="text-xs font-bold text-slate-100">{cert.title}</div>
                  <div className="text-[10px] text-amber-400 font-semibold">{cert.issuer}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Technical & AI Tools Stack */}
        <div className="lg:col-span-7 glass-card p-8 rounded-3xl space-y-6">
          <div className="flex items-center gap-3">
            <Cpu className="w-5 h-5 text-sky-400" />
            <h3 className="text-xl font-bold font-heading text-slate-100">AI Stack & Marketing Technologies</h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {tools.map((tool, idx) => (
              <div key={idx} className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800/80 hover:border-sky-500/40 transition-all text-center space-y-1">
                <div className="text-xl">{tool.icon}</div>
                <div className="text-xs font-bold text-slate-200">{tool.name}</div>
                <div className="text-[9px] text-slate-400 line-clamp-1">{tool.desc}</div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Main Contact Card & Direct Inquiry Form */}
      <div className="glass-gold p-8 sm:p-12 rounded-3xl border-amber-500/40 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative overflow-hidden">
        
        {/* Left Column: Direct Info & Social Channels */}
        <div className="lg:col-span-6 space-y-8">
          
          <div className="space-y-3">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-300 border border-amber-500/30">
              DUBAI PERFORMANCE MARKETING
            </span>
            <h3 className="text-3xl sm:text-5xl font-black font-heading text-slate-100">
              Ready to Scale Your Brand?
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Whether you need qualified real estate buyer leads, villa renovation inquiries, or full social media management, let's discuss how we can drive results for your business.
            </p>
          </div>

          {/* Contact Details List */}
          <div className="space-y-4">
            
            {/* Phone & WhatsApp */}
            <div className="flex items-center gap-4 text-sm font-semibold text-slate-200">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs text-slate-400 font-normal">Phone / WhatsApp</div>
                <a href="https://wa.me/971568150714" target="_blank" rel="noreferrer" className="text-emerald-300 hover:underline flex items-center gap-2 font-mono text-base">
                  +971 56 815 0714
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-sans">Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-center gap-4 text-sm font-semibold text-slate-200">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs text-slate-400 font-normal">Direct Email</div>
                <a href="mailto:abhishekpt98@gmail.com" className="text-amber-300 hover:underline font-mono text-base">
                  abhishekpt98@gmail.com
                </a>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-center gap-4 text-sm font-semibold text-slate-200">
              <div className="w-10 h-10 rounded-xl bg-sky-500/20 border border-sky-500/30 flex items-center justify-center text-sky-400">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs text-slate-400 font-normal">Location</div>
                <div>Dubai, United Arab Emirates</div>
              </div>
            </div>

          </div>

        </div>

        {/* Right Column: Instant Message Form */}
        <div className="lg:col-span-6 glass-card p-8 rounded-3xl border-slate-800 space-y-6">
          
          <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
            <MessageSquare className="w-5 h-5 text-amber-400" />
            <h4 className="text-lg font-bold font-heading text-slate-100">Send Direct Inquiry</h4>
          </div>

          {formSent ? (
            <div className="p-8 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-3 animate-fadeIn">
              <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto text-xl">
                ✓
              </div>
              <h5 className="text-lg font-bold text-emerald-300">Message Received!</h5>
              <p className="text-xs text-slate-300">
                Thank you for getting in touch. Abhishek PT will respond to your inquiry promptly at <strong className="text-amber-300">abhishekpt98@gmail.com</strong> or via <strong className="text-emerald-300">+971 56 815 0714</strong>.
              </p>
              <button 
                onClick={() => setFormSent(false)} 
                className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-bold text-slate-300 hover:text-slate-100"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSendMessage} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Your Name / Business Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Real Estate Developer / Contracting Agency"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Email / Mobile Number</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. +971 56 815 0714 or abhishekpt98@gmail.com"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Project Details / Inquiry</label>
                <textarea
                  rows="3"
                  required
                  placeholder="Describe your marketing goals, lead target, or role opportunity..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-amber-400"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-slate-950 font-extrabold text-xs shadow-lg shadow-amber-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                Submit Direct Inquiry
              </button>
            </form>
          )}

        </div>

      </div>

    </section>
  );
}
