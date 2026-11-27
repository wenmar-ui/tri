import { Helmet } from 'react-helmet-async';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {

  Scale,
  ShieldCheck,
  Lock,
  FileText,
  Award,
  Users,
  Layers,
  ArrowRight,
  Phone,
  HelpCircle,
  Clock,
  Sparkles,
  BookOpen,
  ChevronDown,
  AlertTriangle,
  Heart,
  Briefcase,
  FileCheck,
  EyeOff,
  DollarSign
} from 'lucide-react';

interface TrustPortalProps {
  onSelectTopic: (brandName: string, topicName: string) => void;
}

/* ─────────────────────────────────────────────────────────────────────
   DATA
   ───────────────────────────────────────────────────────────────────── */
const benefits = [
  {
    title: 'Increased Privacy',
    desc: 'Unlike a Will, which becomes a matter of public record when filed in probate court, a Living Trust remains private. Your assets and beneficiaries are not disclosed.',
    metric: '100% Confidential',
    color: '#0f172a', // Deep slate/navy
    icon: <EyeOff className="h-6 w-6 text-slate-400" />,
  },
  {
    title: 'Efficient Administration',
    desc: 'Avoid court-administered probate processes entirely. Trust assets can be managed and distributed by your Successor Trustee in weeks rather than months or years.',
    metric: 'Court Bypass',
    color: '#BCCA4B', // Gold/brand-green
    icon: <Clock className="h-6 w-6 text-[#6e7724]" />,
  },
  {
    title: 'Family Convenience',
    desc: 'Ensure your loved ones do not have to deal with complex legal bureaucracy, estate disputes, and court filings during a time of emotional grieving.',
    metric: 'Zero Legal Hassle',
    color: '#0b6aab', // Royal blue
    icon: <Heart className="h-6 w-6 text-blue-500" />,
  },
  {
    title: 'Legacy Preservation',
    desc: 'Structure specific directives detailing how your wealth supports multiple generations. Fund education, buy first homes, or support grandchildren under your conditions.',
    metric: 'Generational Control',
    color: '#0f172a',
    icon: <Award className="h-6 w-6 text-slate-400" />,
  },
  {
    title: 'Distribution Control',
    desc: 'Establish distribution milestones rather than releasing a lump-sum inheritance, preventing wealth dissipation and promoting responsible stewardship.',
    metric: 'Milestone Payouts',
    color: '#BCCA4B',
    icon: <Layers className="h-6 w-6 text-[#6e7724]" />,
  },
  {
    title: 'Incapacity Protection',
    desc: 'Specify clear directives for managing your health and financial assets if you become incapacitated, avoiding court-ordered conservatorships.',
    metric: 'Guardianship Avoidance',
    color: '#0b6aab',
    icon: <ShieldCheck className="h-6 w-6 text-blue-500" />,
  },
];

const comparisonStrategies = [
  {
    name: 'Last Will & Testament',
    type: 'Probate-Exposed Directive',
    desc: 'A simple legal document listing asset distribution. While easier to set up, it does not prevent probate and only takes effect after death, offering no lifetime incapacity protection.',
    probate: 'High (Required for asset validation)',
    privacy: 'None (Becomes public court record)',
    speed: 'Slow (Typically 9 to 18 months in court)',
    incapacity: 'No protection (Requires separate Power of Attorney)',
    cost: 'High back-end fees (Probate attorney/executor cuts)',
    bestFor: 'Simple estates with minor asset value and no real estate.',
    color: '#64748b', // Slate
  },
  {
    name: 'Revocable Living Trust',
    type: 'Luxury Wealth Vehicle',
    desc: 'A legal entity created to hold ownership of your assets. It bypasses probate court entirely, keeps your distributions private, manages incapacity, and runs continuously.',
    probate: 'None (Assets transfer directly to heirs)',
    privacy: 'High (Private family contract)',
    speed: 'Fast (Asset distribution in days or weeks)',
    incapacity: 'Full protection (Successor Trustee steps in instantly)',
    cost: 'Moderate front-end (Back-end probate fees eliminated)',
    bestFor: 'Homeowners, families, and estates seeking asset protection.',
    color: '#1080C5', // Premium Blue
  },
];

const processSteps = [
  {
    step: '1',
    title: 'Establish the Trust',
    desc: 'Draft the trust agreement with customized distribution directives, appointing your Successor Trustee.',
  },
  {
    step: '2',
    title: 'Transfer Assets (Funding)',
    desc: 'Change ownership names of bank accounts, properties, and investments into the name of the Trust.',
  },
  {
    step: '3',
    title: 'Manage Assets',
    desc: 'Maintain full control as the Grantor and Trustee. Buy, sell, or modify assets exactly as before.',
  },
  {
    step: '4',
    title: 'Succession Action',
    desc: 'If you become incapacitated or pass away, your Successor Trustee steps in without court approval.',
  },
  {
    step: '5',
    title: 'Direct Legacy Payout',
    desc: 'Heirs receive their inheritance privately according to your structured milestones, bypassing probate.',
  },
];

const faqs = [
  {
    question: 'What is a Revocable Living Trust?',
    answer: 'A Revocable Living Trust is a legal contract that holds title to your assets for your benefit while you are alive, and outlines exactly how they should be managed and distributed when you pass away. Because you name yourself as Trustee, you maintain total control over your assets. The trust is "revocable," meaning you can change or dissolve it at any time.',
  },
  {
    question: 'How does a Living Trust avoid probate court?',
    answer: 'Probate court only oversees assets held in the name of a deceased individual. When you transfer assets into your Living Trust (called "funding the trust"), you technically transfer the title from your individual name to the name of the trust. Since the trust does not die, assets held within it bypass probate entirely, allowing your Successor Trustee to distribute them directly to beneficiaries.',
  },
  {
    question: 'What is the difference between a Will and a Living Trust?',
    answer: 'A Will is a document that states who should receive your assets after death, but it must go through probate court before anything can be distributed. It is public, offers no protection during your lifetime if you become incapacitated, and does not help fund ongoing legacy instructions. A Living Trust is private, bypasses probate, takes effect immediately during your lifetime, and protects your assets in the event of incapacity.',
  },
  {
    question: 'What is a Successor Trustee?',
    answer: 'A Successor Trustee is a person or institution you appoint to manage the trust assets if you become incapacitated or pass away. Unlike an Executor of a Will, who must be approved and supervised by a probate judge, a Successor Trustee can step in and take action immediately, according to the private rules set in your trust agreement.',
  },
  {
    question: 'Do I lose control of my assets in a Living Trust?',
    answer: 'No. As long as you are alive and mentally capable, you serve as the Trustee of your revocable trust. You retain absolute control over all your assets. You can buy, sell, spend, trade, or give away any asset in the trust, and you can add, change, or remove beneficiaries at any time.',
  },
  {
    question: 'Is a trust only for wealthy individuals?',
    answer: 'No. While trusts are used by wealthy families for asset protection and distribution milestones, anyone who owns a home or has minor children can benefit from a trust. Avoiding the costly probate process, maintaining privacy, and preventing assets from being distributed in a single lump-sum to young heirs are common needs for middle-class families.',
  },
];

export default function TrustPortal({ onSelectTopic }: TrustPortalProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activeComparison, setActiveComparison] = useState(1);

  return (
    <div className="font-sans space-y-0 w-full pt-4">
      <Helmet>
        <title>Estate & Living Trusts | The Retirement Institute</title>
        <meta name="description" content="Principles of estate preservation, living trusts vs. probate, private asset transfer corridors, and legacy audits." />
        <link rel="canonical" href="https://theretirementinstitute.org/trust" />
        <script type="application/ld+json">
          {JSON.stringify({"@context":"https://schema.org","@type":"WebPage","name":"Estate & Living Trusts","description":"Principles of estate preservation, living trusts vs. probate, private asset transfer corridors, and legacy audits.","url":"https://theretirementinstitute.org/trust"})}
        </script>
      </Helmet>

      {/* ══════════════════════════════════════════════
          WHY PROBATE CAN BE CHALLENGING
      ══════════════════════════════════════════════ */}
      <section className="mb-20">
        <div className="text-center mb-12 space-y-3">
          <span className="inline-flex items-center gap-2 font-mono text-[10px] bg-[#1080C5]/10 text-[#1080C5] border border-[#1080C5]/20 px-4 py-1.5 rounded-full uppercase tracking-widest font-extrabold">
            <Scale className="h-3.5 w-3.5" /> PROBATE SYSTEM REALITIES
          </span>
          <h1 className="font-serif font-black text-4xl md:text-5xl text-slate-900 tracking-tight">
            Why Probate Can Be Challenging
          </h1>
          <p className="text-slate-500 text-sm max-w-2xl mx-auto leading-relaxed">
            The legal process of verifying a Will in probate court is designed for creditor resolution, not family convenience. It presents several structural obstacles.
          </p>
        </div>

        {/* Asymmetrical layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left panel */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <h3 className="font-serif font-black text-2xl md:text-3xl text-slate-900 tracking-tight leading-tight">
              A simple Will does not avoid the probate process.
            </h3>
            <p className="text-slate-655 text-sm leading-relaxed font-sans font-medium">
              A common misconception is that having a Will keeps your family out of court. In reality, a Will is merely a letter of instruction to the probate judge, requiring court intervention to authorize asset transfers.
            </p>
            <p className="text-slate-655 text-sm leading-relaxed font-sans">
              During this public proceeding, creditors are invited to file claims, legal notices must be published, and family assets are frozen under court custody, leading to months of delays.
            </p>

            <div className="p-5 rounded-2xl border border-amber-200 bg-amber-50/20">
              <p className="text-xs text-amber-900 font-sans leading-relaxed">
                <strong>Public Record Exposure:</strong> Once filed in probate, a Will becomes a public document. Anyone can view your asset lists, outstanding debts, and beneficiary distributions, exposing your family details to solicitors and the public.
              </p>
            </div>
          </div>

          {/* Right: Asymmetrical skeuo panels */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              {
                title: 'Court Supervision',
                desc: 'Every transaction requires approval from a probate judge, taking power out of your family’s hands.',
                icon: <Scale className="h-5 w-5 text-[#1080C5]" />,
                accent: '#1080C5',
              },
              {
                title: 'Potential Delays',
                desc: 'National probate proceedings average 9 to 18 months, during which family assets can be restricted.',
                icon: <Clock className="h-5 w-5 text-[#BCCA4B]" />,
                accent: '#BCCA4B',
              },
              {
                title: 'Administrative Costs',
                desc: 'Court fees, statutory attorney cuts, and executor costs can deplete 3% to 7% of your estate value.',
                icon: <DollarSign className="h-5 w-5 text-[#0b6aab]" />,
                accent: '#0b6aab',
              },
              {
                title: 'Family Complications',
                desc: 'Public court filings can invite dispute from disgruntled relatives, leading to costly estate litigation.',
                icon: <AlertTriangle className="h-5 w-5 text-[#1080C5]" />,
                accent: '#1080C5',
              },
            ].map((p, i) => (
              <div
                key={i}
                className="skeuo-card-raised p-5 rounded-2xl space-y-3 flex flex-col justify-between text-left"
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
          UNDERSTANDING REVOCABLE LIVING TRUSTS
      ══════════════════════════════════════════════ */}
      <section className="mb-20">
        <div className="text-center mb-12 space-y-3">
          <span className="inline-flex items-center gap-2 font-mono text-[10px] bg-[#BCCA4B]/25 text-[#6e7724] border border-[#BCCA4B]/35 px-4 py-1.5 rounded-full uppercase tracking-widest font-extrabold">
            <BookOpen className="h-3.5 w-3.5" /> LEGACY INSTRUMENTS
          </span>
          <h2 className="font-serif font-black text-4xl md:text-5xl text-slate-900 tracking-tight">
            Understanding Revocable Living Trusts
          </h2>
          <p className="text-slate-500 text-sm max-w-2xl mx-auto leading-relaxed">
            A Living Trust operates as a private contract that separates legal ownership from beneficial use. Here is how the entity is structured.
          </p>
        </div>

        {/* Visual interconnected skeuo modules */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              step: '1',
              title: 'The Grantor',
              desc: 'You create the trust contract and transfer your properties or accounts into it. You maintain absolute control as long as you are mentally fit.',
              icon: <FileCheck className="h-6 w-6 text-[#1080C5]" />,
            },
            {
              step: '2',
              title: 'The Trustee',
              desc: 'The party responsible for managing trust assets. You name yourself as the primary Trustee, ensuring no third-party control occurs during your lifetime.',
              icon: <Briefcase className="h-6 w-6 text-[#0b6aab]" />,
            },
            {
              step: '3',
              title: 'The Successor',
              desc: 'The trusted individual or corporate fiduciary you choose to step in and manage your trust if you become incapacitated or pass away.',
              icon: <Users className="h-6 w-6 text-[#BCCA4B]" />,
            },
            {
              step: '4',
              title: 'The Beneficiaries',
              desc: 'Your children, spouse, or favorite charities who receive trust distributions privately according to your precise timeline and conditions.',
              icon: <Award className="h-6 w-6 text-[#1080C5]" />,
            },
          ].map((item, i) => (
            <div key={i} className="relative group text-left">
              <div className="skeuo-card-raised p-6 rounded-3xl h-full flex flex-col justify-between space-y-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div className="flex justify-between items-start">
                  <span className="font-mono text-3xl font-black text-[#1080C5]/10 group-hover:text-[#1080C5]/20 select-none">
                    0{item.step}
                  </span>
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl shadow-sm">
                    {item.icon}
                  </div>
                </div>
                <div className="space-y-2">
                  <h4 className="font-bold text-slate-900 text-sm">{item.title}</h4>
                  <p className="text-slate-500 text-xs leading-relaxed">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          PRIVACY & ASSET PROTECTION BENEFITS
      ══════════════════════════════════════════════ */}
      <section className="mb-20">
        <div className="text-center mb-12 space-y-3">
          <span className="inline-flex items-center gap-2 font-mono text-[10px] bg-[#1080C5]/10 text-[#1080C5] border border-[#1080C5]/20 px-4 py-1.5 rounded-full uppercase tracking-widest font-extrabold">
            <Lock className="h-3.5 w-3.5" /> PRIVACY & PROTECTION
          </span>
          <h2 className="font-serif font-black text-4xl md:text-5xl text-slate-900 tracking-tight">
            Privacy & Asset Protection Benefits
          </h2>
          <p className="text-slate-500 text-sm max-w-2xl mx-auto leading-relaxed">
            By shifting legal titles to a private contract, a Living Trust establishes strong defenses around your wealth and family relationships.
          </p>
        </div>

        {/* Elevated glass-like containers */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {[
            {
              title: 'Private Asset Transfer',
              subtitle: 'Bypass Public Filings',
              desc: 'Keep details of your estate completely secret. Since your trust agreement is never filed in court, your distributions and lists of accounts remain confidential.',
              points: ['Keeps financial details private', 'Shields heirs from solicitation', 'Reduces public record exposure'],
            },
            {
              title: 'Distribution Controls',
              subtitle: 'Milestone Distribution',
              desc: 'Prevent young or financially inexperienced heirs from receiving a large inheritance in a single lump-sum. Set specific distribution ages or milestones.',
              points: ['Staggered inheritance payouts', 'Encourages educational funding', 'Protects from reckless spending'],
            },
            {
              title: 'Asset Consolidation',
              subtitle: 'Unified Estate Administration',
              desc: 'Simplify estate management by routing bank accounts, real estate, and investments under a single contract. Avoid multi-state probate challenges.',
              points: ['Eliminates separate property probates', 'Consolidates inheritance tasks', 'Simplifies tax reporting'],
            },
          ].map((card, i) => (
            <div
              key={i}
              className="rounded-3xl border border-[#1080C5]/15 p-8 flex flex-col justify-between space-y-6 bg-white/40 backdrop-blur-xs relative overflow-hidden text-left"
              style={{
                boxShadow: '0 10px 30px rgba(16,128,197,0.05), inset 0 1px 0 rgba(255,255,255,0.6)',
              }}
            >
              {/* Top gradient accent line */}
              <div className="absolute top-0 left-6 right-6 h-0.5 bg-gradient-to-r from-transparent via-[#1080C5]/40 to-transparent" />
              
              <div className="space-y-4">
                <span className="font-mono text-[9px] font-bold text-[#1080C5]/85 uppercase tracking-widest block">
                  {card.subtitle}
                </span>
                <h3 className="font-serif font-black text-xl text-slate-900 leading-snug">
                  {card.title}
                </h3>
                <p className="text-slate-500 text-xs leading-relaxed font-sans">
                  {card.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <ul className="space-y-2 text-xs text-slate-655 font-sans font-medium">
                  {card.points.map((pt, j) => (
                    <li key={j} className="flex items-center gap-2">
                      <span className="text-[#1080C5] font-bold text-[10px]">✓</span>
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          THE LIVING TRUST PROCESS (TIMELINE)
      ══════════════════════════════════════════════ */}
      <section className="mb-20 relative overflow-hidden rounded-3xl py-16 px-8 md:px-14"
        style={{
          background: 'linear-gradient(135deg, #f8fafc 0%, #EAF3FA 100%)',
          border: '1px solid rgba(16,128,197,0.12)',
          boxShadow: '0 20px 60px rgba(16,128,197,0.06), inset 0 1px 0 rgba(255,255,255,0.9)',
        }}
      >
        <div className="absolute inset-0 opacity-[0.06]"
          style={{ backgroundImage: 'radial-gradient(circle, #1080C5 1.5px, transparent 1.5px)', backgroundSize: '24px 24px' }}
        />

        <div className="relative z-10 text-center">
          <div className="mb-12 space-y-3">
            <span className="inline-flex items-center gap-2 font-mono text-[10px] bg-[#1080C5]/10 text-[#1080C5] border border-[#1080C5]/20 px-4 py-1.5 rounded-full uppercase tracking-widest font-extrabold">
              <Layers className="h-3.5 w-3.5" /> CHRONOLOGICAL IMPLEMENTATION
            </span>
            <h2 className="font-serif font-black text-4xl md:text-5xl text-slate-900 tracking-tight">
              The Living Trust Process
            </h2>
            <p className="text-slate-500 text-sm max-w-2xl mx-auto leading-relaxed">
              Step-by-step methodology to establish, fund, and eventually distribute your legacy assets.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 relative text-center">
            {/* Dashed connector line for desktop */}
            <div className="hidden lg:block absolute top-[28px] left-[10%] right-[10%] border-t-2 border-dashed border-[#1080C5]/20 z-0" />

            {processSteps.map((step, i) => (
              <div key={i} className="relative z-10 flex flex-col items-center">
                {/* Step number bubble */}
                <div
                  className="h-14 w-14 rounded-full flex items-center justify-center border-4 border-white font-mono font-black text-lg text-white mb-4 shadow-md"
                  style={{
                    background: 'linear-gradient(to bottom, #1080C5, #0b6aab)',
                    boxShadow: '0 6px 15px rgba(16,128,197,0.3), inset 0 1px 0 rgba(255,255,255,0.2)',
                  }}
                >
                  {step.step}
                </div>

                {/* Content card */}
                <div className="skeuo-card-raised p-5 rounded-2xl bg-white w-full h-full">
                  <h4 className="font-bold text-slate-900 text-sm leading-snug">{step.title}</h4>
                  <p className="text-slate-555 text-xs leading-relaxed mt-2">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          WILL VS. LIVING TRUST COMPARISON
      ══════════════════════════════════════════════ */}
      <section className="mb-20">
        <div className="text-center mb-12 space-y-3">
          <span className="inline-flex items-center gap-2 font-mono text-[10px] bg-[#1080C5]/10 text-[#1080C5] border border-[#1080C5]/20 px-4 py-1.5 rounded-full uppercase tracking-widest font-extrabold">
            <Scale className="h-3.5 w-3.5" /> PLAN COMPARISON
          </span>
          <h2 className="font-serif font-black text-4xl md:text-5xl text-slate-900 tracking-tight">
            Will vs. Living Trust Comparison
          </h2>
          <p className="text-slate-500 text-sm max-w-2xl mx-auto leading-relaxed">
            Understanding the real structural trade-offs between simple Wills and Revocable Trusts.
          </p>
        </div>

        {/* Tab selection */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {comparisonStrategies.map((c, i) => (
            <button
              key={i}
              onClick={() => setActiveComparison(i)}
              className={`px-5 py-2.5 rounded-xl font-mono text-xs font-black uppercase tracking-wider transition-all duration-200 cursor-pointer border ${
                activeComparison === i
                  ? 'text-white scale-105 shadow-lg border-transparent'
                  : 'bg-white border-slate-200 text-slate-600 hover:border-[#1080C5]/30'
              }`}
              style={activeComparison === i ? {
                background: `linear-gradient(to bottom, ${c.color}, ${c.color}cc)`,
                boxShadow: `0 6px 20px ${c.color}44`,
              } : {}}
            >
              {c.name}
            </button>
          ))}
        </div>

        {/* Comparison card details */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeComparison}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
          >
            {(() => {
              const c = comparisonStrategies[activeComparison];
              return (
                <div className="rounded-3xl overflow-hidden border border-slate-250 bg-white"
                  style={{ boxShadow: '0 20px 50px rgba(0,0,0,0.08)' }}
                >
                  {/* Header */}
                  <div className="px-8 py-6 text-white text-left"
                    style={{ background: `linear-gradient(135deg, ${c.color}, ${c.color}cc)` }}
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div>
                        <p className="font-mono text-[10px] text-white/70 uppercase tracking-widest">{c.type}</p>
                        <h3 className="font-serif font-black text-2xl text-white mt-1">{c.name}</h3>
                        <p className="text-white/80 text-xs mt-1.5 italic">{c.bestFor}</p>
                      </div>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="grid grid-cols-1 md:grid-cols-2 text-left">
                    <div className="p-8 border-r border-slate-100 space-y-4">
                      <h4 className="font-mono text-[10.5px] font-bold uppercase tracking-widest text-[#1080C5] mb-2">
                        Plan Overview
                      </h4>
                      <p className="text-sm text-slate-700 leading-relaxed font-sans font-medium">{c.desc}</p>
                    </div>

                    <div className="p-8 space-y-3 text-xs">
                      <h4 className="font-mono text-[10.5px] font-bold uppercase tracking-widest text-slate-400 mb-2">
                        Comparative Realities
                      </h4>
                      <div className="space-y-2.5">
                        <div className="flex justify-between border-b border-slate-100 pb-2">
                          <span className="font-medium text-slate-505">Probate Exposure</span>
                          <span className="font-bold text-slate-900">{c.probate}</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-100 pb-2">
                          <span className="font-medium text-slate-505">Family Privacy</span>
                          <span className="font-bold text-slate-900">{c.privacy}</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-100 pb-2">
                          <span className="font-medium text-slate-505">Asset Distribution Speed</span>
                          <span className="font-bold text-slate-900">{c.speed}</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-100 pb-2">
                          <span className="font-medium text-slate-505">Incapacity Protection</span>
                          <span className="font-bold text-slate-900">{c.incapacity}</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-100 pb-2">
                          <span className="font-medium text-slate-505">Administrative Cost Risk</span>
                          <span className="font-bold text-slate-900">{c.cost}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* CTA bar */}
                  <div className="px-8 py-5 bg-slate-50 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-slate-500 leading-relaxed text-left max-w-lg">
                      <strong className="text-slate-700">Need a legacy review?</strong> Our network coordinators match you with unbiased materials to audit Wills and determine Trust requirements.
                    </p>
                    <button
                      onClick={() => onSelectTopic('The Legacy Protectors', `${c.name} Legacy Review`)}
                      className="px-6 py-2.5 rounded-xl text-white font-bold text-xs uppercase tracking-wider cursor-pointer shrink-0 transition-all active:scale-95"
                      style={{
                        background: `linear-gradient(to bottom, ${c.color}, ${c.color}cc)`,
                        boxShadow: `0 4px 12px ${c.color}44, inset 0 1px 0 rgba(255,255,255,0.15)`,
                      }}
                    >
                      Audit {c.name}
                    </button>
                  </div>
                </div>
              );
            })()}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* ══════════════════════════════════════════════
          BUILDING A FAMILY LEGACY
      ══════════════════════════════════════════════ */}
      <section className="mb-20">
        <div className="text-center mb-12 space-y-3">
          <span className="inline-flex items-center gap-2 font-mono text-[10px] bg-[#BCCA4B]/20 text-[#6e7724] border border-[#BCCA4B]/30 px-4 py-1.5 rounded-full uppercase tracking-widest font-extrabold">
            <Users className="h-3.5 w-3.5" /> GENERATIONAL SECURITY
          </span>
          <h2 className="font-serif font-black text-4xl md:text-5xl text-slate-900 tracking-tight">
            Building a Family Legacy
          </h2>
          <p className="text-slate-500 text-sm max-w-2xl mx-auto leading-relaxed">
            Legacy planning is about more than assets; it is about establishing security and reducing burdens for those you leave behind.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left items-stretch">
          {/* Item 1: Protecting Loved Ones */}
          <div className="lg:col-span-4 skeuo-card-raised p-6 rounded-3xl flex flex-col justify-between hover:scale-[1.01] transition-all duration-300">
            <div className="space-y-3">
              <div className="h-10 w-10 rounded-xl bg-[#1080C5]/10 flex items-center justify-center text-[#1080C5]">
                <Heart className="h-5 w-5" />
              </div>
              <h4 className="font-sans font-black text-lg text-slate-950 tracking-tight leading-tight">
                Protecting Loved Ones
              </h4>
              <p className="text-slate-555 text-xs leading-relaxed font-medium">
                Establish a protective shield around your spouse and children. Ensure immediate access to essential funds without court intervention or frozen accounts during critical times.
              </p>
            </div>
          </div>

          {/* Item 2: Preserving Family Wealth */}
          <div className="lg:col-span-8 skeuo-card-raised p-6 rounded-3xl flex flex-col justify-between bg-gradient-to-br from-white via-white/80 to-[#EAF3FA]/30 hover:scale-[1.01] transition-all duration-300 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#1080C5]/05 rounded-full blur-2xl pointer-events-none" />
            <div className="space-y-3">
              <div className="h-10 w-10 rounded-xl bg-[#0b6aab]/10 flex items-center justify-center text-[#0b6aab]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h4 className="font-sans font-black text-lg text-slate-950 tracking-tight leading-tight">
                Preserving Family Wealth
              </h4>
              <p className="text-slate-555 text-xs leading-relaxed max-w-2xl font-medium">
                Prevent the erosion of your lifelong savings. Shield your assets from back-end probate costs, executor commissions, statutory filing fees, and court litigation risks that often deplete un-trust structured estates.
              </p>
            </div>
          </div>

          {/* Item 3: Generational Planning */}
          <div className="lg:col-span-7 skeuo-card-raised p-6 rounded-3xl flex flex-col justify-between bg-gradient-to-br from-white via-white/80 to-[#EAF3FA]/30 hover:scale-[1.01] transition-all duration-300 relative overflow-hidden">
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#BCCA4B]/05 rounded-full blur-2xl pointer-events-none" />
            <div className="space-y-3">
              <div className="h-10 w-10 rounded-xl bg-[#BCCA4B]/10 flex items-center justify-center text-[#6e7724]">
                <Users className="h-5 w-5" />
              </div>
              <h4 className="font-sans font-black text-lg text-slate-950 tracking-tight leading-tight">
                Generational Planning
              </h4>
              <p className="text-slate-555 text-xs leading-relaxed max-w-xl font-medium">
                Design wealth transfer corridors that extend past immediate beneficiaries. Safely fund trust guidelines for grandchildren’s educations, buy first homes under specific limits, or create ongoing support schedules.
              </p>
            </div>
          </div>

          {/* Item 4: Reducing Administrative Burdens */}
          <div className="lg:col-span-5 skeuo-card-raised p-6 rounded-3xl flex flex-col justify-between hover:scale-[1.01] transition-all duration-300">
            <div className="space-y-3">
              <div className="h-10 w-10 rounded-xl bg-[#1080C5]/10 flex items-center justify-center text-[#1080C5]">
                <Scale className="h-5 w-5" />
              </div>
              <h4 className="font-sans font-black text-lg text-slate-950 tracking-tight leading-tight">
                Reducing Administrative Burdens
              </h4>
              <p className="text-slate-555 text-xs leading-relaxed font-medium">
                Save your loved ones from a second job as legal administrators. A funded trust provides a clean private transition directory, eliminating tedious estate accounting and court oversight.
              </p>
            </div>
          </div>

          {/* Item 5: Long-Term Legacy Goals */}
          <div className="lg:col-span-12 skeuo-card-raised p-6 rounded-3xl hover:scale-[1.01] transition-all duration-300 bg-gradient-to-r from-white to-[#EAF3FA]/20">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-3xl">
                <div className="h-10 w-10 rounded-xl bg-[#0b6aab]/10 flex items-center justify-center text-[#0b6aab] mb-2">
                  <Award className="h-5 w-5" />
                </div>
                <h4 className="font-sans font-black text-lg text-slate-950 tracking-tight leading-tight">
                  Long-Term Legacy Goals
                </h4>
                <p className="text-slate-555 text-xs leading-relaxed font-medium">
                  Establish a lasting impact. Whether your focus is charitable giving, business succession, or simply ensuring that your family’s values are supported and protected, a Living Trust accommodates these complex, multi-year objectives with maximum flexibility and control.
                </p>
              </div>
              <div className="shrink-0 flex items-center">
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 shadow-3xs flex items-center justify-center">
                  <Sparkles className="h-8 w-8 text-[#BCCA4B]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          WHY EDUCATION COMES FIRST
      ══════════════════════════════════════════════ */}
      <section className="mb-20">
        <div className="text-center mb-12 space-y-3">
          <span className="inline-flex items-center gap-2 font-mono text-[10px] bg-[#BCCA4B]/20 text-[#6e7724] border border-[#BCCA4B]/30 px-4 py-1.5 rounded-full uppercase tracking-widest font-extrabold">
            <BookOpen className="h-3.5 w-3.5" /> OBJECTIVE EDUCATION FIRST
          </span>
          <h2 className="font-serif font-black text-4xl md:text-5xl text-slate-900 tracking-tight">
            Why Education Comes First
          </h2>
          <p className="text-slate-500 text-sm max-w-2xl mx-auto leading-relaxed">
            We believe you should fully understand your estate options before making legal commitments. Clear information protects your family best.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 text-left">
          {[
            {
              title: "Estate Planning Fundamentals",
              desc: "Demystifying Wills, Trusts, and Powers of Attorney in plain English, explaining how they function together.",
              icon: <FileText className="h-5 w-5 text-[#1080C5]" />
            },
            {
              title: "Probate Awareness",
              desc: "Unbiased timelines and cost calculations so you understand how court oversight impacts asset distribution.",
              icon: <Scale className="h-5 w-5 text-[#BCCA4B]" />
            },
            {
              title: "Family Protection",
              desc: "Strategies to shield minor children, safeguard spousal inheritances, and support special needs heirs.",
              icon: <Heart className="h-5 w-5 text-[#0b6aab]" />
            },
            {
              title: "Legacy Principles",
              desc: "Educational frameworks to pass down family values, fund educations, and support generational goals.",
              icon: <Award className="h-5 w-5 text-[#1080C5]" />
            },
            {
              title: "Asset Management Education",
              desc: "Understanding Successor Trustee duties and funding processes to ensure your trust functions correctly.",
              icon: <Layers className="h-5 w-5 text-[#BCCA4B]" />
            }
          ].map((item, i) => (
            <div
              key={i}
              className="skeuo-card-raised p-5 rounded-2xl flex flex-col justify-between space-y-4 hover:-translate-y-0.5 transition-all duration-300"
            >
              <div className="h-9 w-9 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center shadow-3xs">
                {item.icon}
              </div>
              <div className="space-y-1">
                <h4 className="font-sans font-extrabold text-sm text-slate-950 tracking-tight leading-snug">
                  {item.title}
                </h4>
                <p className="text-slate-500 text-xs leading-normal">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          SUPPORT SERVICES CTA BANNER
      ══════════════════════════════════════════════ */}
      <section className="mb-20 rounded-3xl overflow-hidden relative"
        style={{
          background: 'linear-gradient(135deg, #0a4d80 0%, #1080C5 60%, #0b6aab 100%)',
          boxShadow: '0 20px 60px rgba(16,128,197,0.3)',
        }}
      >
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)', backgroundSize: '24px 24px' }}
        />
        <div className="relative z-10 px-8 md:px-14 py-12 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="space-y-5 text-left">
            <span className="inline-flex items-center gap-2 font-mono text-[10px] bg-white/15 border border-white/20 text-white px-3.5 py-1.5 rounded-full uppercase tracking-widest font-extrabold">
              <Phone className="h-3.5 w-3.5" /> LEGACY PLANNING ADVOCACY
            </span>
            <h2 className="font-serif font-black text-3xl md:text-4xl text-white tracking-tight leading-tight">
              Ready to speak with an<br />
              <span className="text-[#BCCA4B]">estate planning specialist?</span>
            </h2>
            <p className="text-slate-200 text-sm leading-relaxed max-w-md">
              Receive a customized, zero-pressure trust evaluation guide. Our network coordinator connects you with accredited legacy architects to analyze Wills and structure Revocable Living Trusts.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => onSelectTopic('The Legacy Protectors', 'Connect with a Trust Specialist')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-slate-900 cursor-pointer active:scale-95 transition-all"
                style={{
                  background: 'linear-gradient(to bottom, #d4e04e, #BCCA4B)',
                  boxShadow: '0 6px 20px rgba(188,202,75,0.5), inset 0 1px 0 rgba(255,255,255,0.4)',
                }}
              >
                <Phone className="h-4 w-4" />
                <span>Connect with a Trust Specialist</span>
              </button>
            </div>
          </div>

          {/* Legacy stats dashboard */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { stat: '100% Private', label: 'Bypass Public Probate Records' },
              { stat: 'Instant Access', label: 'Incapacity Successor Trustees' },
              { stat: 'Multi-State', label: 'Protects Out-of-State Property' },
              { stat: '0% Court Fees', label: 'Eliminate Back-end Probate Costs' },
            ].map((s, i) => (
              <div key={i} className="rounded-2xl p-5 text-center"
                style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.15)' }}
              >
                <p className="font-black text-xl md:text-2xl text-[#BCCA4B] font-mono">{s.stat}</p>
                <p className="text-white/75 text-[10px] font-mono uppercase tracking-wider mt-1 leading-tight">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          ESTATE PLANNING FAQ
      ══════════════════════════════════════════════ */}
      <section className="mb-20">
        <div className="text-center mb-12 space-y-3">
          <span className="inline-flex items-center gap-2 font-mono text-[10px] bg-[#1080C5]/10 text-[#1080C5] border border-[#1080C5]/20 px-4 py-1.5 rounded-full uppercase tracking-widest font-extrabold">
            <HelpCircle className="h-3.5 w-3.5" /> LEGACY FAQ
          </span>
          <h2 className="font-serif font-black text-4xl md:text-5xl text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-500 text-sm max-w-2xl mx-auto leading-relaxed">
            Clear, transparent answers to the most common estate planning and revocable trust questions.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="rounded-2xl overflow-hidden border border-slate-200 bg-white"
              style={{ boxShadow: openFaq === i ? '0 8px 30px rgba(16,128,197,0.12), inset 0 1px 0 rgba(255,255,255,0.9)' : '0 2px 8px rgba(0,0,0,0.04), inset 0 1px 0 rgba(255,255,255,0.9)' }}
            >
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full px-6 py-5 flex items-center justify-between text-left gap-4 cursor-pointer group"
              >
                <span className={`font-bold text-sm transition-colors duration-200 ${openFaq === i ? 'text-[#1080C5]' : 'text-slate-900 group-hover:text-[#1080C5]'}`}>
                  {faq.question}
                </span>
                <div
                  className="h-7 w-7 rounded-full flex items-center justify-center shrink-0 transition-all duration-300"
                  style={openFaq === i ? {
                    background: 'linear-gradient(to bottom, #1080C5, #0b6aab)',
                    boxShadow: '0 3px 10px rgba(16,128,197,0.4)',
                  } : {
                    background: '#f1f5f9',
                  }}
                >
                  <ChevronDown
                    className={`h-4 w-4 transition-all duration-300 ${openFaq === i ? 'rotate-180 text-white' : 'text-slate-500'}`}
                  />
                </div>
              </button>

              <AnimatePresence>
                {openFaq === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden text-left"
                  >
                    <div className="px-6 pb-5 pt-0">
                      <div className="h-px bg-gradient-to-r from-[#1080C5]/20 via-[#1080C5]/10 to-transparent mb-4" />
                      <p className="text-sm text-slate-655 leading-relaxed">{faq.answer}</p>
                      <button
                        onClick={() => onSelectTopic('The Legacy Protectors', faq.question)}
                        className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#1080C5] uppercase tracking-wider cursor-pointer hover:gap-2.5 transition-all duration-200"
                      >
                        Ask a Specialist About This <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          FINAL CONSULTATION BANNER
      ══════════════════════════════════════════════ */}
      <section className="mb-12 rounded-3xl overflow-hidden relative border border-[#1080C5]/20 p-8 md:p-12 text-center bg-white"
        style={{
          boxShadow: '0 20px 50px rgba(16,128,197,0.08), inset 0 1px 0 rgba(255,255,255,0.9)',
        }}
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#1080C5]/05 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#BCCA4B]/05 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-2xl mx-auto space-y-6 relative z-10">
          <span className="inline-flex items-center gap-2 font-mono text-[9px] bg-[#1080C5]/8 text-[#1080C5] border border-[#1080C5]/25 px-3.5 py-1.5 rounded-full uppercase tracking-widest font-black shadow-3xs">
            <Sparkles className="h-3.5 w-3.5" /> COMPLIMENTARY LEGACY AUDIT
          </span>
          <h2 className="font-serif font-black text-3xl md:text-4xl text-slate-950 tracking-tight leading-tight">
            Protect Your Legacy and Simplify the Future
          </h2>
          <p className="text-slate-555 text-sm leading-relaxed max-w-lg mx-auto font-medium">
            Discover how a thoughtfully structured estate plan may help your family manage assets more efficiently while supporting your long-term legacy goals.
          </p>
          <div className="pt-2 flex justify-center">
            <button
              onClick={() => onSelectTopic('The Legacy Protectors', 'Connect with a Trust Specialist')}
              className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-xl font-sans text-xs font-black uppercase tracking-wider text-slate-900 transition-all duration-200 cursor-pointer active:scale-95 hover:scale-[1.01]"
              style={{
                background: 'linear-gradient(to bottom, #d4e04e, #BCCA4B)',
                boxShadow: '0 6px 20px rgba(188,202,75,0.4), inset 0 1px 0 rgba(255,255,255,0.4)',
              }}
            >
              <Phone className="h-4 w-4 text-slate-700" />
              <span>Connect with a Trust Specialist</span>
              <ArrowRight className="h-4 w-4 text-slate-700" />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
