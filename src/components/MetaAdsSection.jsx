import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  CartesianGrid 
} from 'recharts';
import { 
  Target, 
  TrendingUp, 
  Zap, 
  CheckCircle, 
  DollarSign, 
  Users, 
  Filter, 
  Layers, 
  PieChart 
} from 'lucide-react';

export default function MetaAdsSection() {
  
  // Data for CPL and Lead Volume Chart across verticals
  const performanceData = [
    { industry: 'Villa Renovation (F2C)', leads: 110, cpl: 24.25, spend: 2667, color: '#f59e0b' },
    { industry: 'Real Estate Off-Plan', leads: 240, cpl: 35.00, spend: 8400, color: '#38bdf8' },
    { industry: 'Luxury Villas', leads: 180, cpl: 48.50, spend: 8730, color: '#ec4899' },
    { industry: 'SaaS / ERP Platform', leads: 65, cpl: 42.00, spend: 2730, color: '#10b981' },
    { industry: 'Maintenance Services', leads: 95, cpl: 18.50, spend: 1757, color: '#8b5cf6' },
  ];

  const fullFunnelSteps = [
    {
      step: '1. Audience Research & Segmentation',
      desc: 'High-income UAE demographics, expat investors, villa owners, and custom lookalike audiences.',
      icon: Users,
      color: 'border-amber-500/40 bg-amber-500/10 text-amber-300',
    },
    {
      step: '2. Creative A/B Testing & Hook Design',
      desc: 'Testing luxury property walk-through reels, carousel ads, and before/after renovation visuals.',
      icon: Target,
      color: 'border-sky-500/40 bg-sky-500/10 text-sky-300',
    },
    {
      step: '3. Lead Form & Landing Page Optimization',
      desc: 'Instant lead forms with qualifying questions (budget range, location, timeline) to filter junk leads.',
      icon: Filter,
      color: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
    },
    {
      step: '4. Instant Sales & WhatsApp Retargeting',
      desc: 'Automated instant lead notification to sales reps and WhatsApp remarketing campaigns.',
      icon: Zap,
      color: 'border-purple-500/40 bg-purple-500/10 text-purple-300',
    },
  ];

  return (
    <section className="py-16 px-4 sm:px-8 max-w-7xl mx-auto space-y-12">
      
      {/* Header Title */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-800 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-widest mb-2">
            <Target className="w-4 h-4" />
            Pages 5 & 8 • Paid Advertising Portfolio & Meta Ads Performance
          </div>
          <h2 className="text-3xl sm:text-5xl font-black font-heading text-slate-100">
            META ADS <span className="text-gold-gradient">EXPERIENCE</span> & METRICS
          </h2>
        </div>
        <div className="px-4 py-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold">
          🔥 Benchmark Low CPL: AED 24.25
        </div>
      </div>

      {/* Key Metric Highlights Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-gold p-6 rounded-3xl space-y-2 relative overflow-hidden">
          <div className="text-xs font-bold text-amber-400 uppercase tracking-wider">Lowest CPL Achieved</div>
          <div className="text-4xl font-black text-slate-100 font-heading">AED 24.25</div>
          <p className="text-[11px] text-slate-400 font-medium">Active Meta lead gen campaigns in Dubai</p>
        </div>

        <div className="glass-card p-6 rounded-3xl space-y-2 relative overflow-hidden border-sky-500/30">
          <div className="text-xs font-bold text-sky-400 uppercase tracking-wider">Monthly Lead Volume</div>
          <div className="text-4xl font-black text-slate-100 font-heading">150–300</div>
          <p className="text-[11px] text-slate-400 font-medium">Qualified leads/month per active account</p>
        </div>

        <div className="glass-card p-6 rounded-3xl space-y-2 relative overflow-hidden border-emerald-500/30">
          <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Managed Monthly Budgets</div>
          <div className="text-4xl font-black text-slate-100 font-heading">AED 50K+</div>
          <p className="text-[11px] text-slate-400 font-medium">Scalable budget allocations & ROAS tracking</p>
        </div>

        <div className="glass-card p-6 rounded-3xl space-y-2 relative overflow-hidden border-purple-500/30">
          <div className="text-xs font-bold text-purple-400 uppercase tracking-wider">Campaign Test Batches</div>
          <div className="text-4xl font-black text-slate-100 font-heading">7–22+ Leads</div>
          <p className="text-[11px] text-slate-400 font-medium">Low test spend (AED 339-619 per batch)</p>
        </div>
      </div>

      {/* Recharts Analytics Visualization */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Monthly Lead Output vs CPL Chart */}
        <div className="lg:col-span-8 glass-card p-8 rounded-3xl space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold font-heading text-slate-100 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-amber-400" />
                Industry Performance & CPL Benchmarking
              </h3>
              <p className="text-xs text-slate-400">Monthly leads generated vs Average Cost Per Lead (AED)</p>
            </div>
            <span className="text-[10px] font-mono font-bold px-3 py-1 bg-slate-900 border border-slate-800 rounded-lg text-slate-300">
              UAE Meta Ads Data
            </span>
          </div>

          <div className="h-72 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={performanceData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" opacity={0.6} />
                <XAxis dataKey="industry" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#f8fafc' }}
                  formatter={(value, name) => [
                    name === 'cpl' ? `AED ${value}` : `${value} Leads`,
                    name === 'cpl' ? 'Cost Per Lead (CPL)' : 'Monthly Lead Output'
                  ]}
                />
                <Bar dataKey="leads" fill="#f59e0b" radius={[6, 6, 0, 0]} name="leads" />
                <Bar dataKey="cpl" fill="#38bdf8" radius={[6, 6, 0, 0]} name="cpl" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="flex items-center justify-center gap-8 text-xs font-semibold pt-2">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-sm bg-amber-500" />
              <span className="text-slate-300">Monthly Lead Volume</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-sm bg-sky-400" />
              <span className="text-slate-300">Avg Cost Per Lead (CPL in AED)</span>
            </div>
          </div>
        </div>

        {/* Right: Core Campaign Skills Grid */}
        <div className="lg:col-span-4 glass-card p-8 rounded-3xl space-y-6 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold font-heading text-slate-100 mb-4 flex items-center gap-2">
              <Zap className="w-5 h-5 text-amber-400" />
              Meta Ads Execution Arsenal
            </h3>
            
            <div className="space-y-3">
              {[
                { title: 'Audience Research', desc: 'Precision targeting of high-net-worth UAE residents & expats' },
                { title: 'Creative A/B Testing', desc: 'Rapid iteration of video hooks, carousels, and copy angles' },
                { title: 'Copywriting & Hooks', desc: 'High-converting ad copy focused on direct business outcomes' },
                { title: 'Budget Optimization', desc: 'Advantage+ budget allocation and bid strategy tuning' },
                { title: 'Lead Tracking', desc: 'CRM Integration, Meta Pixel, Conversions API tracking' },
                { title: 'Performance Reporting', desc: 'Executive weekly dashboards on CPL, CAC, and ROI' },
              ].map((skill, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-start gap-3">
                  <CheckCircle className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                  <div>
                    <div className="text-xs font-bold text-slate-200">{skill.title}</div>
                    <div className="text-[10px] text-slate-400">{skill.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-center">
            <span className="text-[11px] font-bold text-amber-300">
              End-to-End Campaign Setup, Briefing, Segmenting & Reporting
            </span>
          </div>
        </div>

      </div>

      {/* Full-Funnel Advertising Strategy Roadmap */}
      <div className="space-y-6">
        <h3 className="text-xl font-bold font-heading text-slate-100">
          Full-Funnel Campaign Architecture
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {fullFunnelSteps.map((step, idx) => (
            <div key={idx} className="glass-card p-6 rounded-3xl border border-slate-800 space-y-4 relative overflow-hidden">
              <div className={`w-10 h-10 rounded-2xl border flex items-center justify-center font-bold ${step.color}`}>
                <step.icon className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold font-heading text-slate-100">{step.step}</h4>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
