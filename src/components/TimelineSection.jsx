import React, { useState } from 'react';
import { 
  Building, 
  Calendar, 
  MapPin, 
  CheckCircle2, 
  TrendingUp, 
  Briefcase, 
  ArrowUpRight,
  ShieldCheck,
  ChevronDown,
  Layers,
  Users,
  Target
} from 'lucide-react';

export default function TimelineSection() {
  const [expandedId, setExpandedId] = useState('f2c');

  const experiences = [
    {
      id: 'f2c',
      company: 'F2C Contracting',
      role: 'Digital Marketing Specialist / Business Development',
      period: '2024 – 2026',
      location: 'Dubai, UAE',
      badge: 'Contracting & Renovation Leader',
      color: 'amber',
      overview: 'Specialized construction and villa renovation firm offering Villa Renovation, Painting, Waterproofing, and MEP maintenance across Dubai.',
      responsibilities: [
        'Developed end-to-end digital marketing and lead acquisition strategies for high-ticket renovation services',
        'Managed Meta Ads campaigns targeting luxury villa owners and property managers in Dubai',
        'Executed multi-channel lead outreach: Meta Ads, WhatsApp Marketing, Email Outreach, and Procurement Research',
        'Built automated marketing analytics reporting systems to track cost-per-inquiry and conversion rate',
        'Supported business development activities by acquiring procurement leads for commercial projects',
      ],
      achievements: [
        'Generated 80–120 monthly qualified inquiries',
        'Maintained ultra-efficient CPL between AED 15 – 35',
        'Created high-converting video reels & photo showcases of completed villa renovations',
        'Established reporting dashboards for executive board reviews',
      ],
      metrics: [
        { label: 'Monthly Inquiries', value: '80–120' },
        { label: 'Target CPL Range', value: 'AED 15–35' },
        { label: 'Lead Channels', value: 'Meta + WhatsApp' },
      ],
    },
    {
      id: 'premierex',
      company: 'Premierex Group / Premierex Real Estate',
      role: 'Digital Marketing Executive → Team Leader → Sales Manager',
      period: '2023 – 2025',
      location: 'Dubai, UAE',
      badge: 'Real Estate & Property Marketing',
      color: 'sky',
      overview: 'Promoted from Marketing Executive to Team Leader and Sales Manager, managing luxury property marketing and ad budgets from AED 5,000 to AED 50,000/month.',
      responsibilities: [
        'Formulated luxury real estate property marketing campaigns across Meta (Instagram & Facebook)',
        'Designed high-end property creatives, video walkthrough scripts, and instant lead form funnels',
        'Managed and optimized monthly advertising spend ranging from AED 5,000 up to AED 50,000+',
        'Established sales support lead qualification processes and customer follow-up workflows',
        'Led team coordination between marketing execution and real estate sales closing reps',
      ],
      achievements: [
        'Generated 150–300 qualified property buyer leads per month',
        'Achieved CPL range of AED 20 – 60 on luxury off-plan & ready properties',
        'Improved overall lead quality through strict custom audience testing and demographic targeting',
        'Structured scalable campaign frameworks adopted across Premierex Group',
      ],
      metrics: [
        { label: 'Monthly Leads', value: '150–300' },
        { label: 'CPL Achieved', value: 'AED 20–60' },
        { label: 'Monthly Ad Budget', value: 'AED 5K–50K' },
      ],
    },
    {
      id: 'findhub',
      company: 'FindHub Vendor Platform',
      role: 'Digital Marketing & Growth Support',
      period: '2024',
      location: 'Dubai, UAE',
      badge: 'SaaS Marketplace Platform',
      color: 'emerald',
      overview: 'Marketplace platform connecting B2B vendors with customers across business services.',
      responsibilities: [
        'Developed B2B vendor acquisition and digital growth strategy',
        'Created vendor onboarding presentations, promotional content, and digital campaign plans',
        'Executed field growth visits to onboard local business suppliers onto the platform',
      ],
      achievements: [
        'Visited 60+ commercial vendors in Dubai to establish platform partnerships',
        'Successfully registered and onboarded 20 active vendors in initial growth phase',
        'Established standardized vendor acquisition framework for field sales reps',
      ],
      metrics: [
        { label: 'Vendor Visits', value: '60+' },
        { label: 'Vendors Onboarded', value: '20' },
        { label: 'Focus Area', value: 'Vendor Acquisition' },
      ],
    },
    {
      id: 'tech',
      company: 'Loops ERP, Evnito & Fixolution UAE',
      role: 'Digital Marketing & SaaS Strategy Specialist',
      period: '2023 – 2026',
      location: 'Dubai, UAE',
      badge: 'SaaS & Technical Service Portfolio',
      color: 'purple',
      overview: 'Provided digital strategy, content calendars, and performance lead generation across ERP SaaS platforms and technical service providers.',
      responsibilities: [
        'Formulated SaaS content strategy and social media planning for Loops ERP',
        'Created lead generation campaigns and B2B communication materials for Evnito',
        'Executed service-based marketing campaigns and renovation lead gen for Fixolution UAE',
      ],
      achievements: [
        'Built consistent lead funnels for technical maintenance and ERP software inquiries',
        'Elevated social media brand authority through structured educational carousels',
      ],
      metrics: [
        { label: 'Projects Managed', value: '3 Tech/Service Brands' },
        { label: 'Scope', value: 'Full-Funnel Growth' },
      ],
    },
  ];

  return (
    <section className="py-16 px-4 sm:px-8 max-w-7xl mx-auto space-y-12">
      
      {/* Header Title */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-800 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-widest mb-2">
            <Briefcase className="w-4 h-4" />
            Pages 2–4 • Career Timeline & Track Record
          </div>
          <h2 className="text-3xl sm:text-5xl font-black font-heading text-slate-100">
            CAREER <span className="text-gold-gradient">TIMELINE</span> & UAE EXPERIENCE
          </h2>
        </div>
        <p className="text-xs text-slate-400 max-w-sm">
          Hands-on leadership across Dubai Real Estate, Construction & Renovation, B2B SaaS, and Business Services.
        </p>
      </div>

      {/* Timeline Accordion Cards */}
      <div className="space-y-6">
        {experiences.map((exp) => {
          const isExpanded = expandedId === exp.id;
          return (
            <div
              key={exp.id}
              className={`glass-card rounded-3xl border transition-all duration-300 overflow-hidden ${
                isExpanded 
                  ? 'border-amber-500/50 shadow-2xl shadow-amber-500/10' 
                  : 'border-slate-800 hover:border-slate-700'
              }`}
            >
              {/* Card Header Bar */}
              <div
                onClick={() => setExpandedId(isExpanded ? null : exp.id)}
                className="p-6 sm:p-8 cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-6 select-none"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500/20 to-sky-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400 font-extrabold text-lg shrink-0">
                    <Building className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-xl sm:text-2xl font-bold font-heading text-slate-100">{exp.company}</h3>
                      <span className="px-3 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/10 text-amber-300 border border-amber-500/30">
                        {exp.badge}
                      </span>
                    </div>
                    <div className="text-sm font-semibold text-sky-400 mt-1">{exp.role}</div>
                    <div className="flex items-center gap-4 text-xs text-slate-400 mt-1">
                      <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-slate-400" /> {exp.period}</span>
                      <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-slate-400" /> {exp.location}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  {/* Quick Metric Pills */}
                  <div className="hidden sm:flex items-center gap-3">
                    {exp.metrics.slice(0, 2).map((m, i) => (
                      <div key={i} className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-center">
                        <div className="text-xs font-black text-amber-400">{m.value}</div>
                        <div className="text-[9px] text-slate-400 uppercase font-medium">{m.label}</div>
                      </div>
                    ))}
                  </div>

                  <button className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300">
                    <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isExpanded ? 'rotate-180 text-amber-400' : ''}`} />
                  </button>
                </div>
              </div>

              {/* Expanded Details Body */}
              {isExpanded && (
                <div className="px-6 pb-8 sm:px-8 pt-2 border-t border-slate-800/80 space-y-8 animate-fadeIn">
                  
                  <p className="text-slate-300 text-sm leading-relaxed bg-slate-900/50 p-4 rounded-2xl border border-slate-800">
                    {exp.overview}
                  </p>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    
                    {/* Responsibilities */}
                    <div className="space-y-4">
                      <h4 className="text-xs font-bold text-sky-400 uppercase tracking-wider flex items-center gap-2">
                        <Layers className="w-4 h-4" /> Core Marketing Responsibilities
                      </h4>
                      <ul className="space-y-2.5">
                        {exp.responsibilities.map((resp, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                            <span className="w-1.5 h-1.5 rounded-full bg-sky-400 mt-2 shrink-0" />
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Verified Achievements */}
                    <div className="space-y-4">
                      <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-2">
                        <TrendingUp className="w-4 h-4" /> Proven Key Achievements
                      </h4>
                      <div className="space-y-2.5">
                        {exp.achievements.map((ach, idx) => (
                          <div key={idx} className="p-3 rounded-xl bg-amber-500/5 border border-amber-500/20 flex items-start gap-3">
                            <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                            <span className="text-xs sm:text-sm font-semibold text-slate-200">{ach}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>

                </div>
              )}
            </div>
          );
        })}
      </div>

    </section>
  );
}
