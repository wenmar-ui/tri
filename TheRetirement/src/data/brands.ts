import { Brand } from '../types';

export const brands: Brand[] = [
  {
    id: 'postema-insurance',
    name: 'Postema Insurance',
    tagline: 'Securing Your Health, Wealth, and Income',
    description: 'A consumer-first insurance advisory specializing in Medicare Supplement plans, Fixed Index Annuities, Life Insurance, Final Expense options, and Cancer protection. We compare the market to find a tailored plan for your retirement goals.',
    services: [
      'Medicare Supplement (Medigap) Comparisons',
      'Guaranteed Lifetime Income (Annuities)',
      'Lump-Sum Cancer & Critical Illness Policies',
      'Simplified Issue Final Expense Plans',
      'Permanent Cash-Value Life Insurance'
    ],
    ctaText: 'Schedule Policy Audit',
    colorScheme: {
      bg: 'bg-emerald-50/50 hover:bg-emerald-50',
      text: 'text-emerald-950',
      border: 'border-emerald-100',
      accent: 'emerald'
    }
  },
  {
    id: 'legacy-protectors',
    name: 'The Legacy Protectors',
    tagline: 'Preserving Wholesome Wealth Across Generations',
    description: 'Providing comprehensive trust and estate planning resources designed to help retirees completely bypass the slow, expensive probate process. We provide the structural tools to keep your assets in the family, where they belong.',
    services: [
      'Revocable Living Trusts Setup Support',
      'Irrevocable Asset Protection Trusts',
      'Final Expense Dignity Protection',
      'Power of Attorney (POA) Nominations',
      'Generational Wealth Transfer Plans'
    ],
    ctaText: 'Build Legacy Plan',
    colorScheme: {
      bg: 'bg-slate-50 hover:bg-slate-100',
      text: 'text-slate-900',
      border: 'border-slate-200',
      accent: 'slate'
    }
  },
  {
    id: 'postema-accounting',
    name: 'Postema Accounting',
    tagline: 'Retirement-Centric Tax and Bookkeeping Services',
    description: 'Specializing in tax reduction strategies for retirees. From structuring multi-year partial Roth Conversions to optimizing Required Minimum Distributions (RMDs) and filing personal/business returns, we ensure you don’t overpay.',
    services: [
      'Roth Conversion Window Calculations',
      'Medicare IRMAA Premium Surcharge Audits',
      'Social Security Benefit Taxation Optimization',
      'Annual CPA Tax Filing & Planning',
      'Required Minimum Distribution (RMD) Estimations'
    ],
    ctaText: 'Consult a Retirement CPA',
    colorScheme: {
      bg: 'bg-indigo-50/50 hover:bg-indigo-50',
      text: 'text-indigo-950',
      border: 'border-indigo-100',
      accent: 'indigo'
    }
  },
  {
    id: 'postema-marketing-group',
    name: 'Postema Marketing Group (PMG)',
    tagline: 'Empowering Independent Advisors Nationwide',
    description: 'The premier support system founded by Dennis Postema to help independent financial advisors, tax experts, and insurance professionals scale their practices through consumer-first education, robust marketing lead pipelines, and backend ops.',
    services: [
      'Advisor Practice Scaling Systems',
      'Educational Material Syndication',
      'Multi-Line Insurance Carrier Contracts',
      'Targeted Retirement Lead Generation',
      'Peer-to-Peer Success Mentorship'
    ],
    ctaText: 'Partner with PMG',
    colorScheme: {
      bg: 'bg-amber-50/50 hover:bg-amber-50',
      text: 'text-amber-950',
      border: 'border-amber-100',
      accent: 'amber'
    }
  }
];

export const teamMembers = [
  {
    name: 'Dennis Postema',
    role: 'Founder & Senior Specialist',
    bio: 'Dennis is a bestselling author, financial educator, and founder of The Retirement Institute and Postema Brand Family. Dedicated to consumer-first retirement strategies.',
    specialty: 'Medicare Supplements, Annuities, Practice Mentorship',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400&h=500'
  },
  {
    name: 'Susan Delgado, CPA',
    role: 'Senior Retirement Accountant',
    bio: 'Susan specializes in planning tax brackets for retirees, with twenty years of experience structuring multi-year Roth Conversions and RMD strategies.',
    specialty: 'Tax Planning, Roth Conversions, IRMAA Minimization',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400&h=500'
  }
];
