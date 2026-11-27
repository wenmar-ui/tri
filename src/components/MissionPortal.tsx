import { Helmet } from 'react-helmet-async';
import { useState } from 'react';
import { 

  Compass, 
  ShieldCheck, 
  Award, 
  CheckCircle,
  FileText,
  Clock,
  Sparkles,
  ArrowRight,
  ChevronRight,
  BookOpen
} from 'lucide-react';

interface MissionPortalProps {
  onSelectTopic: (brandName: string, topicName: string) => void;
}

export default function MissionPortal({ onSelectTopic }: MissionPortalProps) {
  return (
    <div className="font-sans space-y-0 w-full pt-4">
      <Helmet>
        <title>Mission & Charter | The Retirement Institute</title>
        <meta name="description" content="Objective standards and compliance oversight guidelines." />
        <link rel="canonical" href="https://theretirementinstitute.org/mission" />
        <script type="application/ld+json">
          {JSON.stringify({"@context":"https://schema.org","@type":"WebPage","name":"Mission & Charter","description":"Objective standards and compliance oversight guidelines.","url":"https://theretirementinstitute.org/mission"})}
        </script>
      </Helmet>

      {/* ══════════════════════════════════════════════
          CORE MISSION SUMMARY
      ══════════════════════════════════════════════ */}
      <section className="mb-20">
        <div className="text-center mb-12 space-y-3">
          <span className="inline-flex items-center gap-2 font-mono text-[10px] bg-[#048BD4]/10 text-[#048BD4] border border-[#048BD4]/20 px-4 py-1.5 rounded-full uppercase tracking-widest font-extrabold">
            <Compass className="h-3.5 w-3.5" /> Our Mandate & Charter
          </span>
          <h1 className="font-serif font-black text-4xl md:text-5xl text-slate-900 tracking-tight">
            Our Mission & Purpose
          </h1>
          <p className="text-slate-500 text-sm max-w-2xl mx-auto leading-relaxed">
            The Retirement Institute (TRI) was chartered with a single directive: to shield mature Americans from commercial noise and clarify the complex laws of retirement.
          </p>
        </div>

        {/* Asymmetrical Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center text-left">
          {/* Left panel */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="font-serif font-black text-2xl md:text-3xl text-slate-900 tracking-tight leading-tight">
              An independent educational resource dedicated to retiree clarity.
            </h3>
            <p className="text-slate-655 text-sm leading-relaxed font-sans font-medium">
              We believe that retirement should be a period of financial security and personal dignity. However, navigating the transition is made unnecessarily difficult by high-pressure sales pitches, hidden product fees, and confusing regulatory changes.
            </p>
            <p className="text-slate-655 text-sm leading-relaxed font-sans">
              TRI does not sell financial products, insurance policies, or investment accounts. We provide clear, objective, and mathematically-grounded guides on Medicare, taxes, annuities, and trusts so you can evaluate options with confidence.
            </p>

            <div className="p-5 rounded-2xl border border-[#BCCA4B]/30 bg-[#BCCA4B]/05">
              <p className="text-xs text-slate-700 font-sans leading-relaxed">
                <strong>Our Funding Model:</strong> We are funded through educational grants from vetted local financial sponsors who share our commitment to senior financial literacy. Sponsor branding is clearly isolated, ensuring our guides remain completely objective.
              </p>
            </div>
          </div>

          {/* Right: Asymmetrical skeuo panels */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              {
                title: 'Consumer Defense',
                desc: 'Shielding seniors from predatory marketing and confusing sales jargon by explaining their core federal rights first.',
                icon: <ShieldCheck className="h-5 w-5 text-[#048BD4]" />,
                accent: '#048BD4',
              },
              {
                title: 'Regulatory Simplification',
                desc: 'Translating complex IRS codes, Social Security COLA brackets, and Medicare premiums into step-by-step guides.',
                icon: <Award className="h-5 w-5 text-[#BCCA4B]" />,
                accent: '#BCCA4B',
              },
              {
                title: 'No Commercial Advertisements',
                desc: 'Eliminating all product advertising from our magazine and portal to guarantee completely unbiased editorial columns.',
                icon: <BookOpen className="h-5 w-5 text-[#048BD4]" />,
                accent: '#048BD4',
              },
              {
                title: 'Accessibility First',
                desc: 'Delivering our guides in high-quality large-type print and intuitive, distraction-free digital formats.',
                icon: <Sparkles className="h-5 w-5 text-[#BCCA4B]" />,
                accent: '#BCCA4B',
              },
            ].map((p, i) => (
              <div
                key={i}
                className="skeuo-card-raised p-5 rounded-2xl space-y-3 flex flex-col justify-between"
                style={{ borderTop: `3px solid ${p.accent}` }}
              >
                <div className="h-9 w-9 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center shadow-3xs">
                  {p.icon}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm leading-snug">{p.title}</h4>
                  <p className="text-slate-500 text-xs leading-normal mt-1.5">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          OUR WORK PROCESS / TIMELINE
      ══════════════════════════════════════════════ */}
      <section className="mb-20 relative overflow-hidden rounded-3xl py-16 px-8 md:px-14 bg-gradient-to-b from-[#f8fafc] to-[#EAF3FA] border border-slate-200 shadow-sm">
        <div className="absolute inset-0 opacity-[0.06]"
          style={{ backgroundImage: 'radial-gradient(circle, #048BD4 1.5px, transparent 1.5px)', backgroundSize: '24px 24px' }}
        />

        <div className="relative z-10 text-center">
          <div className="mb-12 space-y-3">
            <span className="inline-flex items-center gap-2 font-mono text-[10px] bg-[#048BD4]/10 text-[#048BD4] border border-[#048BD4]/20 px-4 py-1.5 rounded-full uppercase tracking-widest font-extrabold">
              <Clock className="h-3.5 w-3.5" /> Systematic Education
            </span>
            <h2 className="font-serif font-black text-3xl md:text-4xl text-slate-900 tracking-tight animate-in fade-in duration-300">
              Our Educational Standards
            </h2>
            <p className="text-slate-500 text-sm max-w-2xl mx-auto leading-relaxed">
              How we research, draft, compile, and distribute retirement resources across the United States.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative text-left">
            {[
              {
                step: '01',
                title: 'Official Source Auditing',
                desc: 'We research federal policy changes directly from Medicare.gov, SSA.gov, and IRS guidelines to obtain baseline regulatory facts.'
              },
              {
                step: '02',
                title: 'De-Jargon Drafting',
                desc: 'Our senior writers remove complex financial jargon, creating simple, high-legibility visual summaries and flowcharts.'
              },
              {
                step: '03',
                title: 'Compliance Verification',
                desc: 'Every guide undergoes rigorous mathematical and compliance checks to verify calculations, penalty dates, and rule limits.'
              },
              {
                step: '04',
                title: 'Print & Digital Release',
                desc: 'Guides are published in our ad-free monthly magazine, printed on heavy paper stock, and loaded into our digital archive.'
              }
            ].map((step, i) => (
              <div key={i} className="skeuo-card-raised p-6 rounded-2xl bg-white flex flex-col justify-between space-y-4">
                <div className="flex justify-between items-center">
                  <span className="font-mono font-black text-2xl text-[#048BD4]/30">{step.step}</span>
                  <div className="w-2 h-2 rounded-full bg-[#BCCA4B]" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-slate-900 text-sm leading-snug">{step.title}</h4>
                  <p className="text-slate-500 text-xs leading-relaxed mt-1">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          VOWS CTA BLOCK
      ══════════════════════════════════════════════ */}
      <section className="mb-12 bg-gradient-to-br from-[#0a4d80] via-[#048BD4] to-[#0b6aab] rounded-3xl p-8 lg:p-12 text-white text-left relative overflow-hidden shadow-xl">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)', backgroundSize: '24px 24px' }}
        />
        
        <div className="relative z-10 max-w-3xl space-y-6">
          <span className="inline-flex items-center gap-2 font-mono text-[10px] bg-white/15 border border-white/20 text-white px-3.5 py-1.5 rounded-full uppercase tracking-widest font-extrabold">
            <CheckCircle className="h-3.5 w-3.5" /> OUR PROMISE TO YOU
          </span>
          <h2 className="font-serif font-black text-3xl md:text-4xl leading-tight">
            Vows of The Retirement Institute
          </h2>
          <div className="space-y-4 font-sans text-white/95">
            <div className="flex gap-3 items-start">
              <span className="text-[#BCCA4B] font-bold text-lg leading-none shrink-0 mt-0.5">✓</span>
              <p className="text-sm"><strong>We will never sell or endorse products:</strong> We maintain complete editorial division between retirement education and financial product sales.</p>
            </div>
            <div className="flex gap-3 items-start">
              <span className="text-[#BCCA4B] font-bold text-lg leading-none shrink-0 mt-0.5">✓</span>
              <p className="text-sm"><strong>We will keep our columns 100% ad-free:</strong> No corporate sponsorships will ever influence the plain-English warnings in our magazine pages.</p>
            </div>
            <div className="flex gap-3 items-start">
              <span className="text-[#BCCA4B] font-bold text-lg leading-none shrink-0 mt-0.5">✓</span>
              <p className="text-sm"><strong>We will keep print delivery 100% free:</strong> Local communities deserve accessible print guides delivered direct to their homes without cost.</p>
            </div>
          </div>
          <div className="pt-4 flex flex-col sm:flex-row gap-3">
            <button 
              onClick={() => onSelectTopic('The Retirement Institute', 'Join Mission Support')}
              className="px-6 py-3 rounded-xl font-sans text-xs font-black uppercase tracking-wider text-slate-900 transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 active:scale-95 bg-white shadow-md hover:bg-slate-50"
            >
              <span>Explore Print Options</span>
              <ArrowRight className="w-4 h-4 text-slate-700" />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
