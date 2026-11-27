import { Helmet } from 'react-helmet-async';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {

  ShieldCheck,
  Clock,
  AlertTriangle,
  ChevronDown,
  CheckCircle,
  ArrowRight,
  Phone,
  BookOpen,
  Stethoscope,
  Pill,
  Activity,
  Heart,
  Calendar,
  DollarSign,
  Users,
  FileText,
  Star,
  Info,
  Award,
  Zap,
} from 'lucide-react';

interface MedicarePortalProps {
  onSelectTopic: (brandName: string, topicName: string) => void;
}

/* ─────────────────────────────────────────────────────────────────────
   DATA
───────────────────────────────────────────────────────────────────── */
const medicareParts = [
  {
    letter: 'A',
    name: 'Hospital Insurance',
    color: '#1080C5',
    icon: <Activity className="h-7 w-7" />,
    tag: 'Usually Premium-Free',
    headline: 'Covers inpatient hospital stays, skilled nursing, hospice, and some home health care.',
    details: [
      'Inpatient hospital care (days 1–60 covered after deductible)',
      'Skilled nursing facility care following a qualifying hospital stay',
      'Hospice and palliative care for terminal diagnoses',
      'Home health care when medically necessary',
    ],
    cost: 'Most people pay $0/month if they worked 40+ quarters (10 years)',
    note: 'Part A is automatic when you claim Social Security at 65.',
  },
  {
    letter: 'B',
    name: 'Medical Insurance',
    color: '#0b6aab',
    icon: <Stethoscope className="h-7 w-7" />,
    tag: 'Monthly Premium Required',
    headline: 'Covers outpatient care, preventive services, doctor visits, and durable medical equipment.',
    details: [
      'Doctor office visits and outpatient services',
      'Preventive screenings and annual wellness visits',
      'Durable medical equipment (wheelchairs, walkers)',
      'Mental health services and clinical research',
    ],
    cost: 'Standard 2025 premium: $185/month (income-based IRMAA surcharges may apply)',
    note: 'Failing to enroll in Part B when eligible causes a permanent 10%/year late penalty.',
  },
  {
    letter: 'C',
    name: 'Medicare Advantage',
    color: '#BCCA4B',
    icon: <Heart className="h-7 w-7 text-[#6e7724]" />,
    tag: 'Private Plan Option',
    headline: 'Bundles Parts A & B through private insurers, often with dental, vision, and hearing extras.',
    details: [
      'All Part A and Part B benefits in one plan',
      'Often includes dental, vision, hearing, and fitness benefits',
      'May require using in-network doctors and facilities',
      'Maximum Out-of-Pocket limit protects against catastrophic costs',
    ],
    cost: 'Many plans charge $0 additional premium (you still pay Part B)',
    note: 'Network restrictions mean your current doctors may not be covered.',
  },
  {
    letter: 'D',
    name: 'Prescription Drug Coverage',
    color: '#1080C5',
    icon: <Pill className="h-7 w-7" />,
    tag: 'Standalone Drug Plans',
    headline: 'Covers prescription drugs through private insurers. Crucial to avoid the Part D penalty.',
    details: [
      'Formulary (drug list) varies by plan and year',
      'Coverage gap ("donut hole") limits have changed under IRA 2022',
      'Catastrophic coverage kicks in at out-of-pocket threshold',
      'Extra Help (LIS) available for low-income beneficiaries',
    ],
    cost: 'Average premium: $36–$55/month depending on plan and region',
    note: 'Late enrollment penalty: 1% of national base premium per uncovered month — permanent.',
  },
];

const timelineItems = [
  {
    period: 'Initial Enrollment Period',
    abbr: 'IEP',
    color: '#1080C5',
    icon: <Star className="h-5 w-5" />,
    duration: '7 months',
    description: 'Begins 3 months before your 65th birthday, includes your birthday month, and extends 3 months after.',
    action: 'Enroll in Parts A and B. Sign up for Part D or Advantage plan.',
    warning: null,
    highlight: true,
  },
  {
    period: 'Special Enrollment Period',
    abbr: 'SEP',
    color: '#BCCA4B',
    icon: <Zap className="h-5 w-5 text-[#6e7724]" />,
    duration: '8 months',
    description: 'Triggered when you lose employer/union coverage. Gives you 8 months to enroll penalty-free.',
    action: 'Enroll within 8 months of losing creditable coverage to avoid late penalties.',
    warning: 'You must have had creditable employer coverage during the gap period.',
    highlight: false,
  },
  {
    period: 'General Enrollment Period',
    abbr: 'GEP',
    color: '#64748b',
    icon: <Calendar className="h-5 w-5" />,
    duration: 'Jan 1 – Mar 31',
    description: 'Annual window for those who missed their IEP and don\'t qualify for an SEP.',
    action: 'Coverage begins July 1. Late enrollment penalties will apply permanently.',
    warning: 'Permanent 10% Part B penalty per 12 months without coverage.',
    highlight: false,
  },
  {
    period: 'Annual Enrollment Period',
    abbr: 'AEP',
    color: '#1080C5',
    icon: <Clock className="h-5 w-5" />,
    duration: 'Oct 15 – Dec 7',
    description: 'Switch between Original Medicare and Medicare Advantage, or change Part D plans.',
    action: 'Review and update your plan annually. Drug formularies and premiums change every year.',
    warning: null,
    highlight: false,
  },
];

const mistakes = [
  {
    icon: <AlertTriangle className="h-6 w-6" />,
    title: 'Late Part B Enrollment',
    severity: 'Critical',
    penalty: '+10% per year, permanent',
    description: 'Missing your IEP without creditable employer coverage triggers a lifelong premium surcharge. At $185/month, a 2-year delay adds $37/month forever.',
    color: '#dc2626',
  },
  {
    icon: <DollarSign className="h-6 w-6" />,
    title: 'Late Part D Enrollment',
    severity: 'High',
    penalty: '+1% per uncovered month, permanent',
    description: 'Every month without creditable drug coverage adds 1% to your Part D base premium. 24 months = 24% permanent surcharge on top of your plan cost.',
    color: '#ea580c',
  },
  {
    icon: <FileText className="h-6 w-6" />,
    title: 'Incorrect Plan Selection',
    severity: 'High',
    penalty: 'Out-of-network costs & coverage gaps',
    description: 'Selecting an Advantage plan without verifying your doctors are in-network, or choosing Part D without confirming your medications are on the formulary.',
    color: '#d97706',
  },
  {
    icon: <Users className="h-6 w-6" />,
    title: 'Ignoring IRMAA Brackets',
    severity: 'Medium',
    penalty: 'Up to $628/month in surcharges',
    description: 'High-income beneficiaries face Income Related Monthly Adjustment Amounts. Failing to appeal an incorrect IRMAA based on prior-year income can cost thousands.',
    color: '#1080C5',
  },
];

const comparisonData = [
  {
    name: 'Original Medicare',
    subtitle: 'Parts A + B',
    color: '#1080C5',
    pros: ['Nationwide doctor access — no networks', 'Predictable federal rules, not carrier policies', 'Works with any Medicare supplement (Medigap)', 'No referrals needed for specialists'],
    cons: ['No out-of-pocket maximum', 'No drug coverage (need separate Part D)', 'No dental, vision, or hearing extras', '20% coinsurance after deductible indefinitely'],
    bestFor: 'Those with complex health needs, specialists nationwide, or frequent travel.',
    cost: 'Part B: $185/mo + 20% coinsurance',
  },
  {
    name: 'Medicare Advantage',
    subtitle: 'Part C',
    color: '#0b6aab',
    pros: ['$0 or low additional premium options', 'Built-in maximum out-of-pocket protection', 'Often includes dental, vision, hearing, fitness', 'Coordinated care model can simplify billing'],
    cons: ['In-network restrictions — may lose your doctors', 'Prior authorizations can delay care', 'Benefits and premiums change annually', 'Plan can exit your area, forcing a switch'],
    bestFor: 'Relatively healthy beneficiaries comfortable with managed-care networks.',
    cost: 'Often $0 additional (still pay Part B)',
  },
  {
    name: 'Medigap / Supplement',
    subtitle: 'Supplemental Plans',
    color: '#BCCA4B',
    pros: ['Covers Original Medicare cost-sharing gaps', 'Nationwide access — use any Medicare doctor', 'Predictable out-of-pocket costs monthly', 'Renews annually — carrier can\'t cancel it'],
    cons: ['Monthly premiums can be $100–$350+', 'Does not include drug coverage (add Part D)', 'Underwriting required if enrolling after initial window', 'Benefits standardized — Plan G is most popular'],
    bestFor: 'Those wanting maximum flexibility and cost predictability with Original Medicare.',
    cost: 'Plan G avg: $130–$250/mo depending on age and location',
  },
];

const educationPillars = [
  {
    icon: <BookOpen className="h-8 w-8" />,
    title: 'Objective Guidance',
    description: 'We explain federal Medicare rules — not carrier talking points. Your understanding comes first, before any conversation with an advisor.',
    color: '#1080C5',
  },
  {
    icon: <ShieldCheck className="h-8 w-8" />,
    title: 'CMS Compliance First',
    description: 'All content follows CMS Medicare Communication & Marketing Guidelines. No misleading comparisons, no deceptive enrollment tactics.',
    color: '#0b6aab',
  },
  {
    icon: <Award className="h-8 w-8" />,
    title: 'Federal Medicare Education',
    description: 'We reference official CMS publications and Medicare.gov data — ensuring everything you read is grounded in federal regulation.',
    color: '#BCCA4B',
  },
  {
    icon: <Users className="h-8 w-8" />,
    title: 'Transparent Process',
    description: 'When you\'re ready to speak with an advisor, we connect you with licensed professionals who disclose their compensation and carrier relationships upfront.',
    color: '#1080C5',
  },
];

const faqs = [
  {
    question: 'When should I enroll in Medicare?',
    answer: 'Most people should enroll during their 7-month Initial Enrollment Period (IEP) — which starts 3 months before the month you turn 65. If you have creditable employer or union coverage, you may delay without penalty. Otherwise, late enrollment in Part B or Part D triggers permanent surcharges.',
  },
  {
    question: 'What\'s the difference between Medicare Advantage and Original Medicare?',
    answer: 'Original Medicare (Parts A & B) is administered by the federal government and gives you access to any doctor or hospital that accepts Medicare nationwide. Medicare Advantage (Part C) is provided by private insurers approved by CMS — they bundle Parts A & B and often add extra benefits, but typically restrict you to an in-network provider panel.',
  },
  {
    question: 'Can I get dental, vision, and hearing coverage with Medicare?',
    answer: 'Original Medicare does not cover routine dental, vision, or hearing services. Medicare Advantage plans frequently bundle these benefits at no additional premium. Alternatively, you can purchase standalone dental and vision insurance to supplement Original Medicare.',
  },
  {
    question: 'What is IRMAA and will it affect me?',
    answer: 'IRMAA (Income Related Monthly Adjustment Amount) is a surcharge applied to Part B and Part D premiums for beneficiaries whose Modified Adjusted Gross Income (MAGI) exceeds certain thresholds. In 2025, individuals with income above $106,000 and couples above $212,000 pay more. If your income was high two years ago but has since decreased (e.g., retirement), you can appeal your IRMAA to Social Security.',
  },
  {
    question: 'What is the Medicare "coverage gap" or donut hole?',
    answer: 'The Part D coverage gap was a phase where beneficiaries paid a higher percentage of drug costs. Under the Inflation Reduction Act of 2022, the coverage gap effectively closes in 2025 — out-of-pocket drug costs are capped at $2,000/year for Part D enrollees. This is a major improvement for people with high medication costs.',
  },
  {
    question: 'Do I need Medicare if I\'m still working at 65?',
    answer: 'It depends on employer size. If your employer has fewer than 20 employees, Medicare becomes primary and you must enroll to avoid gaps. If your employer has 20+ employees, your employer plan stays primary and you may delay Medicare without penalty — as long as you have creditable coverage. Always verify with your HR department and a benefits counselor before delaying.',
  },
  {
    question: 'What is Medigap and how does it differ from Medicare Advantage?',
    answer: 'Medigap (Medicare Supplement Insurance) works alongside Original Medicare to cover cost-sharing gaps like deductibles, coinsurance, and copays. It does NOT include drug coverage (add Part D separately). Medicare Advantage replaces Original Medicare entirely through a private carrier. You cannot have both Medigap and Medicare Advantage simultaneously.',
  },
];

/* ─────────────────────────────────────────────────────────────────────
   COMPONENT
───────────────────────────────────────────────────────────────────── */
export default function MedicarePortal({ onSelectTopic }: MedicarePortalProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activeComparison, setActiveComparison] = useState(0);
  const [activePart, setActivePart] = useState(0);

  return (
    <div className="font-sans space-y-0 w-full pt-4">
      <Helmet>
        <title>Medicare Guide | The Retirement Institute</title>
        <meta name="description" content="Demystifies Medicare Parts A, B, C, and D, premiums, deductible details, and Advantage vs. Original plan comparisons." />
        <link rel="canonical" href="https://theretirementinstitute.org/medicare" />
        <script type="application/ld+json">
          {JSON.stringify({"@context":"https://schema.org","@type":"WebPage","name":"Medicare Guide","description":"Demystifies Medicare Parts A, B, C, and D, premiums, deductible details, and Advantage vs. Original plan comparisons.","url":"https://theretirementinstitute.org/medicare"})}
        </script>
      </Helmet>

      {/* ══════════════════════════════════════════════
          UNDERSTANDING MEDICARE PARTS A–D
      ══════════════════════════════════════════════ */}
      <section className="mb-20">
        {/* Section header */}
        <div className="text-center mb-12 space-y-3">
          <span className="inline-flex items-center gap-2 font-mono text-[10px] bg-[#1080C5]/10 text-[#1080C5] border border-[#1080C5]/20 px-4 py-1.5 rounded-full uppercase tracking-widest font-extrabold">
            <BookOpen className="h-3.5 w-3.5" /> FEDERAL EDUCATION
          </span>
          <h1 className="font-serif font-black text-4xl md:text-5xl text-slate-900 tracking-tight">
            Understanding Medicare
          </h1>
          <p className="text-slate-500 text-sm max-w-2xl mx-auto leading-relaxed">
            Medicare is divided into distinct parts, each covering different healthcare needs. Understanding what each part covers — and what it costs — is your first line of defense.
          </p>
        </div>

        {/* Part selector tabs */}
        <div className="flex items-center justify-center gap-2 mb-10 flex-wrap">
          {medicareParts.map((part, i) => (
            <button
              key={i}
              onClick={() => setActivePart(i)}
              className={`px-5 py-2.5 rounded-xl font-mono text-xs font-black uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                activePart === i
                  ? 'text-white shadow-lg scale-105'
                  : 'bg-white border border-slate-200 text-slate-600 hover:border-[#1080C5]/30 hover:text-[#1080C5]'
              }`}
              style={activePart === i ? {
                background: `linear-gradient(to bottom, ${part.color}, ${part.color}dd)`,
                boxShadow: `0 6px 20px ${part.color}55, inset 0 1px 0 rgba(255,255,255,0.2)`,
              } : {}}
            >
              Part {part.letter}
            </button>
          ))}
        </div>

        {/* Active Part Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activePart}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {(() => {
              const part = medicareParts[activePart];
              const isGreen = part.color === '#BCCA4B';
              return (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Main card */}
                  <div className="lg:col-span-8 rounded-3xl overflow-hidden border border-slate-200"
                    style={{ boxShadow: '0 20px 50px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.9)' }}
                  >
                    {/* Color header */}
                    <div className="p-8 text-white relative overflow-hidden"
                      style={{ background: `linear-gradient(135deg, ${part.color} 0%, ${part.color}cc 100%)` }}
                    >
                      <div className="absolute inset-0 opacity-10"
                        style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)', backgroundSize: '20px 20px' }}
                      />
                      <div className="relative z-10 flex items-start gap-6">
                        <div className="h-16 w-16 rounded-2xl flex items-center justify-center shrink-0"
                          style={{ background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.3)' }}
                        >
                          <span className={`font-black text-3xl ${isGreen ? 'text-slate-900' : 'text-white'}`}>{part.letter}</span>
                        </div>
                        <div>
                          <span className={`font-mono text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full ${isGreen ? 'bg-slate-900/20 text-slate-900' : 'bg-white/20 text-white'}`}>
                            {part.tag}
                          </span>
                          <h3 className={`font-serif font-black text-2xl mt-2 ${isGreen ? 'text-slate-900' : 'text-white'}`}>
                            Medicare Part {part.letter} — {part.name}
                          </h3>
                          <p className={`text-sm mt-1 leading-relaxed max-w-lg ${isGreen ? 'text-slate-800' : 'text-white/85'}`}>
                            {part.headline}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Body */}
                    <div className="p-8 bg-white space-y-6">
                      <div>
                        <h4 className="font-mono text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3">What's Covered</h4>
                        <ul className="space-y-2.5">
                          {part.details.map((d, i) => (
                            <li key={i} className="flex items-start gap-3">
                              <CheckCircle className="h-4 w-4 text-[#1080C5] shrink-0 mt-0.5" />
                              <span className="text-sm text-slate-700 leading-relaxed">{d}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-2xl p-4 border border-[#1080C5]/20"
                        style={{ background: 'linear-gradient(to bottom, #EAF3FA, #f0f8ff)', boxShadow: 'inset 0 2px 6px rgba(16,128,197,0.08)' }}
                      >
                        <p className="font-mono text-[9px] font-bold uppercase tracking-widest text-[#1080C5]/70 mb-1">Typical Cost</p>
                        <p className="font-bold text-slate-900 text-sm">{part.cost}</p>
                      </div>
                    </div>
                  </div>

                  {/* Side note card */}
                  <div className="lg:col-span-4 space-y-4">
                    <div className="rounded-2xl p-6 border border-amber-200 bg-gradient-to-b from-amber-50 to-white"
                      style={{ boxShadow: '0 8px 24px rgba(245,158,11,0.1), inset 0 1px 0 rgba(255,255,255,0.9)' }}
                    >
                      <div className="flex items-start gap-3">
                        <AlertTriangle className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-bold text-amber-900 text-xs uppercase tracking-wider mb-1">Important Note</p>
                          <p className="text-amber-800 text-sm leading-relaxed">{part.note}</p>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-2xl p-6 border border-[#1080C5]/15 bg-gradient-to-b from-white to-slate-50"
                      style={{ boxShadow: '0 8px 24px rgba(0,0,0,0.06), inset 0 1px 0 rgba(255,255,255,0.9)' }}
                    >
                      <div className="flex items-center gap-2 mb-3">
                        {part.icon}
                        <p className="font-bold text-slate-900 text-sm">Part {part.letter} — Quick Facts</p>
                      </div>
                      <div className="space-y-2.5 text-xs text-slate-600">
                        <div className="flex justify-between border-b border-slate-100 pb-2">
                          <span className="font-medium">Coverage Type</span>
                          <span className="font-bold text-slate-900">{part.name}</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-100 pb-2">
                          <span className="font-medium">Status</span>
                          <span className="font-bold text-slate-900">{part.tag}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => onSelectTopic('Postema Insurance', `Part ${part.letter} Medicare Consultation`)}
                        className="mt-5 w-full py-2.5 rounded-xl text-white font-bold text-xs uppercase tracking-wider cursor-pointer transition-all duration-200 active:scale-[0.98]"
                        style={{
                          background: `linear-gradient(to bottom, ${part.color}, ${part.color}cc)`,
                          boxShadow: `0 4px 12px ${part.color}44, inset 0 1px 0 rgba(255,255,255,0.15)`,
                        }}
                      >
                        Get Part {part.letter} Guidance
                      </button>
                    </div>
                  </div>
                </div>
              );
            })()}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* ══════════════════════════════════════════════
          ENROLLMENT TIMELINE
      ══════════════════════════════════════════════ */}
      <section className="mb-20 relative overflow-hidden rounded-3xl py-16 px-8 md:px-14"
        style={{
          background: 'linear-gradient(135deg, #f8fafc 0%, #EAF3FA 100%)',
          border: '1px solid rgba(16,128,197,0.12)',
          boxShadow: '0 20px 60px rgba(16,128,197,0.08), inset 0 1px 0 rgba(255,255,255,0.9)',
        }}
      >
        <div className="absolute inset-0 opacity-[0.06]"
          style={{ backgroundImage: 'radial-gradient(circle, #1080C5 1.5px, transparent 1.5px)', backgroundSize: '24px 24px' }}
        />

        <div className="relative z-10">
          <div className="text-center mb-12 space-y-3">
            <span className="inline-flex items-center gap-2 font-mono text-[10px] bg-[#1080C5]/10 text-[#1080C5] border border-[#1080C5]/20 px-4 py-1.5 rounded-full uppercase tracking-widest font-extrabold">
              <Calendar className="h-3.5 w-3.5" /> CRITICAL DEADLINES
            </span>
            <h2 className="font-serif font-black text-4xl md:text-5xl text-slate-900 tracking-tight">
              Medicare Enrollment Timeline
            </h2>
            <p className="text-slate-500 text-sm max-w-2xl mx-auto leading-relaxed">
              Missing the right enrollment window can mean permanent financial penalties. Know your periods — and act at the right time.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {/* Connector line (desktop) */}
            <div className="hidden lg:block absolute top-[52px] left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-[#1080C5] via-[#BCCA4B] to-slate-300 z-0" />

            {timelineItems.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative z-10"
              >
                {/* Milestone marker */}
                <div className="flex justify-center mb-4">
                  <div className={`h-14 w-14 rounded-full flex items-center justify-center border-4 border-white ${item.highlight ? 'scale-110' : ''}`}
                    style={{
                      background: item.color === '#BCCA4B'
                        ? 'linear-gradient(to bottom, #d4e04e, #BCCA4B)'
                        : `linear-gradient(to bottom, ${item.color}, ${item.color}cc)`,
                      boxShadow: `0 6px 20px ${item.color}55, inset 0 1px 0 rgba(255,255,255,0.25)`,
                      color: item.color === '#BCCA4B' ? '#374151' : 'white',
                    }}
                  >
                    {item.icon}
                  </div>
                </div>

                {/* Card */}
                <div className="rounded-2xl p-5 bg-white border border-slate-200 h-full"
                  style={{ boxShadow: '0 8px 24px rgba(0,0,0,0.06), inset 0 1px 0 rgba(255,255,255,0.9)' }}
                >
                  <div className="mb-1">
                    <span className="font-mono text-[9px] font-extrabold uppercase tracking-widest px-2 py-0.5 rounded-md"
                      style={{
                        color: item.color === '#BCCA4B' ? '#6e7724' : item.color,
                        background: item.color === '#BCCA4B' ? '#f3f8d5' : `${item.color}15`,
                      }}
                    >
                      {item.abbr}
                    </span>
                  </div>
                  <h4 className="font-bold text-slate-900 text-sm mt-2 leading-tight">{item.period}</h4>
                  <p className="font-mono text-[9px] text-slate-400 uppercase tracking-wider mt-1">{item.duration}</p>
                  <p className="text-xs text-slate-600 leading-relaxed mt-2.5">{item.description}</p>
                  <div className="mt-3 pt-3 border-t border-slate-100">
                    <p className="text-[10px] font-bold text-[#1080C5] leading-relaxed">{item.action}</p>
                  </div>
                  {item.warning && (
                    <div className="mt-2 flex items-start gap-2 rounded-lg px-2.5 py-2 bg-red-50 border border-red-100">
                      <AlertTriangle className="h-3.5 w-3.5 text-red-500 shrink-0 mt-0.5" />
                      <p className="text-[10px] text-red-700 leading-relaxed">{item.warning}</p>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          AVOID COSTLY MISTAKES
      ══════════════════════════════════════════════ */}
      <section className="mb-20">
        <div className="text-center mb-12 space-y-3">
          <span className="inline-flex items-center gap-2 font-mono text-[10px] bg-red-50 text-red-700 border border-red-100 px-4 py-1.5 rounded-full uppercase tracking-widest font-extrabold">
            <AlertTriangle className="h-3.5 w-3.5" /> FINANCIAL RISK ADVISORY
          </span>
          <h2 className="font-serif font-black text-4xl md:text-5xl text-slate-900 tracking-tight">
            Avoid Costly Medicare Mistakes
          </h2>
          <p className="text-slate-500 text-sm max-w-2xl mx-auto leading-relaxed">
            Some Medicare mistakes are permanent. The penalties below cannot be reversed — understanding them before you're 65 is essential.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {mistakes.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl overflow-hidden border"
              style={{
                borderColor: `${m.color}30`,
                boxShadow: `0 8px 30px ${m.color}15, inset 0 1px 0 rgba(255,255,255,0.9)`,
              }}
            >
              {/* Severity bar */}
              <div className="px-6 py-4 flex items-center justify-between"
                style={{ background: `linear-gradient(to right, ${m.color}18, ${m.color}08)`, borderBottom: `1px solid ${m.color}20` }}
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl flex items-center justify-center"
                    style={{ background: `${m.color}20`, color: m.color, boxShadow: `inset 0 1px 3px ${m.color}30` }}
                  >
                    {m.icon}
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 text-sm">{m.title}</p>
                    <span className="font-mono text-[9px] font-extrabold uppercase tracking-widest px-2 py-0.5 rounded-md text-white"
                      style={{ background: m.color }}
                    >
                      {m.severity} Risk
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-mono text-[9px] text-slate-400 uppercase tracking-wider">Penalty</p>
                  <p className="font-black text-sm" style={{ color: m.color }}>{m.penalty}</p>
                </div>
              </div>

              <div className="px-6 py-5 bg-white">
                <p className="text-sm text-slate-600 leading-relaxed">{m.description}</p>
                <button
                  onClick={() => onSelectTopic('Postema Insurance', `${m.title} — Medicare Guidance`)}
                  className="mt-4 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider cursor-pointer transition-all hover:gap-2.5 duration-200"
                  style={{ color: m.color }}
                >
                  Get Guidance on This Risk <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          COVERAGE COMPARISON
      ══════════════════════════════════════════════ */}
      <section className="mb-20">
        <div className="text-center mb-12 space-y-3">
          <span className="inline-flex items-center gap-2 font-mono text-[10px] bg-[#1080C5]/10 text-[#1080C5] border border-[#1080C5]/20 px-4 py-1.5 rounded-full uppercase tracking-widest font-extrabold">
            <Info className="h-3.5 w-3.5" /> UNBIASED COMPARISON
          </span>
          <h2 className="font-serif font-black text-4xl md:text-5xl text-slate-900 tracking-tight">
            Medicare Coverage Comparison
          </h2>
          <p className="text-slate-500 text-sm max-w-2xl mx-auto leading-relaxed">
            Understanding your options without the sales pitch. Each path has real trade-offs — we explain them honestly.
          </p>
        </div>

        {/* Tab selector */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {comparisonData.map((c, i) => (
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

        <AnimatePresence mode="wait">
          <motion.div
            key={activeComparison}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
          >
            {(() => {
              const c = comparisonData[activeComparison];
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
                        <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-white/70">{c.subtitle}</p>
                        <h3 className="font-serif font-black text-2xl text-white mt-1">{c.name}</h3>
                        <p className="text-white/80 text-xs mt-1.5 italic">{c.bestFor}</p>
                      </div>
                      <div className="rounded-xl px-5 py-3 text-center shrink-0"
                        style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.2)' }}
                      >
                        <p className="font-mono text-[9px] text-white/70 uppercase tracking-wider">Typical Cost</p>
                        <p className="font-black text-white text-sm mt-1">{c.cost}</p>
                      </div>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="grid grid-cols-1 md:grid-cols-2 bg-white">
                    {/* Pros */}
                    <div className="p-8 border-r border-slate-100">
                      <h4 className="font-mono text-[10px] font-bold uppercase tracking-widest text-emerald-600 mb-4 flex items-center gap-2">
                        <CheckCircle className="h-4 w-4" /> Advantages
                      </h4>
                      <ul className="space-y-3">
                        {c.pros.map((pro, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <div className="h-5 w-5 rounded-full bg-emerald-100 flex items-center justify-center shrink-0 mt-0.5">
                              <CheckCircle className="h-3.5 w-3.5 text-emerald-600" />
                            </div>
                            <span className="text-sm text-slate-700 leading-relaxed">{pro}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Cons */}
                    <div className="p-8">
                      <h4 className="font-mono text-[10px] font-bold uppercase tracking-widest text-red-500 mb-4 flex items-center gap-2">
                        <AlertTriangle className="h-4 w-4" /> Limitations to Know
                      </h4>
                      <ul className="space-y-3">
                        {c.cons.map((con, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <div className="h-5 w-5 rounded-full bg-red-50 flex items-center justify-center shrink-0 mt-0.5">
                              <AlertTriangle className="h-3.5 w-3.5 text-red-400" />
                            </div>
                            <span className="text-sm text-slate-700 leading-relaxed">{con}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* CTA bar */}
                  <div className="px-8 py-5 bg-slate-50 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-slate-500 leading-relaxed max-w-lg">
                      <strong className="text-slate-700">Not sure which is right for you?</strong> Our licensed Medicare advisors provide unbiased plan comparisons with full carrier disclosure.
                    </p>
                    <button
                      onClick={() => onSelectTopic('Postema Insurance', `${c.name} Plan Comparison`)}
                      className="px-6 py-2.5 rounded-xl text-white font-bold text-xs uppercase tracking-wider cursor-pointer shrink-0 transition-all active:scale-95"
                      style={{
                        background: `linear-gradient(to bottom, ${c.color}, ${c.color}cc)`,
                        boxShadow: `0 4px 12px ${c.color}44, inset 0 1px 0 rgba(255,255,255,0.15)`,
                      }}
                    >
                      Compare {c.name}
                    </button>
                  </div>
                </div>
              );
            })()}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* ══════════════════════════════════════════════
          WHY EDUCATION COMES FIRST
      ══════════════════════════════════════════════ */}
      <section className="mb-20">
        <div className="text-center mb-12 space-y-3">
          <span className="inline-flex items-center gap-2 font-mono text-[10px] bg-[#BCCA4B]/20 text-[#6e7724] border border-[#BCCA4B]/30 px-4 py-1.5 rounded-full uppercase tracking-widest font-extrabold">
            <Award className="h-3.5 w-3.5" /> OUR COMMITMENT
          </span>
          <h2 className="font-serif font-black text-4xl md:text-5xl text-slate-900 tracking-tight">
            Why Education Comes First
          </h2>
          <p className="text-slate-500 text-sm max-w-2xl mx-auto leading-relaxed">
            Before any conversation with an advisor, you deserve to understand Medicare fully — free from sales pressure. That's our promise.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {educationPillars.map((pillar, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group rounded-2xl p-6 border border-slate-200 bg-white cursor-default transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.06), inset 0 1px 0 rgba(255,255,255,0.9)' }}
            >
              <div
                className="h-14 w-14 rounded-2xl flex items-center justify-center mb-5 text-white transition-all duration-300 group-hover:scale-110"
                style={{
                  background: `linear-gradient(135deg, ${pillar.color}, ${pillar.color}cc)`,
                  boxShadow: `0 6px 20px ${pillar.color}44, inset 0 1px 0 rgba(255,255,255,0.2)`,
                  color: pillar.color === '#BCCA4B' ? '#374151' : 'white',
                }}
              >
                {pillar.icon}
              </div>
              <h4 className="font-bold text-slate-900 text-sm mb-2">{pillar.title}</h4>
              <p className="text-xs text-slate-600 leading-relaxed">{pillar.description}</p>
            </motion.div>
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
          <div className="space-y-5">
            <span className="inline-flex items-center gap-2 font-mono text-[10px] bg-white/15 border border-white/20 text-white px-3.5 py-1.5 rounded-full uppercase tracking-widest font-extrabold">
              <Phone className="h-3.5 w-3.5" /> LICENSED SUPPORT
            </span>
            <h2 className="font-serif font-black text-3xl md:text-4xl text-white tracking-tight leading-tight">
              Ready to speak with a<br />
              <span className="text-[#BCCA4B]">licensed Medicare advisor?</span>
            </h2>
            <p className="text-slate-200 text-sm leading-relaxed max-w-md">
              Our vetted network of licensed Medicare specialists provides zero-pressure plan reviews. They disclose all carrier relationships and commissions upfront — always.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => onSelectTopic('Postema Insurance', 'Connect with a Medicare Specialist')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-slate-900 cursor-pointer active:scale-95 transition-all"
                style={{
                  background: 'linear-gradient(to bottom, #d4e04e, #BCCA4B)',
                  boxShadow: '0 6px 20px rgba(188,202,75,0.5), inset 0 1px 0 rgba(255,255,255,0.4)',
                }}
              >
                <Phone className="h-4 w-4" />
                <span>Speak with a Medicare Specialist</span>
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { stat: '67M+', label: 'Medicare Beneficiaries Nationwide' },
              { stat: '$185/mo', label: 'Standard 2025 Part B Premium' },
              { stat: '7 Months', label: 'Initial Enrollment Period Window' },
              { stat: '100%', label: 'Commission Disclosure Required' },
            ].map((s, i) => (
              <div key={i} className="rounded-2xl p-5 text-center"
                style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.15)' }}
              >
                <p className="font-black text-2xl text-[#BCCA4B] font-mono">{s.stat}</p>
                <p className="text-white/75 text-[10px] font-mono uppercase tracking-wider mt-1 leading-tight">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          FAQ ACCORDION
      ══════════════════════════════════════════════ */}
      <section className="mb-12">
        <div className="text-center mb-12 space-y-3">
          <span className="inline-flex items-center gap-2 font-mono text-[10px] bg-[#1080C5]/10 text-[#1080C5] border border-[#1080C5]/20 px-4 py-1.5 rounded-full uppercase tracking-widest font-extrabold">
            <FileText className="h-3.5 w-3.5" /> MEDICARE FAQ
          </span>
          <h2 className="font-serif font-black text-4xl md:text-5xl text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-500 text-sm max-w-2xl mx-auto leading-relaxed">
            Straight answers to the most common Medicare questions — no jargon, no sales language.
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
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 pt-0">
                      <div className="h-px bg-gradient-to-r from-[#1080C5]/20 via-[#1080C5]/10 to-transparent mb-4" />
                      <p className="text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
                      <button
                        onClick={() => onSelectTopic('Postema Insurance', faq.question)}
                        className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#1080C5] uppercase tracking-wider cursor-pointer hover:gap-2.5 transition-all duration-200"
                      >
                        Talk to an Advisor About This <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </section>

    </div>
  );
}
