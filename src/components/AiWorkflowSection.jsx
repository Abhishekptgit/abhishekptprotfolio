import React, { useState } from 'react';
import { 
  Cpu, 
  Sparkles, 
  ArrowRight, 
  CheckCircle, 
  Layers, 
  Bot, 
  Edit3, 
  CheckSquare, 
  Send, 
  BarChart2,
  Video,
  FileText,
  Palette,
  Code,
  Zap,
  Globe
} from 'lucide-react';

export default function AiWorkflowSection() {
  const [activeStep, setActiveStep] = useState(0);

  const workflowSteps = [
    {
      title: '1. Research & Data Mining',
      icon: Cpu,
      aiTool: 'Google AI + ChatGPT + Claude AI',
      output: 'Audience Pain Points & Offer Positioning',
      desc: 'Use Google AI and Claude AI to analyze competitor ad angles, scrape audience objections, and build high-converting buyer personas for Dubai real estate & renovation buyers.',
    },
    {
      title: '2. Rapid AI Drafting',
      icon: Bot,
      aiTool: 'ChatGPT + Claude AI',
      output: '10x Copy & Video Script Variations',
      desc: 'Generate 10 ad copy variations, 3 video hook scripts, and multi-slide carousel copy outlines in under 15 minutes.',
    },
    {
      title: '3. Arena & Antigravity Prompting',
      icon: Zap,
      aiTool: 'Arena AI + Antigravity Engine',
      output: 'Autonomous AI Workflows & Optimization',
      desc: 'Deploy Antigravity autonomous workflows and Arena AI prompt benchmarking to optimize ad hooks, audience angles, and marketing sequences.',
    },
    {
      title: '4. OpenCode & Technical Integration',
      icon: Code,
      aiTool: 'OpenCode AI Automation',
      output: 'Lead Webhooks & Automated DM Scripts',
      desc: 'Use OpenCode AI to write custom lead capture scripts, webhook integrations between Meta Lead Forms, WhatsApp, and CRM databases.',
    },
    {
      title: '5. Creative Asset Generation',
      icon: Palette,
      aiTool: 'Canva AI + CapCut AI',
      output: 'High-Impact Visuals & Auto-Captioned Reels',
      desc: 'Produce sleek carousels in Canva AI and assemble fast-paced video reels with dynamic auto-captions & sound hooks in CapCut AI.',
    },
    {
      title: '6. Performance & AI Optimization',
      icon: BarChart2,
      aiTool: 'Meta Analytics + Gemini Iteration',
      output: 'CPL Reduction & Winning Creative Scaling',
      desc: 'Analyze CTR, CPL, and conversion metrics. Feed performance data back into AI models to refine future hooks and scale winning campaigns.',
    },
  ];

  const aiTools = [
    {
      name: 'ChatGPT & Claude AI',
      category: 'Text, Copy & Strategic Research',
      icon: FileText,
      color: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
      uses: ['Content Ideation', 'Ad Copywriting', 'Script Creation', 'Persona Research'],
    },
    {
      name: 'Google AI & Gemini',
      category: 'Market Intelligence & Flow',
      icon: Globe,
      color: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
      uses: ['Market Research', 'Data Analysis', 'Audience Mining', 'SEO Strategy'],
    },
    {
      name: 'Arena AI & Antigravity',
      category: 'Autonomous AI Workflows',
      icon: Zap,
      color: 'border-purple-500/30 bg-purple-500/10 text-purple-300',
      uses: ['Autonomous Workflows', 'Prompt Benchmarking', 'Multi-Agent Flow', 'Automation'],
    },
    {
      name: 'OpenCode AI',
      category: 'Code & Webhook Integration',
      icon: Code,
      color: 'border-indigo-500/30 bg-indigo-500/10 text-indigo-300',
      uses: ['Lead Webhooks', 'CRM Automations', 'Custom Scripts', 'API Integrations'],
    },
    {
      name: 'Canva AI',
      category: 'Creative Design & Visuals',
      icon: Palette,
      color: 'border-sky-500/30 bg-sky-500/10 text-sky-300',
      uses: ['Creative Concepts', 'Design Assistance', 'Carousel Layouts', 'Brand Assets'],
    },
    {
      name: 'CapCut AI',
      category: 'Video Editing & Captions',
      icon: Video,
      color: 'border-rose-500/30 bg-rose-500/10 text-rose-300',
      uses: ['Short-Form Reels', 'Auto-Captions', 'Dynamic Cuts', 'Audio Sync'],
    },
  ];

  return (
    <section className="py-16 px-4 sm:px-8 max-w-7xl mx-auto space-y-12">
      
      {/* Header Title */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-800 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-widest mb-2">
            <Cpu className="w-4 h-4" />
            Page 7 • AI Marketing Workflow & Technical Engine
          </div>
          <h2 className="text-3xl sm:text-5xl font-black font-heading text-slate-100">
            AI MARKETING <span className="text-gold-gradient">WORKFLOW</span> PIPELINE
          </h2>
        </div>
        <p className="text-xs text-slate-400 max-w-sm">
          Powered by ChatGPT, Claude AI, Google AI, Arena AI, Antigravity, OpenCode, Canva & CapCut.
        </p>
      </div>

      {/* AI Tools Breakdown Stack */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {aiTools.map((tool, idx) => (
          <div key={idx} className="glass-card p-6 rounded-3xl border border-slate-800 space-y-4 hover:border-amber-500/30 transition-all">
            <div className="flex items-center justify-between">
              <div className={`w-10 h-10 rounded-2xl border flex items-center justify-center font-bold ${tool.color}`}>
                <tool.icon className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-300">
                {tool.category.split('&')[0]}
              </span>
            </div>
            <div>
              <h3 className="text-lg font-bold font-heading text-slate-100">{tool.name}</h3>
              <div className="grid grid-cols-2 gap-2 pt-3">
                {tool.uses.map((use, i) => (
                  <span key={i} className="text-[11px] font-semibold text-slate-300 bg-slate-900/80 px-2.5 py-1 rounded-lg border border-slate-800 flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3 text-amber-400" />
                    {use}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Interactive 6-Step Workflow Diagram */}
      <div className="glass-card p-8 rounded-3xl space-y-8 border-amber-500/20">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold font-heading text-slate-100 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              6-Step AI & Automation Pipeline
            </h3>
            <p className="text-xs text-slate-400">Click any step node to inspect AI tools and output deliverables</p>
          </div>
          <span className="text-xs font-bold text-amber-300 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30">
            Speed + Strategy = High ROAS
          </span>
        </div>

        {/* Step Nodes Bar */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
          {workflowSteps.map((step, idx) => {
            const isSelected = activeStep === idx;
            return (
              <button
                key={idx}
                onClick={() => setActiveStep(idx)}
                className={`p-3 rounded-2xl border text-left transition-all ${
                  isSelected
                    ? 'bg-amber-500/20 border-amber-400 text-slate-100 shadow-lg shadow-amber-500/10 scale-105'
                    : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <div className="text-[10px] font-bold text-amber-400 font-mono">STEP 0{idx + 1}</div>
                <div className="text-xs font-bold font-heading truncate mt-1">{step.title.split('.')[1]}</div>
              </button>
            );
          })}
        </div>

        {/* Active Step Details Panel */}
        <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 font-bold">
                {activeStep + 1}
              </div>
              <h4 className="text-lg font-bold text-slate-100 font-heading">
                {workflowSteps[activeStep].title}
              </h4>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed">
              {workflowSteps[activeStep].desc}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <div className="px-3 py-1 rounded-xl bg-slate-950 border border-slate-800 text-xs text-amber-300 font-semibold flex items-center gap-1.5">
                <Bot className="w-3.5 h-3.5 text-amber-400" />
                Tool: {workflowSteps[activeStep].aiTool}
              </div>
              <div className="px-3 py-1 rounded-xl bg-slate-950 border border-slate-800 text-xs text-sky-300 font-semibold flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-sky-400" />
                Output: {workflowSteps[activeStep].output}
              </div>
            </div>
          </div>

          <div className="md:col-span-4 p-4 rounded-xl bg-slate-950 border border-slate-800 text-center space-y-2">
            <div className="text-xs font-bold text-amber-400 uppercase tracking-wider">Efficiency Gain</div>
            <div className="text-3xl font-black text-slate-100 font-heading">5X FASTER</div>
            <p className="text-[10px] text-slate-400">Content deployment velocity with 0% compromise on quality</p>
          </div>
        </div>

      </div>

    </section>
  );
}
