import { Helmet } from 'react-helmet-async';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {

  Scale,
  ShieldCheck,
  Percent,
  Award,
  FileText,
  HelpCircle,
  Clock,
  Sparkles,
  BookOpen,
  ChevronDown,
  AlertTriangle,
  Users,
  Phone,
  ArrowRight,
  Calendar,
  Layers,
  PiggyBank,
  DollarSign,
  Compass,
  Heart
} from 'lucide-react';

interface TaxesPortalProps {
  onSelectTopic: (brandName: string, topicName: string) => void;
}

/* ─────────────────────────────────────────────────────────────────────
   DATA
   ───────────────────────────────────────────────────────────────────── */
const incomeSources = [
  {
    title: 'Social Security Benefits',
    desc: 'Up to 85% of your Social Security benefits can be subject to federal income tax depending on your "provisional income" brackets.',
    taxEffect: '0% to 85% taxed',
    color: '#1080C5',
    icon: <Users className="h-6 w-6 text-brand-blue" />,
  },
  {
    title: 'Traditional IRAs & 401(k)s',
    desc: 'Contributions were tax-deferred. Distributions are taxed as ordinary income and subject to Required Minimum Distributions (RMDs).',
    taxEffect: '100% Ordinary Income tax',
    color: '#0b6aab',
    icon: <PiggyBank className="h-6 w-6 text-blue-600" />,
  },
  {
    title: 'Roth Accounts (IRA/401k)',
    desc: 'Contributions were post-tax. Payouts and growth are 100% tax-free in retirement, with no RMD requirements during your lifetime.',
    taxEffect: '100% Tax-Free',
    color: '#BCCA4B',
    icon: <ShieldCheck className="h-6 w-6 text-[#6e7724]" />,
  },
  {
    title: 'Pension Income',
    desc: 'Defined-benefit pension payouts are generally taxed as ordinary income at your current federal and state tax rates.',
    taxEffect: 'Ordinary Income tax',
    color: '#1080C5',
    icon: <Award className="h-6 w-6 text-brand-blue" />,
  },
  {
    title: 'Investment Income',
    desc: 'Capital gains and qualified dividends are taxed at preferential long-term capital gains rates (0%, 15%, or 20%), which are lower than ordinary income tax rates.',
    taxEffect: 'Preferential Capital Gains tax',
    color: '#0b6aab',
    icon: <Layers className="h-6 w-6 text-blue-600" />,
  },
  {
    title: 'Annuity Payouts',
    desc: 'For non-qualified annuities, distributions are taxed on an "exclusion ratio" basis—only the interest earnings portion is taxed.',
    taxEffect: 'Partially Taxed Interest',
    color: '#BCCA4B',
    icon: <Percent className="h-6 w-6 text-[#6e7724]" />,
  },
];

const dashboardModules = [
  {
    name: 'Withdrawal Sequencing',
    type: 'Asset Payout Coordination',
    desc: 'Drawing down assets in the correct order (e.g. taxable accounts first, then tax-deferred, and finally tax-free Roth accounts) to maximize lifetime tax-deferred compounding.',
    exposure: 'Minimizes early tax spikes',
    efficiency: 'Extends portfolio lifespan by 3 to 5 years',
    flexibility: 'Enables strategic Roth conversions in low-income gaps',
    complexity: 'Requires annual tax bracket projections',
    bestFor: 'Retirees with mixed taxable, deferred, and Roth assets.',
    color: '#1080C5',
  },
  {
    name: 'Tax Diversification',
    type: 'Balance Sheet Allocation',
    desc: 'Maintaining a balanced mix of tax-deferred, tax-free, and taxable asset buckets to give you distribution flexibility to manage your marginal tax bracket each year.',
    exposure: 'Protects from future tax rate hikes',
    efficiency: 'Allows control over taxable income limits',
    flexibility: 'Enables quick adjustments for unexpected medical costs',
    complexity: 'Requires forward-looking allocation during career',
    bestFor: 'Retirees seeking lifetime tax rate protection.',
    color: '#BCCA4B',
  },
];

const rmdSteps = [
  {
    step: '1',
    title: 'Understand RMD Rules',
    desc: 'Federal law requires you to start taking distributions from pre-tax accounts starting at age 73 (or 75).',
  },
  {
    step: '2',
    title: 'Distribution Timing',
    desc: 'Take your annual distribution before the December 31 deadline. Your first RMD can be deferred to April 1 of the following year.',
  },
  {
    step: '3',
    title: 'Tax Implications',
    desc: 'RMDs count as ordinary income, which can push you into higher tax brackets and trigger Social Security taxation.',
  },
  {
    step: '4',
    title: 'Planning Opportunities',
    desc: 'Implement Roth conversions before RMDs start, or use Qualified Charitable Distributions (QCDs) to satisfy RMDs tax-free.',
  },
  {
    step: '5',
    title: 'Long-Term Income',
    desc: 'Incorporate RMDs into your overall cash flow strategy to preserve principal and optimize legacy transfers.',
  },
];

const roadmapSteps = [
  {
    step: '1',
    title: 'Analyze Tax Exposure',
    desc: 'Calculate current tax brackets, provisional income margins, and project upcoming RMD timelines.',
  },
  {
    step: '2',
    title: 'Review Retirement Accounts',
    desc: 'Audit pre-tax, post-tax, and taxable accounts to determine your asset allocation profile.',
  },
  {
    step: '3',
    title: 'Evaluate Future Income Needs',
    desc: 'Project monthly cash flow demands and coordinate Social Security, pension, and portfolio payouts.',
  },
  {
    step: '4',
    title: 'Implement Tax Strategies',
    desc: 'Execute strategic Roth conversions, coordinate tax-bracket sweet spots, and implement QCDs.',
  },
  {
    step: '5',
    title: 'Monitor and Adjust',
    desc: 'Review tax code updates and adjust withdrawal sequences annually to maintain tax efficiency.',
  },
];

const faqs = [
  {
    question: 'How are Social Security benefits taxed?',
    answer: 'Social Security benefits are taxed based on your "provisional income," which is calculated as your Adjusted Gross Income (AGI) plus non-taxable interest, plus one-half of your Social Security benefits. If this total exceeds $25,000 for single filers or $32,000 for joint filers, up to 50% of your benefits can be taxed. If it exceeds $34,000 (single) or $44,000 (joint), up to 85% of your benefits may be subject to ordinary income tax.',
  },
  {
    question: 'What is a Required Minimum Distribution (RMD)?',
    answer: 'An RMD is the minimum amount the federal government requires you to withdraw annually from your retirement accounts (such as traditional IRAs, 401ks, and 403bs) once you reach a certain age (currently age 73 under Secure Act 2.0). The withdrawal amount is calculated based on your account balance at the end of the prior year and your life expectancy as determined by the IRS.',
  },
  {
    question: 'What is a Roth IRA Conversion?',
    answer: 'A Roth IRA Conversion is the process of transferring funds from a pre-tax traditional IRA or 401(k) into a post-tax Roth IRA. You must pay ordinary income tax on the converted amount in the year of the transfer, but the funds can then grow 100% tax-free, and future distributions are completely tax-free for you and your beneficiaries.',
  },
  {
    question: 'How does a Roth conversion protect against future tax increases?',
    answer: 'Since you pay tax on converted assets at today’s current tax rates, a Roth conversion locks in your tax rate. If federal income tax rates rise in the future, your Roth IRA distributions remain 100% tax-free, insulating your retirement income from rising taxes.',
  },
  {
    question: 'What is a Qualified Charitable Distribution (QCD)?',
    answer: 'A QCD allows individuals who are 70½ or older to transfer up to $105,000 annually directly from a traditional IRA to a qualified charity. The distributed amount is excluded from your taxable income and can be used to satisfy all or part of your annual Required Minimum Distribution (RMD) requirement, bypassing tax drag.',
  },
  {
    question: 'What is the penalty for missing an RMD?',
    answer: 'Missing or under-withdrawing an RMD triggers a severe federal tax penalty. Under the SECURE Act 2.0, the penalty is 25% of the amount that should have been withdrawn but was not. This penalty can be reduced to 10% if the mistake is corrected and a correction form is filed in a timely manner.',
  },
];

export default function TaxesPortal({ onSelectTopic }: TaxesPortalProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activeComparison, setActiveComparison] = useState(0);

  return (
    <div className="font-sans space-y-0 w-full pt-4">
      <Helmet>
        <title>Retirement Tax Planning | The Retirement Institute</title>
        <meta name="description" content="Strategic Roth conversions, Required Minimum Distributions (RMDs) formulas, and tax-bracket minimization." />
        <link rel="canonical" href="https://theretirementinstitute.org/taxes" />
        <script type="application/ld+json">
          {JSON.stringify({"@context":"https://schema.org","@type":"WebPage","name":"Retirement Tax Planning","description":"Strategic Roth conversions, Required Minimum Distributions (RMDs) formulas, and tax-bracket minimization.","url":"https://theretirementinstitute.org/taxes"})}
        </script>
      </Helmet>

      {/* ══════════════════════════════════════════════
          WHY TAX PLANNING MATTERS IN RETIREMENT
      ══════════════════════════════════════════════ */}
      <section className="mb-20">
        <div className="text-center mb-12 space-y-3">
          <span className="inline-flex items-center gap-2 font-mono text-[10px] bg-[#1080C5]/10 text-[#1080C5] border border-[#1080C5]/20 px-4 py-1.5 rounded-full uppercase tracking-widest font-extrabold">
            <AlertTriangle className="h-3.5 w-3.5" /> RETIREMENT TAXATION DYNAMICS
          </span>
          <h1 className="font-serif font-black text-4xl md:text-5xl text-slate-900 tracking-tight">
            Why Tax Planning Matters
          </h1>
          <p className="text-slate-500 text-sm max-w-2xl mx-auto leading-relaxed">
            Tax planning in retirement is about withdrawal efficiency and bracket optimization. Unstructured payouts can trigger unnecessary taxes.
          </p>
        </div>

        {/* Asymmetrical layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left panel */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <h3 className="font-serif font-black text-2xl md:text-3xl text-slate-900 tracking-tight leading-tight">
              Retirement income is not taxed the same as wages.
            </h3>
            <p className="text-slate-655 text-sm leading-relaxed font-sans font-medium">
              During your working years, your tax burden is managed through employer withholding and simple filing. In retirement, you must manage multiple income streams (Social Security, pensions, IRAs) yourself.
            </p>
            <p className="text-slate-655 text-sm leading-relaxed font-sans">
              Without a coordinated plan, your distributions can trigger the "tax torpedo" — an interactive effect that increases the taxable portion of your Social Security benefits and triggers higher Medicare premium surcharges (IRMAA).
            </p>

            <div className="p-5 rounded-2xl border border-amber-200 bg-amber-50/20">
              <p className="text-xs text-amber-900 font-sans leading-relaxed">
                <strong>Tax-Bracket Management:</strong> Strategic tax planning identifies low-income years (often between retirement and age 73 RMD start) to perform tax-efficient Roth conversions, permanently lowering lifetime taxes.
              </p>
            </div>
          </div>

          {/* Right: Asymmetrical skeuo panels */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              {
                title: 'Retirement Income Tax',
                desc: 'Pre-tax 401(k) and traditional IRA distributions are taxed as ordinary income, not capital gains.',
                icon: <Percent className="h-5 w-5 text-[#1080C5]" />,
                accent: '#1080C5',
              },
              {
                title: 'Social Security Taxation',
                desc: 'Up to 85% of Social Security benefits become taxable once provisional income limits are exceeded.',
                icon: <Users className="h-5 w-5 text-[#BCCA4B]" />,
                accent: '#BCCA4B',
              },
              {
                title: 'Tax Diversification',
                desc: 'Balancing taxable, tax-deferred, and Roth tax-free accounts gives you control over annual bracket exposures.',
                icon: <Layers className="h-5 w-5 text-[#0b6aab]" />,
                accent: '#0b6aab',
              },
              {
                title: 'Asset Preservation',
                desc: 'Minimizing annual tax drag preserves more core capital to compound and sustain your portfolio over 30 years.',
                icon: <ShieldCheck className="h-5 w-5 text-[#1080C5]" />,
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
          UNDERSTANDING RETIREMENT INCOME SOURCES
      ══════════════════════════════════════════════ */}
      <section className="mb-20">
        <div className="text-center mb-12 space-y-3">
          <span className="inline-flex items-center gap-2 font-mono text-[10px] bg-[#BCCA4B]/25 text-[#6e7724] border border-[#BCCA4B]/35 px-4 py-1.5 rounded-full uppercase tracking-widest font-extrabold">
            <BookOpen className="h-3.5 w-3.5" /> INCOME STRUCTURING
          </span>
          <h2 className="font-serif font-black text-4xl md:text-5xl text-slate-900 tracking-tight">
            Understanding Retirement Income Sources
          </h2>
          <p className="text-slate-500 text-sm max-w-2xl mx-auto leading-relaxed">
            Every retirement income source has unique tax rules. Our framework explains how taxes impact your net cash flow.
          </p>
        </div>

        {/* Visual interconnected skeuo panels */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {incomeSources.map((item, i) => (
            <div key={i} className="relative group text-left">
              <div className="skeuo-card-raised p-6 rounded-3xl h-full flex flex-col justify-between space-y-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div className="flex justify-between items-start">
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl shadow-sm">
                    {item.icon}
                  </div>
                  <span className="font-mono text-[9px] font-bold text-slate-400 bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-md uppercase tracking-wider">
                    {item.taxEffect}
                  </span>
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
          SOCIAL SECURITY TAX PLANNING
      ══════════════════════════════════════════════ */}
      <section className="mb-20">
        <div className="text-center mb-12 space-y-3">
          <span className="inline-flex items-center gap-2 font-mono text-[10px] bg-[#1080C5]/10 text-[#1080C5] border border-[#1080C5]/20 px-4 py-1.5 rounded-full uppercase tracking-widest font-extrabold">
            <Users className="h-3.5 w-3.5" /> BENEFITS COORDINATION
          </span>
          <h2 className="font-serif font-black text-4xl md:text-5xl text-slate-900 tracking-tight">
            Social Security Tax Planning
          </h2>
          <p className="text-slate-500 text-sm max-w-2xl mx-auto leading-relaxed">
            Up to 85% of your Social Security benefits can be taxed if you breach federal income thresholds. Learn how to navigate these boundaries.
          </p>
        </div>

        {/* Elevated glass-like containers */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {[
            {
              title: 'Provisional Income Thresholds',
              subtitle: 'The Taxation Formulas',
              desc: 'Provisional income is calculated as AGI plus half of your Social Security benefits, plus municipal bond interest. Exceeding thresholds triggers benefit taxation.',
              points: ['Single limits: $25k and $34k', 'Joint limits: $32k and $44k', 'Up to 85% benefits exposed to tax'],
            },
            {
              title: 'Distribution Coordination',
              subtitle: 'Marginal Bracket Control',
              desc: 'Draw distributions strategically from tax-free Roth accounts or cash reserves in years where you risk pushing your Social Security into the taxed zone.',
              points: ['Prevents sudden tax-bracket spikes', 'Minimizes Social Security taxation', 'Improves net retirement payout'],
            },
            {
              title: 'Medicare Surcharge Avoidance',
              subtitle: 'IRMAA Coordination',
              desc: 'Breaching certain tax limits triggers high Medicare Part B and Part D premium surcharges. Strategic tax planning keeps income below IRMAA cliffs.',
              points: ['Saves thousands on annual premiums', 'Tracks 2-year prior tax returns', 'Maintains predictable healthcare costs'],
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
                <p className="text-slate-500 text-xs leading-relaxed font-sans font-medium">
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
          RMD PLANNING TIMELINE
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
              <Layers className="h-3.5 w-3.5" /> MANDATORY DISTRIBUTION MANAGEMENT
            </span>
            <h2 className="font-serif font-black text-4xl md:text-5xl text-slate-900 tracking-tight">
              Required Minimum Distribution (RMD) Planning
            </h2>
            <p className="text-slate-500 text-sm max-w-2xl mx-auto leading-relaxed">
              Managing forced distributions from your tax-deferred accounts. Avoid the 25% tax penalty through proactive timing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 relative text-center">
            {/* Dashed connector line for desktop */}
            <div className="hidden lg:block absolute top-[28px] left-[10%] right-[10%] border-t-2 border-dashed border-[#1080C5]/20 z-0" />

            {rmdSteps.map((step, i) => (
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
          ROTH CONVERSION STRATEGIES
      ══════════════════════════════════════════════ */}
      <section className="mb-20">
        <div className="text-center mb-12 space-y-3">
          <span className="inline-flex items-center gap-2 font-mono text-[10px] bg-[#BCCA4B]/20 text-[#6e7724] border border-[#BCCA4B]/30 px-4 py-1.5 rounded-full uppercase tracking-widest font-extrabold">
            <Sparkles className="h-3.5 w-3.5" /> TAX-FREE WEALTH CONVERSION
          </span>
          <h2 className="font-serif font-black text-4xl md:text-5xl text-slate-900 tracking-tight">
            Roth Conversion Strategies
          </h2>
          <p className="text-slate-500 text-sm max-w-2xl mx-auto leading-relaxed">
            Convert pre-tax traditional IRA or 401(k) funds to tax-free Roth accounts strategically to reduce tax drag.
          </p>
        </div>

        {/* Floating elevated containers with sophisticated depth effects */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
          {[
            {
              title: 'Tax Rate Lock-In',
              desc: 'Convert pre-tax funds into a Roth account at today’s tax rates. This locks in your tax liabilities and protects you from future federal tax rate hikes.',
              icon: <Scale className="h-6 w-6 text-[#1080C5]" />
            },
            {
              title: 'Eliminate RMDs',
              desc: 'Unlike traditional IRAs, Roth IRAs do not require annual distributions during your lifetime, allowing assets to compound longer.',
              icon: <Clock className="h-6 w-6 text-[#BCCA4B]" />
            },
            {
              title: 'Low-Income Windows',
              desc: 'Take advantage of the "retirement tax valley" — the years between when you retire and when RMDs start — to execute conversions in low tax brackets.',
              icon: <Calendar className="h-6 w-6 text-[#0b6aab]" />
            },
            {
              title: 'Tax-Free Inheritances',
              desc: 'Provide your heirs with a 100% tax-free inheritance that is exempt from the 10-year distribution tax drag rules.',
              icon: <Award className="h-6 w-6 text-[#1080C5]" />
            }
          ].map((item, i) => (
            <div
              key={i}
              className="skeuo-card-raised p-6 rounded-3xl flex flex-col justify-between space-y-5 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="h-10 w-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center shadow-3xs">
                {item.icon}
              </div>
              <div className="space-y-2">
                <h4 className="font-sans font-black text-sm text-slate-950 tracking-tight leading-snug">
                  {item.title}
                </h4>
                <p className="text-slate-500 text-xs leading-relaxed font-medium">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          BUILDING A TAX-EFFICIENT PLAN
      ══════════════════════════════════════════════ */}
      <section className="mb-20">
        <div className="text-center mb-12 space-y-3">
          <span className="inline-flex items-center gap-2 font-mono text-[10px] bg-[#1080C5]/10 text-[#1080C5] border border-[#1080C5]/20 px-4 py-1.5 rounded-full uppercase tracking-widest font-extrabold">
            <Scale className="h-3.5 w-3.5" /> EXECUTIVE PLAN COMPARE
          </span>
          <h2 className="font-serif font-black text-4xl md:text-5xl text-slate-900 tracking-tight">
            Building a Tax-Efficient Plan
          </h2>
          <p className="text-slate-500 text-sm max-w-2xl mx-auto leading-relaxed">
            Compare key strategic structures within a tax-efficient retirement distribution framework.
          </p>
        </div>

        {/* Tab selection */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {dashboardModules.map((c, i) => (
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
              const c = dashboardModules[activeComparison];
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
                      </div>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="grid grid-cols-1 md:grid-cols-2 text-left">
                    <div className="p-8 border-r border-slate-100 space-y-4">
                      <h4 className="font-mono text-[10.5px] font-bold uppercase tracking-widest text-[#1080C5] mb-2">
                        Strategic Overview
                      </h4>
                      <p className="text-sm text-slate-700 leading-relaxed font-sans font-medium">{c.desc}</p>
                    </div>

                    <div className="p-8 space-y-3 text-xs">
                      <h4 className="font-mono text-[10.5px] font-bold uppercase tracking-widest text-slate-400 mb-2">
                        Tactical Benefits
                      </h4>
                      <div className="space-y-2.5">
                        <div className="flex justify-between border-b border-slate-100 pb-2">
                          <span className="font-medium text-slate-505">Tax Exposure Impact</span>
                          <span className="font-bold text-slate-900">{c.exposure}</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-100 pb-2">
                          <span className="font-medium text-slate-505">Portfolio Efficiency</span>
                          <span className="font-bold text-slate-900">{c.efficiency}</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-100 pb-2">
                          <span className="font-medium text-slate-505">Liquidity Flexibility</span>
                          <span className="font-bold text-slate-900">{c.flexibility}</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-100 pb-2">
                          <span className="font-medium text-slate-505">Planning Complexity</span>
                          <span className="font-bold text-slate-900">{c.complexity}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* CTA bar */}
                  <div className="px-8 py-5 bg-slate-50 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-slate-500 leading-relaxed text-left max-w-lg">
                      <strong className="text-slate-700">Need a retirement tax audit?</strong> Accredited coordinators compare tax exposure and construct distribution sequences across pre-tax and Roth holdings.
                    </p>
                    <button
                      onClick={() => onSelectTopic('Postema Accounting', `${c.name} Tax Review`)}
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
          RETIREMENT TAX PLANNING ROADMAP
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
              <Compass className="h-3.5 w-3.5" /> SYSTEMATIC TAX METHODOLOGY
            </span>
            <h2 className="font-serif font-black text-4xl md:text-5xl text-slate-900 tracking-tight">
              Retirement Tax Planning Roadmap
            </h2>
            <p className="text-slate-500 text-sm max-w-2xl mx-auto leading-relaxed">
              Our structured roadmap coordinates tax optimization across all your retirement assets.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 relative text-center">
            {/* Dashed connector line for desktop */}
            <div className="hidden lg:block absolute top-[28px] left-[10%] right-[10%] border-t-2 border-dashed border-[#1080C5]/20 z-0" />

            {roadmapSteps.map((step, i) => (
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
          WHY EDUCATION COMES FIRST
      ══════════════════════════════════════════════ */}
      <section className="mb-20">
        <div className="text-center mb-12 space-y-3">
          <span className="inline-flex items-center gap-2 font-mono text-[10px] bg-[#BCCA4B]/20 text-[#6e7724] border border-[#BCCA4B]/30 px-4 py-1.5 rounded-full uppercase tracking-widest font-extrabold">
            <BookOpen className="h-3.5 w-3.5" /> OBJECTIVE RETIREMENT LITERACY
          </span>
          <h2 className="font-serif font-black text-4xl md:text-5xl text-slate-900 tracking-tight">
            Why Education Comes First
          </h2>
          <p className="text-slate-500 text-sm max-w-2xl mx-auto leading-relaxed">
            Retirement decisions should be grounded in education. We explain federal tax rules clearly before you consult a professional.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left items-stretch">
          {/* Card 1: Tax Awareness */}
          <div className="lg:col-span-4 skeuo-card-raised p-6 rounded-3xl flex flex-col justify-between hover:scale-[1.01] transition-all duration-300">
            <div className="space-y-3">
              <div className="h-10 w-10 rounded-xl bg-[#1080C5]/10 flex items-center justify-center text-[#1080C5]">
                <FileText className="h-5 w-5" />
              </div>
              <h4 className="font-sans font-black text-lg text-slate-950 tracking-tight leading-tight">
                Tax Awareness
              </h4>
              <p className="text-slate-555 text-xs leading-relaxed font-medium">
                Understand the difference between tax deferral, tax exemption, and ordinary income tax drag to avoid forced tax spikes in retirement.
              </p>
            </div>
          </div>

          {/* Card 2: Retirement Income Planning */}
          <div className="lg:col-span-8 skeuo-card-raised p-6 rounded-3xl flex flex-col justify-between bg-gradient-to-br from-white via-white/80 to-[#EAF3FA]/30 hover:scale-[1.01] transition-all duration-300 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#1080C5]/05 rounded-full blur-2xl pointer-events-none" />
            <div className="space-y-3">
              <div className="h-10 w-10 rounded-xl bg-[#0b6aab]/10 flex items-center justify-center text-[#0b6aab]">
                <PiggyBank className="h-5 w-5" />
              </div>
              <h4 className="font-sans font-black text-lg text-slate-950 tracking-tight leading-tight">
                Retirement Income Planning
              </h4>
              <p className="text-slate-555 text-xs leading-relaxed max-w-2xl font-medium">
                Learn how to align multiple income streams (Social Security, pensions, annuities, IRAs) systematically to establish an optimized, predictable monthly cash flow.
              </p>
            </div>
          </div>

          {/* Card 3: Distribution Strategies */}
          <div className="lg:col-span-7 skeuo-card-raised p-6 rounded-3xl flex flex-col justify-between bg-gradient-to-br from-white via-white/80 to-[#EAF3FA]/30 hover:scale-[1.01] transition-all duration-300 relative overflow-hidden">
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#BCCA4B]/05 rounded-full blur-2xl pointer-events-none" />
            <div className="space-y-3">
              <div className="h-10 w-10 rounded-xl bg-[#BCCA4B]/10 flex items-center justify-center text-[#6e7724]">
                <Layers className="h-5 w-5" />
              </div>
              <h4 className="font-sans font-black text-lg text-slate-950 tracking-tight leading-tight">
                Distribution Strategies
              </h4>
              <p className="text-slate-555 text-xs leading-relaxed max-w-xl font-medium">
                Coordinate withdrawal sequencing across traditional, taxable, and Roth buckets to defer marginal income tax brackets and shield your capital from forced distributions.
              </p>
            </div>
          </div>

          {/* Card 4: Long-Term Financial Efficiency */}
          <div className="lg:col-span-5 skeuo-card-raised p-6 rounded-3xl flex flex-col justify-between hover:scale-[1.01] transition-all duration-300">
            <div className="space-y-3">
              <div className="h-10 w-10 rounded-xl bg-[#1080C5]/10 flex items-center justify-center text-[#1080C5]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h4 className="font-sans font-black text-lg text-slate-950 tracking-tight leading-tight">
                Long-Term Financial Efficiency
              </h4>
              <p className="text-slate-555 text-xs leading-relaxed font-medium">
                Reduce structural estate taxation and protect generational inheritance value by integrating QCDs and Roth conversion strategies into your retirement framework.
              </p>
            </div>
          </div>

          {/* Card 5: Informed Decision-Making */}
          <div className="lg:col-span-12 skeuo-card-raised p-6 rounded-3xl hover:scale-[1.01] transition-all duration-300 bg-gradient-to-r from-white to-[#EAF3FA]/20">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-3xl text-left">
                <div className="h-10 w-10 rounded-xl bg-[#0b6aab]/10 flex items-center justify-center text-[#0b6aab] mb-2">
                  <Award className="h-5 w-5" />
                </div>
                <h4 className="font-sans font-black text-lg text-slate-950 tracking-tight leading-tight">
                  Informed Decision-Making
                </h4>
                <p className="text-slate-555 text-xs leading-relaxed font-medium">
                  We believe you should understand how tax laws impact your portfolio before taking action. Our goal is to provide clear, unbiased education, empowering you to coordinate with CPA professionals confidently.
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
              <Phone className="h-3.5 w-3.5" /> ACCREDITED RETIREE TAX ADVOCACY
            </span>
            <h2 className="font-serif font-black text-3xl md:text-4xl text-white tracking-tight leading-tight">
              Ready to speak with a<br />
              <span className="text-[#BCCA4B]">retirement tax planner?</span>
            </h2>
            <p className="text-slate-200 text-sm leading-relaxed max-w-md">
              Receive a customized, zero-pressure tax exposure report. Our network coordinator connects you with accredited CPAs to coordinate bracket allocations, Roth conversions, and RMD schedules.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => onSelectTopic('Postema Accounting', 'Consult a Tax Planner')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-slate-900 cursor-pointer active:scale-95 transition-all"
                style={{
                  background: 'linear-gradient(to bottom, #d4e04e, #BCCA4B)',
                  boxShadow: '0 6px 20px rgba(188,202,75,0.5), inset 0 1px 0 rgba(255,255,255,0.4)',
                }}
              >
                <Phone className="h-4 w-4" />
                <span>Consult a Tax Planner</span>
              </button>
            </div>
          </div>

          {/* Tax stats dashboard */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { stat: 'QCD Eligible', label: 'Transfer up to $105k Tax-Free' },
              { stat: 'Secure 2.0', label: 'Forced RMD Age Delayed to 73' },
              { stat: 'Marginal Lock', label: 'Roth Conversions Insulate Gains' },
              { stat: '0% Capital Gains', label: 'Preferential Low Asset Tax Bracket' },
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
          RETIREMENT TAX FAQ
      ══════════════════════════════════════════════ */}
      <section className="mb-20">
        <div className="text-center mb-12 space-y-3">
          <span className="inline-flex items-center gap-2 font-mono text-[10px] bg-[#1080C5]/10 text-[#1080C5] border border-[#1080C5]/20 px-4 py-1.5 rounded-full uppercase tracking-widest font-extrabold">
            <HelpCircle className="h-3.5 w-3.5" /> RETIREMENT TAX FAQ
          </span>
          <h2 className="font-serif font-black text-4xl md:text-5xl text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-500 text-sm max-w-2xl mx-auto leading-relaxed">
            Clear, transparent answers to the most common retirement tax and distribution questions.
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
                        onClick={() => onSelectTopic('Postema Accounting', faq.question)}
                        className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#1080C5] uppercase tracking-wider cursor-pointer hover:gap-2.5 transition-all duration-200"
                      >
                        Ask a Advisor About This <ArrowRight className="h-3.5 w-3.5" />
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
            <Sparkles className="h-3.5 w-3.5" /> COMPLIMENTARY TAX ESTIMATE AUDIT
          </span>
          <h2 className="font-serif font-black text-3xl md:text-4xl text-slate-950 tracking-tight leading-tight">
            Build a More Tax-Efficient Retirement Strategy
          </h2>
          <p className="text-slate-550 text-sm leading-relaxed max-w-lg mx-auto font-medium">
            Learn how retirement-focused tax planning strategies may help improve income efficiency, preserve assets, and support your long-term retirement goals.
          </p>
          <div className="pt-2 flex justify-center">
            <button
              onClick={() => onSelectTopic('Postema Accounting', 'Consult a Tax Planner')}
              className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-xl font-sans text-xs font-black uppercase tracking-wider text-slate-900 transition-all duration-200 cursor-pointer active:scale-95 hover:scale-[1.01]"
              style={{
                background: 'linear-gradient(to bottom, #d4e04e, #BCCA4B)',
                boxShadow: '0 6px 20px rgba(188,202,75,0.4), inset 0 1px 0 rgba(255,255,255,0.4)',
              }}
            >
              <Phone className="h-4 w-4 text-slate-700" />
              <span>Consult a Tax Planner</span>
              <ArrowRight className="h-4 w-4 text-slate-700" />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
