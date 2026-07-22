import React, { useState } from 'react';
import { 
  FileText, 
  CheckCircle2, 
  TrendingUp, 
  AlertCircle, 
  Zap, 
  Layers, 
  Award, 
  ArrowRight,
  ShieldCheck,
  Check
} from 'lucide-react';

export default function CaseStudySection() {
  const [activeTab, setActiveTab] = useState('problem');

  return (
    <section className="py-16 px-4 sm:px-8 max-w-7xl mx-auto space-y-12">
      
      {/* Header Title */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-800 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-widest mb-2">
            <Award className="w-4 h-4" />
            Page 9 • Featured Campaign Case Study
          </div>
          <h2 className="text-3xl sm:text-5xl font-black font-heading text-slate-100">
            FEATURED <span className="text-gold-gradient">CASE STUDY</span>
          </h2>
        </div>
        <div className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-bold text-slate-300">
          🏆 Scaling Meta Ads In The UAE Market
        </div>
      </div>

      {/* Case Study Card Shell */}
      <div className="glass-card rounded-3xl p-8 space-y-8 border-amber-500/30 relative overflow-hidden">
        
        {/* Banner Title */}
        <div className="space-y-3 border-b border-slate-800 pb-6">
          <div className="inline-block px-3 py-1 rounded-full text-xs font-extrabold bg-amber-500/10 text-amber-300 border border-amber-500/30">
            META ADS LEAD GENERATION CASE STUDY
          </div>
          <h3 className="text-2xl sm:text-4xl font-extrabold font-heading text-slate-100">
            "How I Generated Qualified Leads Through Meta Ads for UAE Businesses"
          </h3>
          <p className="text-sm text-slate-300 max-w-3xl">
            A comprehensive breakdown of how strategic audience segmentation, creative A/B testing, and lead form optimization scaled inquiries for Premierex Real Estate & F2C Contracting.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-3">
          {[
            { id: 'problem', label: '1. The Problem', icon: AlertCircle },
            { id: 'solution', label: '2. The Strategy', icon: Zap },
            { id: 'execution', label: '3. Creative Execution', icon: Layers },
            { id: 'results', label: '4. Proven Results', icon: TrendingUp },
          ].map((tab) => {
            const IconComp = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-2.5 rounded-xl border text-xs font-bold flex items-center gap-2 transition-all ${
                  isSelected
                    ? 'bg-amber-500 text-slate-950 border-amber-400 font-extrabold shadow-lg shadow-amber-500/20'
                    : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                <IconComp className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Content Panels */}
        <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-6">
          
          {activeTab === 'problem' && (
            <div className="space-y-4 animate-fadeIn">
              <h4 className="text-lg font-bold font-heading text-rose-400 flex items-center gap-2">
                <AlertCircle className="w-5 h-5" />
                The Core Challenge: High CPL & Low Lead Quality
              </h4>
              <p className="text-sm text-slate-300 leading-relaxed">
                UAE businesses in real estate and renovation were struggling with inconsistent customer inquiries, rising Cost-Per-Lead (CPL), and a high volume of junk leads with invalid phone numbers or unqualified budgets.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                  <div className="text-xs font-bold text-rose-400">Issue 1</div>
                  <div className="text-xs text-slate-300 font-medium">Unpredictable lead volume month-over-month.</div>
                </div>
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                  <div className="text-xs font-bold text-rose-400">Issue 2</div>
                  <div className="text-xs text-slate-300 font-medium">Inflated CPL on broad audience targeting.</div>
                </div>
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                  <div className="text-xs font-bold text-rose-400">Issue 3</div>
                  <div className="text-xs text-slate-300 font-medium">Slow manual follow-ups causing lost deals.</div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'solution' && (
            <div className="space-y-4 animate-fadeIn">
              <h4 className="text-lg font-bold font-heading text-amber-300 flex items-center gap-2">
                <Zap className="w-5 h-5" />
                The Strategic Solution: Precision Targeting & Lead Filtering
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-300">
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                  <div className="font-bold text-amber-400">Targeting High-Income Demographics</div>
                  <p>Segmented audience interests to target high-net-worth UAE residents, investors, and villa owners in premium Dubai communities.</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                  <div className="font-bold text-amber-400">Custom Lead Form Qualification</div>
                  <p>Added custom qualifying questions (e.g. "Expected Timeline?", "Budget Range?") to automatically weed out non-serious applicants.</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'execution' && (
            <div className="space-y-4 animate-fadeIn">
              <h4 className="text-lg font-bold font-heading text-sky-400 flex items-center gap-2">
                <Layers className="w-5 h-5" />
                Creative A/B Testing & Instant WhatsApp Remarketing
              </h4>
              <p className="text-sm text-slate-300 leading-relaxed">
                Created dynamic video walkthrough reels showcasing completed villa renovations and luxury property features. Implemented instant WhatsApp integration so sales reps contacted fresh leads within 5 minutes.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <span className="px-3 py-1.5 rounded-lg bg-sky-500/10 border border-sky-500/30 text-xs text-sky-300 font-bold">
                  ✓ Luxury Video Reels
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-purple-500/10 border border-purple-500/30 text-xs text-purple-300 font-bold">
                  ✓ Instant Lead Forms
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-300 font-bold">
                  ✓ WhatsApp Follow-Up
                </span>
              </div>
            </div>
          )}

          {activeTab === 'results' && (
            <div className="space-y-4 animate-fadeIn">
              <h4 className="text-lg font-bold font-heading text-emerald-400 flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Measurable Impact & CPL Reduction
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-1">
                  <div className="text-xs font-bold text-emerald-400">Lowest CPL</div>
                  <div className="text-3xl font-black text-slate-100 font-heading">AED 24.25</div>
                  <div className="text-[10px] text-slate-300">Verified lead ads</div>
                </div>

                <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-center space-y-1">
                  <div className="text-xs font-bold text-amber-400">Monthly Leads</div>
                  <div className="text-3xl font-black text-slate-100 font-heading">150–300</div>
                  <div className="text-[10px] text-slate-300">Qualified leads/month</div>
                </div>

                <div className="p-5 rounded-2xl bg-sky-500/10 border border-sky-500/30 text-center space-y-1">
                  <div className="text-xs font-bold text-sky-400">Budget Scaled</div>
                  <div className="text-3xl font-black text-slate-100 font-heading">AED 50K+</div>
                  <div className="text-[10px] text-slate-300">Monthly ad spend</div>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>

    </section>
  );
}
