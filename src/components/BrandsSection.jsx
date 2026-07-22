import React, { useState } from 'react';
import { 
  ExternalLink, 
  Sparkles, 
  TrendingUp, 
  Check, 
  X, 
  Share2, 
  Video, 
  Grid, 
  ArrowRight 
} from 'lucide-react';

const InstagramIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);

const LinkedinIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.762-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
  </svg>
);

const TwitterIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

export default function BrandsSection() {
  const brands = [
    {
      name: 'Premierex Real Estate',
      handle: '@premierexreal',
      url: 'https://www.instagram.com/premierexreal/',
      category: 'Real Estate & Luxury Properties',
      description: 'Social media management, property marketing content, lead generation campaigns, and real estate branding.',
      metrics: '150–300 Leads/Mo • CPL AED 20-60',
      gradient: 'from-amber-500 via-rose-500 to-purple-600',
      tags: ['Property Reels', 'Lead Ads', 'Luxury Branding'],
    },
    {
      name: 'F2C Contracting',
      handle: '@f2ccontracting',
      url: 'https://www.instagram.com/f2ccontracting/',
      category: 'Villa Renovation & Contracting',
      description: 'Digital marketing, project promotion, service campaigns, and content creation for contracting services.',
      metrics: '80–120 Inquiries/Mo • CPL AED 15-35',
      gradient: 'from-amber-400 to-amber-600',
      tags: ['Renovation Videos', 'WhatsApp Lead Gen', 'B2B Outreach'],
    },
    {
      name: 'Premierex Design',
      handle: '@premierex_design',
      url: 'https://www.instagram.com/premierex_design/',
      category: 'Interior Design & Architecture',
      description: 'Creative content, interior design showcases, branding, and social media marketing.',
      metrics: 'High Engagement • Creative Carousels',
      gradient: 'from-pink-500 to-rose-600',
      tags: ['Design Aesthetics', 'Carousel Posts', 'Brand Identity'],
    },
    {
      name: 'FindHub',
      handle: '@findhub',
      url: 'https://www.instagram.com/findhub/',
      category: 'Vendor Marketplace Platform',
      description: 'Digital presence management, B2B promotional content, and vendor acquisition campaigns.',
      metrics: '60+ Vendor Visits • 20 Onboarded',
      gradient: 'from-sky-400 to-blue-600',
      tags: ['SaaS Growth', 'Vendor Onboarding', 'B2B Content'],
    },
    {
      name: 'The Startup Architect',
      handle: '@the_startup_architect',
      url: 'https://www.instagram.com/the_startup_architect/',
      category: 'Entrepreneurship & Startup Branding',
      description: 'Brand awareness, founder thought leadership, content planning, and organic social media growth.',
      metrics: 'Thought Leadership • Founder Branding',
      gradient: 'from-indigo-500 to-purple-600',
      tags: ['Founder Posts', 'Startup Growth', 'Insights'],
    },
    {
      name: 'Fixolution UAE',
      handle: '@fixolution_uae',
      url: 'https://www.instagram.com/fixolution_uae/',
      category: 'Maintenance & Renovation Services',
      description: 'Marketing campaigns, renovation/service-based content, and lead generation strategies.',
      metrics: 'Service Inquiries • Local SEO & Ads',
      gradient: 'from-emerald-400 to-teal-600',
      tags: ['Service Ads', 'Local Campaigns', 'Customer Reviews'],
    },
  ];

  return (
    <section className="py-16 px-4 sm:px-8 max-w-7xl mx-auto space-y-12">
      
      {/* Header Title */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-800 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-widest mb-2">
            <InstagramIcon className="w-4 h-4 text-pink-400" />
            Page 6 • Brand Portfolio & Social Media Management
          </div>
          <h2 className="text-3xl sm:text-5xl font-black font-heading text-slate-100">
            MANAGED UAE <span className="text-gold-gradient">BRANDS</span> & SOCIAL GROWTH
          </h2>
        </div>
        <p className="text-xs text-slate-400 max-w-sm">
          Click any brand card to view live Instagram pages and verified campaign achievements.
        </p>
      </div>

      {/* 6 Managed Brands 3D Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {brands.map((brand, idx) => (
          <a
            key={idx}
            href={brand.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group glass-card p-6 rounded-3xl border border-slate-800 hover:border-amber-500/40 tilt-card flex flex-col justify-between space-y-6 relative overflow-hidden"
          >
            {/* Ambient Corner Glow */}
            <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${brand.gradient} opacity-10 rounded-full blur-2xl group-hover:opacity-30 transition-opacity`} />

            <div className="space-y-4">
              {/* Header handle & Instagram Icon */}
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 via-pink-500 to-amber-400 p-0.5 shadow-md">
                  <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center text-pink-400">
                    <InstagramIcon className="w-5 h-5" />
                  </div>
                </div>
                <span className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 group-hover:text-amber-400 group-hover:border-amber-500/30 transition-all">
                  <ExternalLink className="w-4 h-4" />
                </span>
              </div>

              <div>
                <h3 className="text-lg font-bold font-heading text-slate-100 group-hover:text-amber-300 transition-colors">
                  {brand.name}
                </h3>
                <div className="text-xs font-mono text-pink-400 font-semibold">{brand.handle}</div>
                <div className="text-[11px] font-semibold text-slate-400 mt-0.5">{brand.category}</div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">
                {brand.description}
              </p>
            </div>

            {/* Bottom Specs & Tags */}
            <div className="space-y-3 pt-4 border-t border-slate-800/80">
              <div className="text-xs font-extrabold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-3 py-1.5 rounded-xl flex items-center justify-between">
                <span>{brand.metrics}</span>
                <Sparkles className="w-3.5 h-3.5" />
              </div>

              <div className="flex flex-wrap gap-1.5">
                {brand.tags.map((tag, i) => (
                  <span key={i} className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-900 border border-slate-800 text-slate-400">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

          </a>
        ))}
      </div>

      {/* Multi-Channel Content Strategy & Before vs After Transformation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6">
        
        {/* Left: Platform Strategy Matrix */}
        <div className="lg:col-span-6 glass-card p-8 rounded-3xl space-y-6">
          <div className="flex items-center gap-3">
            <Share2 className="w-5 h-5 text-sky-400" />
            <h3 className="text-xl font-bold font-heading text-slate-100">Multi-Platform Content Blueprint</h3>
          </div>

          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-pink-400 flex items-center gap-2">
                  <InstagramIcon className="w-4 h-4" /> Instagram Strategy
                </span>
                <span className="text-[10px] text-slate-400">Visual & Video</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Short-form Reels, property walkthroughs, before/after renovation carousels, customer story highlights, and instant lead form call-to-actions.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-sky-400 flex items-center gap-2">
                  <LinkedinIcon className="w-4 h-4" /> LinkedIn Strategy
                </span>
                <span className="text-[10px] text-slate-400">B2B & Executive</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Founder positioning, company milestone announcements, industry insights in UAE real estate/contracting, and procurement B2B networking.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-amber-400 flex items-center gap-2">
                  <TwitterIcon className="w-4 h-4" /> X / Twitter Strategy
                </span>
                <span className="text-[10px] text-slate-400">Thought Leadership</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Thought leadership threads on Dubai property market trends, AI marketing hacks, and performance advertising breakdowns.
              </p>
            </div>
          </div>
        </div>

        {/* Right: Before vs After Transformation Card */}
        <div className="lg:col-span-6 glass-card p-8 rounded-3xl space-y-6 flex flex-col justify-between border-amber-500/20">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <TrendingUp className="w-5 h-5 text-amber-400" />
              <h3 className="text-xl font-bold font-heading text-slate-100">Before vs. After Strategy Impact</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Before Column */}
              <div className="p-5 rounded-2xl bg-rose-500/5 border border-rose-500/20 space-y-3">
                <div className="text-xs font-extrabold text-rose-400 flex items-center gap-1.5">
                  <X className="w-4 h-4" /> BEFORE MY MANAGEMENT
                </div>
                <ul className="space-y-2 text-xs text-slate-300">
                  <li className="flex items-start gap-2">
                    <span className="text-rose-400 font-bold">•</span>
                    <span>No clear content strategy or theme</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-rose-400 font-bold">•</span>
                    <span>Inconsistent posting schedule</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-rose-400 font-bold">•</span>
                    <span>Unoptimized high CPL on Meta Ads</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-rose-400 font-bold">•</span>
                    <span>Zero lead follow-up automation</span>
                  </li>
                </ul>
              </div>

              {/* After Column */}
              <div className="p-5 rounded-2xl bg-emerald-500/5 border border-emerald-500/30 space-y-3">
                <div className="text-xs font-extrabold text-emerald-400 flex items-center gap-1.5">
                  <Check className="w-4 h-4" /> AFTER MY MANAGEMENT
                </div>
                <ul className="space-y-2 text-xs text-slate-200 font-medium">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span>Data-driven monthly content calendar</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span>Predictable low CPL (AED 15-35)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span>150–300 monthly qualified leads</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span>WhatsApp & Sales follow-up system</span>
                  </li>
                </ul>
              </div>

            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-center">
            <span className="text-xs font-bold text-amber-300">
              🚀 Result: Consistent Brand Presence + Scalable Business Revenue Impact
            </span>
          </div>

        </div>

      </div>

    </section>
  );
}
