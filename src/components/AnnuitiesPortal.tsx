import { Helmet } from 'react-helmet-async';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {

  TrendingUp,
  ShieldCheck,
  PiggyBank,
  Percent,
  Coins,
  Lock,
  Scale,
  HelpCircle,
  Activity,
  Calendar,
  ChevronDown,
  Phone,
  ArrowRight,
  Clock,
  Sparkles,
  BookOpen,
  Users,
  Award,
  FileText,
  CheckCircle,
  AlertTriangle,
  Briefcase,
  Layers,
  Compass,
} from 'lucide-react';

interface AnnuitiesPortalProps {
  onSelectTopic: (brandName: string, topicName: string) => void;
}

/* ─────────────────────────────────────────────────────────────────────
   DATA
───────────────────────────────────────────────────────────────────── */
const benefits = [
  {
    title: 'Guaranteed Lifetime Income',
    desc: 'Establish a reliable monthly income floor that you and your spouse can never outlive, regardless of how long you live.',
    metric: 'Lifetime Payout',
    color: '#1080C5',
    icon: <Coins className="h-6 w-6" />,
  },
  {
    title: 'Tax-Deferred Growth',
    desc: 'Your index-linked gains compound tax-deferred. You do not pay annual taxes on interest earnings until you start active withdrawals.',
    metric: 'Deferred Gains',
    color: '#0b6aab',
    icon: <Percent className="h-6 w-6" />,
  },
  {
    title: 'Principal Protection',
    desc: 'Contractual guarantees ensure that your premium deposits are protected from stock market downturns. You never lose money due to market declines.',
    metric: '100% Floor',
    color: '#BCCA4B',
    icon: <Lock className="h-6 w-6 text-[#6e7724]" />,
  },
  {
    title: 'Guaranteed Death Benefit',
    desc: 'If you pass away before activating lifetime payouts, your remaining accumulated value transfers directly to your named beneficiaries, bypassing probate.',
    metric: 'Probate Bypass',
    color: '#1080C5',
    icon: <Award className="h-6 w-6" />,
  },
  {
    title: 'No Direct Market Risk',
    desc: 'Your growth is credited based on a market index (like the S&P 500), but your funds are never directly invested in stocks, eliminating downside exposure.',
    metric: 'Zero Market Losses',
    color: '#0b6aab',
    icon: <TrendingUp className="h-6 w-6" />,
  },
  {
    title: 'Retirement Security',
    desc: 'Provides deep peace of mind by eliminating stock market volatility anxiety, allowing you to budget expenses and enjoy retirement with absolute confidence.',
    metric: 'Stress Reduction',
    color: '#BCCA4B',
    icon: <ShieldCheck className="h-6 w-6 text-[#6e7724]" />,
  },
];

const comparisonStrategies = [
  {
    name: 'Traditional Pension',
    type: 'Employer-Funded Payout',
    desc: 'Employer-sponsored lifetime income. While highly secure, traditional pensions are almost entirely phased out in the private sector today.',
    protection: 'High (PBGC backed)',
    growth: 'None (Fixed payout)',
    liquidity: 'None (No cash value access)',
    income: 'Guaranteed for life',
    bestFor: 'Employees of government or legacy union jobs.',
    color: '#1080C5',
  },
  {
    name: 'Fixed Index Annuity',
    type: 'Self-Funded Alternative',
    desc: 'Contract with a highly-rated insurance carrier. Links growth potential to market indices while locking in a 0% return floor to protect your principal.',
    protection: 'Contractual (100% downside protection)',
    growth: 'Market-linked cap/participation rates',
    liquidity: 'Limited (10% annual penalty-free withdrawals)',
    income: 'Guaranteed for life (via income rider)',
    bestFor: 'Retirees seeking pension security and principal protection.',
    color: '#BCCA4B',
  },
  {
    name: 'Market Investments',
    type: 'Equities & Bonds Portfolio',
    desc: 'Traditional stock, bond, or mutual fund portfolios. Delivers uncapped growth potential but exposes you to sequence-of-returns risk at 65.',
    protection: 'None (Subject to full market loss)',
    growth: 'Uncapped market appreciation',
    liquidity: 'High (Can liquidate assets at any time)',
    income: 'Not guaranteed (Depends on safe withdrawal rates)',
    bestFor: 'Accumulators willing to accept risk for uncapped returns.',
    color: '#64748b',
  },
  {
    name: 'CDs & Savings Accounts',
    type: 'Bank Cash Deposits',
    desc: 'Bank deposits yielding fixed interest. High safety, but rates rarely keep pace with inflation over a multi-decade retirement.',
    protection: 'High (FDIC insured up to $250k)',
    growth: 'Fixed interest rate (changes at maturity)',
    liquidity: 'High (Savings) or Low (CD terms)',
    income: 'Temporary (Rates drop when CDs mature)',
    bestFor: 'Short-term emergency cash reserves.',
    color: '#0b6aab',
  },
];

const frameworkSteps = [
  {
    step: '1',
    title: 'Accumulate Assets',
    desc: 'Consolidate scattered IRAs, old 401(k)s, or savings accounts to prepare for conversion.',
  },
  {
    step: '2',
    title: 'Protect Principal',
    desc: 'Allocate a portion of your wealth into a Fixed Index Annuity to lock in a 100% downside crash protection floor.',
  },
  {
    step: '3',
    title: 'Grow Tax Deferred',
    desc: 'Allow your assets to grow tax-deferred, taking advantage of index-linked compounding without annual tax drag.',
  },
  {
    step: '4',
    title: 'Activate Income',
    desc: 'Deploy your lifetime income rider when you reach retirement. Establish your secure, predictable monthly paycheck.',
  },
  {
    step: '5',
    title: 'Retirement Confidence',
    desc: 'Spend with confidence knowing your monthly essential expenses are covered by a guaranteed stream that cannot run dry.',
  },
];

const faqs = [
  {
    question: 'What is a Fixed Index Annuity (FIA)?',
    answer: 'A Fixed Index Annuity is a contract between you and an insurance carrier. In exchange for a single lump sum or flexible premium payments, the carrier guarantees to protect your principal from market downturns while giving you the opportunity to earn interest based on the performance of a stock market index (like the S&P 500) up to a certain limit (caps or participation rates).',
  },
  {
    question: 'How does principal protection work?',
    answer: 'By contract, your index annuity principal is 100% shielded from direct stock market losses. If the linked index drops (e.g., falls 20% in a bear market), your contract earns 0% for that period instead of losing value. Any gains credited to your account in previous years are also locked in and cannot be lost in subsequent market downturns.',
  },
  {
    question: 'What is a guaranteed lifetime income rider?',
    answer: 'An income rider is an optional, contractually guaranteed add-on to an annuity that guarantees a stream of monthly income you cannot outlive, even if your account balance drops to zero. The carrier calculates the payout based on your age and the contract value when you decide to activate the rider.',
  },
  {
    question: 'How do index annuities differ from variable annuities?',
    answer: 'Variable annuities invest your funds directly in market sub-accounts, meaning you bear full downside market risk and can lose principal during market crashes. Fixed Index Annuities do not invest directly in the stock market; they credit growth based on an index, securing a contractually guaranteed 0% return floor.',
  },
  {
    question: 'Are annuities tax-advantageous?',
    answer: 'Yes. Fixed Index Annuities grow on a tax-deferred basis. This means you pay no annual income taxes on your index earnings until you begin making active withdrawals or income payouts in retirement, letting your interest compound more efficiently.',
  },
];

/* ─────────────────────────────────────────────────────────────────────
   COMPONENT
───────────────────────────────────────────────────────────────────── */
export default function AnnuitiesPortal({ onSelectTopic }: AnnuitiesPortalProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activeComparison, setActiveComparison] = useState(0);

  return (
    <div className="font-sans space-y-0 w-full pt-4">
      <Helmet>
        <title>Annuities & Guaranteed Income | The Retirement Institute</title>
        <meta name="description" content="Educational comparison of fixed index annuities (FIAs) vs. SPIAs, principal protection, and lifetime income options." />
        <link rel="canonical" href="https://theretirementinstitute.org/annuities" />
        <script type="application/ld+json">
          {JSON.stringify({"@context":"https://schema.org","@type":"WebPage","name":"Annuities & Guaranteed Income","description":"Educational comparison of fixed index annuities (FIAs) vs. SPIAs, principal protection, and lifetime income options.","url":"https://theretirementinstitute.org/annuities"})}
        </script>
      </Helmet>

      {/* ══════════════════════════════════════════════
          THE RETIREMENT INCOME PROBLEM
      ══════════════════════════════════════════════ */}
      <section className="mb-20">
        <div className="text-center mb-12 space-y-3">
          <span className="inline-flex items-center gap-2 font-mono text-[10px] bg-[#1080C5]/10 text-[#1080C5] border border-[#1080C5]/20 px-4 py-1.5 rounded-full uppercase tracking-widest font-extrabold">
            <AlertTriangle className="h-3.5 w-3.5" /> RETIREMENT MACRO DYNAMICS
          </span>
          <h1 className="font-serif font-black text-4xl md:text-5xl text-slate-900 tracking-tight">
            The Retirement Income Challenge
          </h1>
          <p className="text-slate-500 text-sm max-w-2xl mx-auto leading-relaxed">
            Managing a retirement portfolio in the modern era has fundamentally shifted. Traditional safety nets have dissolved, shifting full risk onto the individual.
          </p>
        </div>

        {/* Asymmetrical layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left panel */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="font-serif font-black text-2xl md:text-3xl text-slate-900 tracking-tight leading-tight">
              Traditional pensions are gone. You are on your own.
            </h3>
            <p className="text-slate-655 text-sm leading-relaxed font-sans font-medium">
              Decades ago, employers provided defined-benefit pensions that guaranteed monthly checks for life. Today, defined-contribution plans (like 401ks) transfer all sequence-of-returns and volatility risk onto your shoulders.
            </p>
            <p className="text-slate-655 text-sm leading-relaxed font-sans">
              Without a structured paycheck alternative, retirees face the constant anxiety of market downturns during the critical "retirement red zone" — the 5 years before and after you stop working.
            </p>
            
            <div className="p-5 rounded-2xl border border-amber-200 bg-amber-50/20">
              <p className="text-xs text-amber-900 font-sans leading-relaxed">
                <strong>The Sequence-of-Returns Threat:</strong> A market crash in the early years of your retirement can deplete your portfolio permanently, even if the market recovers later. Locking in a protected asset floor shields you from this dynamic.
              </p>
            </div>
          </div>

          {/* Right: Asymmetrical skeuo panels */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              {
                title: 'Longevity Risk',
                desc: 'Living longer means your retirement nest egg must support you for 30+ years. Outliving savings is now a primary senior concern.',
                icon: <Clock className="h-5 w-5 text-[#1080C5]" />,
                accent: '#1080C5',
              },
              {
                title: 'Market Volatility',
                desc: 'Uncapped market exposure means market downturns can force you to sell shares at a loss to cover daily living expenses.',
                icon: <TrendingUp className="h-5 w-5 text-[#BCCA4B]" />,
                accent: '#BCCA4B',
              },
              {
                title: 'Inflation Eroding Value',
                desc: 'Even moderate inflation degrades the purchasing power of static cash savings over a 25-year retirement period.',
                icon: <Percent className="h-5 w-5 text-[#0b6aab]" />,
                accent: '#0b6aab',
              },
              {
                title: 'Pension Shortfall',
                desc: 'Social Security alone rarely covers essential lifestyle expenses, leaving a significant annual income gap.',
                icon: <PiggyBank className="h-5 w-5 text-[#1080C5]" />,
                accent: '#1080C5',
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
          HOW FIXED INDEX ANNUITIES WORK
      ══════════════════════════════════════════════ */}
      <section className="mb-20">
        <div className="text-center mb-12 space-y-3">
          <span className="inline-flex items-center gap-2 font-mono text-[10px] bg-[#BCCA4B]/20 text-[#6e7724] border border-[#BCCA4B]/30 px-4 py-1.5 rounded-full uppercase tracking-widest font-extrabold">
            <BookOpen className="h-3.5 w-3.5" /> OBJECTIVE MECHANICS
          </span>
          <h2 className="font-serif font-black text-4xl md:text-5xl text-slate-900 tracking-tight">
            How Fixed Index Annuities Work
          </h2>
          <p className="text-slate-500 text-sm max-w-2xl mx-auto leading-relaxed">
            Understanding the structural mechanics of a Fixed Index Annuity. We explain exactly how carrier contracts protect assets while securing growth.
          </p>
        </div>

        {/* Visual flow layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              step: '1',
              title: 'Principal Protection',
              desc: 'Your premium deposits are contractually shielded from stock market crashes. If the index experiences a down year, your contract yields 0% instead of losing assets.',
              icon: <Lock className="h-6 w-6 text-[#1080C5]" />,
            },
            {
              step: '2',
              title: 'Index-Linked Growth',
              desc: 'Growth is credited based on a percentage of market index appreciation (e.g. S&P 500) up to a cap or participation rate. Gains are permanently locked in annually.',
              icon: <TrendingUp className="h-6 w-6 text-[#0b6aab]" />,
            },
            {
              step: '3',
              title: 'Guaranteed Income Riders',
              desc: 'An income rider allows you to convert your protected value into a lifetime paycheck stream. You retain control over the principal while generating payouts.',
              icon: <Coins className="h-6 w-6 text-[#BCCA4B]" />,
            },
            {
              step: '4',
              title: 'Wealth Preservation',
              desc: 'Upon passing, the remaining account balance bypasses probate entirely and transfers directly to your named family beneficiaries as a death benefit.',
              icon: <ShieldCheck className="h-6 w-6 text-[#1080C5]" />,
            },
          ].map((item, i) => (
            <div key={i} className="relative group">
              <div className="skeuo-card-raised p-6 rounded-3xl h-full flex flex-col justify-between space-y-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div className="flex justify-between items-start">
                  <span className="font-mono text-3xl font-black text-[#1080C5]/10 group-hover:text-[#1080C5]/20 select-none">
                    0{item.step}
                  </span>
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl shadow-sm">
                    {item.icon}
                  </div>
                </div>
                <div className="space-y-2 text-left">
                  <h4 className="font-bold text-slate-900 text-sm">{item.title}</h4>
                  <p className="text-slate-500 text-xs leading-relaxed">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          PROTECT WHAT YOU'VE BUILT
      ══════════════════════════════════════════════ */}
      <section className="mb-20">
        <div className="text-center mb-12 space-y-3">
          <span className="inline-flex items-center gap-2 font-mono text-[10px] bg-[#1080C5]/10 text-[#1080C5] border border-[#1080C5]/20 px-4 py-1.5 rounded-full uppercase tracking-widest font-extrabold">
            <ShieldCheck className="h-3.5 w-3.5" /> SECURITY CORE
          </span>
          <h2 className="font-serif font-black text-4xl md:text-5xl text-slate-900 tracking-tight">
            Protect What You've Built
          </h2>
          <p className="text-slate-500 text-sm max-w-2xl mx-auto leading-relaxed">
            Secure the wealth you accumulated over decades of hard work. Fixed index annuities establish a defensive shield around your core assets.
          </p>
        </div>

        {/* Elevated glass-like containers */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {[
            {
              title: 'Market Downside Protection',
              subtitle: 'Contractual 0% Loss Floor',
              desc: 'Never lose a single penny of your accumulated principal due to stock market adjustments or major global crashes. When the market index drops, your account value stands firm.',
              points: ['Protected from bear markets', 'Annual gains locked in permanently', 'Protects compound growth curve'],
            },
            {
              title: 'Income Stability',
              subtitle: 'Protected Pension Flow',
              desc: 'Create an objective monthly payout stream that you can never outlive. Structure a personal pension that continues paying even if your cash account drops to zero.',
              points: ['Predictable monthly paycheck', 'Spousal joint payout options', 'Independent of portfolio lifespan'],
            },
            {
              title: 'Legacy Planning',
              subtitle: 'Direct Heir Asset Transfer',
              desc: 'Ensure your remaining annuity asset value transfers seamlessly to your spouse or children without the delays, headaches, and legal fees of probate court.',
              points: ['Bypasses long probate delays', 'Direct named beneficiary routing', 'Avoids estate executor disputes'],
            },
          ].map((card, i) => (
            <div
              key={i}
              className="rounded-3xl border border-[#1080C5]/15 p-8 flex flex-col justify-between space-y-6 bg-white/40 backdrop-blur-xs relative overflow-hidden"
              style={{
                boxShadow: '0 10px 30px rgba(16,128,197,0.05), inset 0 1px 0 rgba(255,255,255,0.6)',
              }}
            >
              {/* Top gradient accent line */}
              <div className="absolute top-0 left-6 right-6 h-0.5 bg-gradient-to-r from-transparent via-[#1080C5]/40 to-transparent" />
              
              <div className="space-y-4 text-left">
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
                <ul className="space-y-2 text-xs text-slate-655 font-sans font-medium text-left">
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
          INCOME FOR LIFE FRAMEWORK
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
              <Compass className="h-3.5 w-3.5" /> SYSTEMATIC METHODOLOGY
            </span>
            <h2 className="font-serif font-black text-4xl md:text-5xl text-slate-900 tracking-tight">
              Income for Life Framework
            </h2>
            <p className="text-slate-500 text-sm max-w-2xl mx-auto leading-relaxed">
              Our structured roadmap for converting retirement savings into secure, lifetime income payouts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 relative">
            {/* Dashed connector line for desktop */}
            <div className="hidden lg:block absolute top-[28px] left-[10%] right-[10%] border-t-2 border-dashed border-[#1080C5]/20 z-0" />

            {frameworkSteps.map((step, i) => (
              <div key={i} className="relative z-10 flex flex-col items-center">
                {/* Step number bubble */}
                <div
                  className="h-14 w-14 rounded-full flex items-center justify-center border-4 border-white font-mono font-black text-lg text-white mb-4"
                  style={{
                    background: 'linear-gradient(to bottom, #1080C5, #0b6aab)',
                    boxShadow: '0 6px 15px rgba(16,128,197,0.3), inset 0 1px 0 rgba(255,255,255,0.2)',
                  }}
                >
                  {step.step}
                </div>

                {/* Content card */}
                <div className="skeuo-card-raised p-5 rounded-2xl bg-white w-full h-full text-center">
                  <h4 className="font-bold text-slate-900 text-sm leading-snug">{step.title}</h4>
                  <p className="text-slate-550 text-xs leading-relaxed mt-2">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          FIXED INDEX ANNUITY BENEFITS
      ══════════════════════════════════════════════ */}
      <section className="mb-20">
        <div className="text-center mb-12 space-y-3">
          <span className="inline-flex items-center gap-2 font-mono text-[10px] bg-[#BCCA4B]/20 text-[#6e7724] border border-[#BCCA4B]/30 px-4 py-1.5 rounded-full uppercase tracking-widest font-extrabold">
            <Award className="h-3.5 w-3.5" /> BENEFIT PORTFOLIO
          </span>
          <h2 className="font-serif font-black text-4xl md:text-5xl text-slate-900 tracking-tight">
            Fixed Index Annuity Benefits
          </h2>
          <p className="text-slate-500 text-sm max-w-2xl mx-auto leading-relaxed">
            An executive dashboard review of the core advantages structured within a Fixed Index Annuity contract.
          </p>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, i) => (
            <div
              key={i}
              className="skeuo-card-raised p-6 rounded-3xl flex flex-col justify-between space-y-5 border-t-4 text-left group hover:scale-[1.01] transition-all duration-300"
              style={{ borderTopColor: benefit.color }}
            >
              <div className="flex justify-between items-start">
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl shadow-3xs text-brand-blue group-hover:bg-[#1080C5] group-hover:text-white transition-colors duration-300">
                  {benefit.icon}
                </div>
                <span className="font-mono text-[9px] font-bold text-slate-400 bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-md uppercase tracking-wider">
                  {benefit.metric}
                </span>
              </div>
              <div className="space-y-1.5">
                <h4 className="font-sans font-black text-base text-slate-950 tracking-tight leading-tight">
                  {benefit.title}
                </h4>
                <p className="text-slate-500 text-xs leading-relaxed">
                  {benefit.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          COMPARE RETIREMENT INCOME STRATEGIES
      ══════════════════════════════════════════════ */}
      <section className="mb-20">
        <div className="text-center mb-12 space-y-3">
          <span className="inline-flex items-center gap-2 font-mono text-[10px] bg-[#1080C5]/10 text-[#1080C5] border border-[#1080C5]/20 px-4 py-1.5 rounded-full uppercase tracking-widest font-extrabold">
            <Scale className="h-3.5 w-3.5" /> UNBIASED CLARITY
          </span>
          <h2 className="font-serif font-black text-4xl md:text-5xl text-slate-900 tracking-tight">
            Compare Income Strategies
          </h2>
          <p className="text-slate-500 text-sm max-w-2xl mx-auto leading-relaxed">
            Understanding the real financial tradeoffs between different asset classes for retirement distribution planning.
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
                <div className="rounded-3xl overflow-hidden border border-slate-200"
                  style={{ boxShadow: '0 20px 50px rgba(0,0,0,0.08)' }}
                >
                  {/* Header */}
                  <div className="px-8 py-6 text-white"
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
                  <div className="grid grid-cols-1 md:grid-cols-2 bg-white text-left">
                    <div className="p-8 border-r border-slate-100 space-y-4">
                      <h4 className="font-mono text-[10.5px] font-bold uppercase tracking-widest text-[#1080C5] mb-2">
                        Strategy Overview
                      </h4>
                      <p className="text-sm text-slate-700 leading-relaxed font-sans">{c.desc}</p>
                    </div>

                    <div className="p-8 space-y-3 text-xs">
                      <h4 className="font-mono text-[10.5px] font-bold uppercase tracking-widest text-slate-400 mb-2">
                        Comparative Metrics
                      </h4>
                      <div className="space-y-2.5">
                        <div className="flex justify-between border-b border-slate-100 pb-2">
                          <span className="font-medium text-slate-500">Principal Protection</span>
                          <span className="font-bold text-slate-900">{c.protection}</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-100 pb-2">
                          <span className="font-medium text-slate-500">Growth Potential</span>
                          <span className="font-bold text-slate-900">{c.growth}</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-100 pb-2">
                          <span className="font-medium text-slate-500">Liquidity / Access</span>
                          <span className="font-bold text-slate-900">{c.liquidity}</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-100 pb-2">
                          <span className="font-medium text-slate-500">Lifetime Income Option</span>
                          <span className="font-bold text-slate-900">{c.income}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* CTA bar */}
                  <div className="px-8 py-5 bg-slate-50 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-slate-500 leading-relaxed text-left max-w-lg">
                      <strong className="text-slate-700">Need a projected annuity rate report?</strong> Vetted coordinators compare Fixed Index contract rates and payout schedules across major A-rated carriers.
                    </p>
                    <button
                      onClick={() => onSelectTopic('Postema Insurance', `${c.name} Strategy Audit`)}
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
          WHY RETIREMENT EDUCATION MATTERS
      ══════════════════════════════════════════════ */}
      <section className="mb-20">
        <div className="text-center mb-12 space-y-3">
          <span className="inline-flex items-center gap-2 font-mono text-[10px] bg-[#BCCA4B]/20 text-[#6e7724] border border-[#BCCA4B]/30 px-4 py-1.5 rounded-full uppercase tracking-widest font-extrabold">
            <Users className="h-3.5 w-3.5" /> COMMUNITY FOCUS
          </span>
          <h2 className="font-serif font-black text-4xl md:text-5xl text-slate-900 tracking-tight">
            Why Retirement Education Matters
          </h2>
          <p className="text-slate-500 text-sm max-w-2xl mx-auto leading-relaxed">
            Financial decisions should be grounded in education, not high-pressure sales pitches. We provide objective clarity first.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              title: 'Income Planning Strategies',
              desc: 'Designing payout corridors that bridge the gap between Social Security and actual retirement expenses, securing basic monthly bills.',
              color: '#1080C5',
            },
            {
              title: 'Wealth Preservation Concepts',
              desc: 'Applying contractual protections that lock in earnings during market highs while implementing 100% principal protection.',
              color: '#0b6aab',
            },
            {
              title: 'Risk Management Principles',
              desc: 'Systematically mitigating structural retirement risks, including longevity, sequence-of-returns, inflation, and spousal gap risk.',
              color: '#BCCA4B',
            },
            {
              title: 'Retirement Distribution Audits',
              desc: 'Structuring tax-efficient liquidations and payout riders to maximize lifetime compound growth and avoid penalty Sur-charges.',
              color: '#1080C5',
            },
          ].map((item, i) => (
            <div
              key={i}
              className="skeuo-card-raised p-6 rounded-3xl flex flex-col sm:flex-row items-start gap-4 text-left hover:-translate-y-0.5 transition-all duration-300"
            >
              <div
                className="h-12 w-12 rounded-xl flex items-center justify-center shrink-0 text-white font-serif font-black text-lg"
                style={{
                  background: `linear-gradient(135deg, ${item.color}, ${item.color}cc)`,
                  boxShadow: `0 4px 10px ${item.color}33`,
                  color: item.color === '#BCCA4B' ? '#374151' : 'white',
                }}
              >
                0{i + 1}
              </div>
              <div className="space-y-1">
                <h4 className="font-sans font-black text-base text-slate-950 tracking-tight leading-tight">
                  {item.title}
                </h4>
                <p className="text-slate-500 text-xs leading-relaxed">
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
              <Phone className="h-3.5 w-3.5" /> LICENSED ADVOCACY
            </span>
            <h2 className="font-serif font-black text-3xl md:text-4xl text-white tracking-tight leading-tight">
              Ready to speak with an<br />
              <span className="text-[#BCCA4B]">income planning specialist?</span>
            </h2>
            <p className="text-slate-200 text-sm leading-relaxed max-w-md">
              Receive a customized, zero-pressure annuity projection report. Our licensed independent coordinators compare contracts across all top-rated carriers with full commission disclosure.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => onSelectTopic('Postema Insurance', 'Consult an Income Specialist')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-slate-900 cursor-pointer active:scale-95 transition-all"
                style={{
                  background: 'linear-gradient(to bottom, #d4e04e, #BCCA4B)',
                  boxShadow: '0 6px 20px rgba(188,202,75,0.5), inset 0 1px 0 rgba(255,255,255,0.4)',
                }}
              >
                <Phone className="h-4 w-4" />
                <span>Consult an Income Specialist</span>
              </button>
            </div>
          </div>

          {/* Projections stats dashboard */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { stat: '0% Floor', label: 'Contractual Downside Protection' },
              { stat: 'Tax-Deferred', label: 'Uncapped Compounding Interest' },
              { stat: 'A-Rated', label: 'Highly Secure Top Carriers Check' },
              { stat: '100%', label: 'Commission and Fee Transparency' },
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
          RETIREMENT INCOME FAQ
      ══════════════════════════════════════════════ */}
      <section className="mb-20">
        <div className="text-center mb-12 space-y-3">
          <span className="inline-flex items-center gap-2 font-mono text-[10px] bg-[#1080C5]/10 text-[#1080C5] border border-[#1080C5]/20 px-4 py-1.5 rounded-full uppercase tracking-widest font-extrabold">
            <FileText className="h-3.5 w-3.5" /> ANNUITIES FAQ
          </span>
          <h2 className="font-serif font-black text-4xl md:text-5xl text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-500 text-sm max-w-2xl mx-auto leading-relaxed">
            Clear, transparent answers to the most common retirement income and index annuity questions.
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
                        onClick={() => onSelectTopic('Postema Insurance', faq.question)}
                        className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#1080C5] uppercase tracking-wider cursor-pointer hover:gap-2.5 transition-all duration-200"
                      >
                        Ask an Advisor About This <ArrowRight className="h-3.5 w-3.5" />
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
            <Sparkles className="h-3.5 w-3.5" /> COMPLIMENTARY FINANCIAL AUDIT
          </span>
          <h2 className="font-serif font-black text-3xl md:text-4xl text-slate-950 tracking-tight leading-tight">
            Build a Retirement Income Strategy<br />
            That Lasts a Lifetime
          </h2>
          <p className="text-slate-500 text-sm leading-relaxed max-w-lg mx-auto">
            Learn how protected growth strategies and guaranteed income solutions may help support your retirement goals while reducing exposure to market volatility.
          </p>
          <div className="pt-2 flex justify-center">
            <button
              onClick={() => onSelectTopic('Postema Insurance', 'Consult an Income Specialist')}
              className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-xl font-sans text-xs font-black uppercase tracking-wider text-slate-900 transition-all duration-200 cursor-pointer active:scale-95 hover:scale-[1.01]"
              style={{
                background: 'linear-gradient(to bottom, #d4e04e, #BCCA4B)',
                boxShadow: '0 6px 20px rgba(188,202,75,0.4), inset 0 1px 0 rgba(255,255,255,0.4)',
              }}
            >
              <Phone className="h-4 w-4 text-slate-700" />
              <span>Consult an Income Specialist</span>
              <ArrowRight className="h-4 w-4 text-slate-700" />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
