import React, { useState } from 'react';
import { 
  Calculator, 
  DollarSign, 
  TrendingUp, 
  Users, 
  Target, 
  Zap, 
  BarChart,
  Sparkles,
  PieChart
} from 'lucide-react';

export default function RoiCalculator() {
  const [budget, setBudget] = useState(5000);
  const [industry, setIndustry] = useState('contracting');

  const industryProfiles = {
    contracting: {
      name: 'Villa Renovation & Contracting',
      avgCpl: 25,
      convRate: 15,
      avgDealValue: 45000,
      channels: 'Meta Ads (70%) + WhatsApp (30%)',
    },
    realEstate: {
      name: 'Dubai Real Estate & Luxury Off-Plan',
      avgCpl: 40,
      convRate: 8,
      avgDealValue: 120000,
      channels: 'Meta Lead Ads (65%) + Google Search (35%)',
    },
    saas: {
      name: 'SaaS Platform & B2B Software',
      avgCpl: 42,
      convRate: 12,
      avgDealValue: 18000,
      channels: 'LinkedIn (40%) + Meta Ads (60%)',
    },
    services: {
      name: 'Maintenance & Technical Services',
      avgCpl: 18,
      convRate: 20,
      avgDealValue: 8500,
      channels: 'Meta Local Ads (80%) + WhatsApp (20%)',
    },
  };

  const currentProfile = industryProfiles[industry];
  const projectedLeads = Math.floor(budget / currentProfile.avgCpl);
  const estimatedDeals = Math.max(1, Math.floor((projectedLeads * currentProfile.convRate) / 100));
  const estimatedPipelineValue = estimatedDeals * currentProfile.avgDealValue;

  return (
    <section className="py-16 px-4 sm:px-8 max-w-7xl mx-auto space-y-12">
      
      {/* Header Title */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-800 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-widest mb-2">
            <Calculator className="w-4 h-4" />
            Page 8 • Interactive Lead & Budget Yield Simulator
          </div>
          <h2 className="text-3xl sm:text-5xl font-black font-heading text-slate-100">
            MARKETING <span className="text-gold-gradient">ROI</span> CALCULATOR
          </h2>
        </div>
        <p className="text-xs text-slate-400 max-w-sm">
          Simulate campaign ad spend and project lead yields based on Abhishek PT's historical UAE benchmark data.
        </p>
      </div>

      {/* Main Interactive Calculator Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left Column: Budget Controls & Industry Selector */}
        <div className="lg:col-span-6 glass-card p-8 rounded-3xl space-y-6">
          
          <div className="flex items-center gap-3">
            <DollarSign className="w-5 h-5 text-amber-400" />
            <h3 className="text-xl font-bold font-heading text-slate-100">Configure Campaign Budget</h3>
          </div>

          {/* Industry Dropdown / Buttons */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Select Target Industry:</label>
            <div className="grid grid-cols-2 gap-2">
              {Object.keys(industryProfiles).map((key) => (
                <button
                  key={key}
                  onClick={() => setIndustry(key)}
                  className={`p-3 rounded-xl border text-xs font-bold text-left transition-all ${
                    industry === key
                      ? 'bg-amber-500/20 border-amber-400 text-amber-300 shadow-md'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {industryProfiles[key].name.split('&')[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Budget Slider */}
          <div className="space-y-4 pt-4 border-t border-slate-800">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">Monthly Ad Spend:</span>
              <span className="text-2xl font-black text-amber-400 font-heading">
                AED {budget.toLocaleString()}
              </span>
            </div>

            <input
              type="range"
              min="1000"
              max="50000"
              step="500"
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              className="w-full h-3 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-amber-400 border border-slate-800"
            />

            <div className="flex justify-between text-[10px] text-slate-400 font-mono">
              <span>AED 1,000 (Test Spend)</span>
              <span>AED 25,000</span>
              <span>AED 50,000 (Scale)</span>
            </div>
          </div>

          {/* Recommended Channels */}
          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1.5">
            <div className="text-[11px] font-bold text-sky-400 flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5" /> Recommended Channel Allocation:
            </div>
            <div className="text-xs font-semibold text-slate-200">
              {currentProfile.channels}
            </div>
          </div>

        </div>

        {/* Right Column: Projected Results Dashboard */}
        <div className="lg:col-span-6 space-y-6">
          
          <div className="glass-gold p-8 rounded-3xl space-y-6 border-amber-500/30">
            <div className="flex items-center justify-between border-b border-amber-500/20 pb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-400" />
                <h3 className="text-lg font-bold font-heading text-amber-300">Projected Campaign Yield</h3>
              </div>
              <span className="text-[11px] font-mono font-bold px-2.5 py-1 bg-amber-500/20 rounded-md text-amber-300">
                UAE Market Benchmark
              </span>
            </div>

            <div className="grid grid-cols-2 gap-6">
              
              <div className="p-4 rounded-2xl bg-slate-950/80 border border-amber-500/20 space-y-1">
                <div className="text-[10px] text-slate-400 uppercase font-bold">Projected Monthly Leads</div>
                <div className="text-3xl font-black text-amber-400 font-heading">{projectedLeads} Leads</div>
                <div className="text-[10px] text-amber-300">@ AED {currentProfile.avgCpl} Target CPL</div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950/80 border border-sky-500/20 space-y-1">
                <div className="text-[10px] text-slate-400 uppercase font-bold">Est. Closed Deals</div>
                <div className="text-3xl font-black text-sky-400 font-heading">{estimatedDeals} Deals</div>
                <div className="text-[10px] text-sky-300">@ {currentProfile.convRate}% Conv. Rate</div>
              </div>

            </div>

            {/* Estimated Pipeline Revenue Card */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-emerald-950/80 to-slate-950 border border-emerald-500/40 space-y-2">
              <div className="flex items-center justify-between text-xs text-emerald-400 font-bold uppercase tracking-wider">
                <span>Estimated Pipeline Opportunity Value</span>
                <TrendingUp className="w-4 h-4" />
              </div>
              <div className="text-3xl sm:text-4xl font-black text-emerald-300 font-heading">
                AED {estimatedPipelineValue.toLocaleString()}
              </div>
              <p className="text-[11px] text-slate-300">
                Based on average deal value of AED {currentProfile.avgDealValue.toLocaleString()} in {currentProfile.name}.
              </p>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
