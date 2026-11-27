/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

import Navbar from './components/Navbar';
import TopicLibrary from './components/TopicLibrary';
import MagazineReader from './components/MagazineReader';
import SelfAssessment from './components/SelfAssessment';
import Footer from './components/Footer';
import LeadModal from './components/LeadModal';
import MedicarePortal from './components/MedicarePortal';
import AnnuitiesPortal from './components/AnnuitiesPortal';
import TrustPortal from './components/TrustPortal';
import { TrustSmokeEffect } from './components/TrustSmokeEffect';
import TaxesPortal from './components/TaxesPortal';
import MagneticDotGrid from './components/MagneticDotGrid';
import { topics } from './data/topics';
import { 
  Landmark, 
  ShieldCheck, 
  TrendingUp, 
  Sparkles, 
  CheckCircle,
  GraduationCap, 
  ArrowRight, 
  ArrowDown,
  BookOpen,
  Send,
  User,
  Mail,
  Phone,
  LayoutGrid,
  ClipboardList,
  Library,
  Newspaper,
  BookMarked,
  Stethoscope,
  ShieldAlert,
  Percent,
  X,
  Mic,
  MessageCircle,
  Volume2,
  Compass,
  Calculator
} from 'lucide-react';
import TRILogo from './components/TRILogo';
import logoImg from './assets/images/trei_logo.png';
import { motion, AnimatePresence } from 'motion/react';
import heroBgImage from './assets/images/TRI hero BG.png';
import medicareHeroBg from './assets/images/medicare_hero_bg.png';
import annuitiesHeroBg from './assets/images/annuities_hero_bg.png';
import trustHeroBg from './assets/images/trust_hero_bg.png';
import taxesHeroBg from './assets/images/taxes_hero_bg.png';
import magazineHeroBg from './assets/images/magazine_hero_bg.png';
import magazineCoverJune from './assets/images/magazine_cover_june-FUXjTFNE2uVfZywogUk6dg.png';
import leaderboardAdLuxury from './assets/images/leaderboard_ad_luxury.png';
import HomePortal from './components/HomePortal';
import PlanningToolsPortal from './components/PlanningToolsPortal';
import AboutPortal from './components/AboutPortal';
import MissionPortal from './components/MissionPortal';
import LegalPortal from './components/LegalPortals';

const MARQUEE_PARTNER_TEXT = "   PROTECT YOUR ASSETS & FAMILY WEALTH   ✦   REQUEST A COMPLIMENTARY RETIREMENT COMPLIANCE REVIEW   ✦   MAXIMIZE LIFETIME ANNUITY INCOME   ✦   COMPARE PLANS & ELIMINATE MEDICARE CONFUSION   ✦   PRESERVE YOUR FAMILY LEGACY WITH SECURE TRUSTS   ✦   CONNECT WITH A COMPLIANCE ADVOCATE TODAY   ✦   ACCESS THE COMPLIMENTARY MONTHLY MAGAZINE   ✦   ".repeat(8);

const featuredArticles = [
  {
    id: 'art-12',
    category: 'RETIREMENT LIFESTYLE',
    readTime: '5 MIN READ',
    title: 'Accessible Summer Travel on a Budget',
    description: 'Dreaming of summer travel in retirement? Discover accessible, budget-friendly trip ideas and planning tips for retirees, even on a fixed income.',
    iconKey: 'compass',
    topic: 'senior-summer-travel',
    subTopic: 'Budget Summer Travel',
    colorTheme: 'blue' as const,
    imageUrl: '/images/senior-summer-travel.png',
  },
  {
    id: 'art-11',
    category: 'MEDICARE',
    readTime: '5 MIN READ',
    title: 'Medicare Advantage vs. Original Medicare',
    description: 'Medicare Advantage or Original Medicare? Compare costs, networks, and coverage in plain English to understand which path may fit your needs in 2026.',
    iconKey: 'clipboard-list',
    topic: 'medicare-advantage-vs-original',
    subTopic: 'Medicare Advantage vs. Original',
    colorTheme: 'blue' as const,
    imageUrl: '/images/medicare-advantage-vs-original.png',
  },
  {
    id: 'art-10',
    category: 'TRUSTS/ESTATE',
    readTime: '5 MIN READ',
    title: 'Why a Living Trust Beats Probate',
    description: 'A revocable living trust is not just for the rich. Learn how it helps avoid probate, protect privacy, and plan for incapacity, and the mistake to avoid.',
    iconKey: 'landmark',
    topic: 'living-trust-probate',
    subTopic: 'Living Trust vs. Probate',
    colorTheme: 'green' as const,
    imageUrl: '/images/living-trust-probate.png',
  },
  {
    id: 'art-9',
    category: 'RETIREE HEALTH',
    readTime: '5 MIN READ',
    title: 'Vaccines Medicare Covers for Free',
    description: 'Medicare covers several important vaccines for seniors at no cost, including RSV, shingles, flu, and more. Learn what is covered.',
    iconKey: 'stethoscope',
    topic: 'medicare-vaccines',
    subTopic: 'Medicare Covered Vaccines',
    colorTheme: 'blue' as const,
    imageUrl: '/images/medicare-vaccines.png',
  },
  {
    id: 'art-8',
    category: 'LONG-TERM CARE',
    readTime: '5 MIN READ',
    title: 'Aging in Place with Home Health Care',
    description: 'Many retirees want to age in place. Learn how home health care works, what it costs in 2026, what Medicare does and does not cover, and how to plan.',
    iconKey: 'shield-check',
    topic: 'aging-in-place',
    subTopic: 'Aging in Place & Home Care',
    colorTheme: 'green' as const,
    imageUrl: '/images/aging-in-place-home-care.png',
  },
  {
    id: 'art-7',
    category: 'MEDICARE',
    readTime: '5 MIN READ',
    title: 'Part B Premium Rises to $202.90',
    description: 'The 2026 Medicare Part B premium is $202.90, up $17.90, with a $283 deductible. Learn what changed and practical ways to manage your Medicare costs.',
    iconKey: 'stethoscope',
    topic: 'medicare-part-b',
    subTopic: '2026 Medicare Premium Updates',
    colorTheme: 'blue' as const,
    imageUrl: '/images/medicare-part-b-2026.png',
  },
  {
    id: 'art-6',
    category: 'TAXES',
    readTime: '4 MIN READ',
    title: 'The New $6,000 Senior Tax Deduction',
    description: 'A new $6,000 senior tax deduction is available for those 65 and older through 2028. Learn who qualifies, the income limits, and how to claim it.',
    iconKey: 'percent',
    topic: 'tax-planning',
    subTopic: 'Senior Tax Relief',
    colorTheme: 'green' as const,
    imageUrl: '/images/senior-tax-deduction.png',
  },
  {
    id: 'art-5',
    category: 'RETIREE HEALTH',
    readTime: '4 MIN READ',
    title: '7 Habits to Help Protect Your Memory',
    description: "June is Alzheimer's and Brain Awareness Month. Explore 7 research-backed habits that support brain health and memory as you age.",
    iconKey: 'book-open',
    topic: 'retirement-lifestyle',
    subTopic: 'Memory & Brain Health',
    colorTheme: 'blue' as const,
    imageUrl: '/images/7-habits-protect-memory.png',
  },
  {
    id: 'art-4',
    category: 'LONG-TERM CARE',
    readTime: '5 MIN READ',
    title: 'What Long-Term Care Really Costs in 2026',
    description: 'See 2026 long-term care costs: nursing home, assisted living, and home care prices, plus why Medicare does not cover most long-term care.',
    iconKey: 'shield-check',
    topic: 'life-insurance',
    subTopic: 'Long-Term Care Planning',
    colorTheme: 'green' as const,
    imageUrl: '/images/long-term-care-costs-2026.png',
  },
  {
    id: 'art-3',
    category: 'ANNUITIES & INCOME',
    readTime: '5 MIN READ',
    title: 'SPIA Payouts Hit a 15-Year High',
    description: 'Immediate annuity (SPIA) payouts are near a 15-year high in 2026. Learn how a SPIA turns savings into guaranteed lifetime income, and the trade-offs.',
    iconKey: 'trending-up',
    topic: 'annuities',
    subTopic: 'Lifetime Income Security',
    colorTheme: 'blue' as const,
    imageUrl: '/images/spia-rates-2026.png',
  },
  {
    id: 'art-2',
    category: 'RETIREMENT LIFESTYLE',
    readTime: '4 MIN READ',
    title: 'The 2026 Social Security COLA',
    description: 'The 2026 COLA is 2.8%, raising the average benefit by about $56. Here is why higher Medicare premiums eat into that raise.',
    iconKey: 'landmark',
    topic: 'cola-2026-update',
    subTopic: '2026 COLA Updates',
    colorTheme: 'blue' as const,
    imageUrl: '/images/cola-2026-update.png',
  },
  {
    id: 'art-1',
    category: 'MEDICARE',
    readTime: '4 MIN READ',
    title: 'The New $2,100 Part D Drug Cap',
    description: 'The 2026 Medicare Part D out-of-pocket drug cap is $2,100. Here is what it means for your prescription costs and retirement budget.',
    iconKey: 'landmark',
    topic: 'social-security',
    subTopic: 'Medicare Drug Coverage',
    colorTheme: 'blue' as const,
    imageUrl: '/images/social-security-cola.png',
  }
];

const getArticleIcon = (iconKey: string) => {
  switch (iconKey) {
    case 'stethoscope': return <Stethoscope className="h-4 w-4" />;
    case 'trending-up': return <TrendingUp className="h-4 w-4" />;
    case 'percent': return <Percent className="h-4 w-4" />;
    case 'library': return <Library className="h-4 w-4" />;
    case 'clipboard-list': return <ClipboardList className="h-4 w-4" />;
    case 'book-open': return <BookOpen className="h-4 w-4" />;
    case 'shield-check': return <ShieldCheck className="h-4 w-4" />;
    case 'landmark': return <Landmark className="h-4 w-4" />;
    case 'compass': return <Compass className="h-4 w-4" />;
    default: return <BookOpen className="h-4 w-4" />;
  }
};

const bgSwipeVariants = {
  enter: (direction: 'left' | 'right') => ({
    x: direction === 'right' ? '100%' : '-100%',
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: 'left' | 'right') => ({
    x: direction === 'right' ? '-100%' : '105%', // slightly offset to prevent overlaps
    opacity: 0,
  }),
};

const PAGE_METADATA: Record<string, { title: string; description: string }> = {
  home: {
    title: "The Retirement Institute | Consumer Retirement Education & Advocacy",
    description: "Independent, unbiased education and resources on Medicare, annuities, estate planning, and tax minimization for mature Americans. Empowering retirees with clarity."
  },
  medicare: {
    title: "Medicare Guide & Education | The Retirement Institute",
    description: "Demystifying Medicare Parts A, B, C, and D for mature Americans. Get objective comparison tools, cost updates, and coverage guides without sales pressure."
  },
  annuities: {
    title: "Annuity Alternatives & Guaranteed Income | The Retirement Institute",
    description: "Learn about fixed index annuities, principal protection, and guaranteed lifetime income options. Cut through high-pressure sales pitches with objective facts."
  },
  trust: {
    title: "Living Trusts & Estate Preservation | The Retirement Institute",
    description: "Avoid lengthy probate court and protect family wealth. Explore revocable living trusts, legacy planning principles, and private asset transfer corridors."
  },
  taxes: {
    title: "Retirement Tax Planning & RMD Mitigation | The Retirement Institute",
    description: "Minimize your lifetime retirement tax burden. Master the Roth conversion window, provisional income limits, and Required Minimum Distributions (RMDs)."
  },
  magazine: {
    title: "TRI Monthly Digital Magazine | The Retirement Institute",
    description: "Browse the digital archive of The Retirement Institute's ad-free print magazine. Access monthly columns and health, travel, and financial guides."
  },
  articles: {
    title: "Educational Resource Library | The Retirement Institute",
    description: "Explore the TRI archive of comprehensive, ad-free retirement columns, guides, checklists, and reports written by senior retirement advocates."
  },
  'planning-tools': {
    title: "Retirement Planning Calculators | The Retirement Institute",
    description: "Calculate your nest egg, estimate Required Minimum Distributions (RMDs), analyze lifetime annuities, and find CMS-compliant Medicare options."
  },
  about: {
    title: "Meet Dennis M. Postema | Founder of The Retirement Institute",
    description: "Dennis M. Postema is an RFC®, bestselling author, and advocate. Learn about his mission to provide independent, ad-free retirement education for seniors."
  },
  mission: {
    title: "Our Mission & Educational Standards | The Retirement Institute",
    description: "Discover TRI's founding charter: to shield mature Americans from commercial noise and clarify complex healthcare, tax, and estate regulations."
  },
  privacy: {
    title: "Privacy Policy | The Retirement Institute",
    description: "Read our privacy policy to understand how we collect, protect, and use personal information."
  },
  terms: {
    title: "Terms & Conditions | The Retirement Institute",
    description: "Read the terms and conditions governing the use of our services."
  },
  disclaimer: {
    title: "Website Disclaimer | The Retirement Institute",
    description: "Read our general disclaimer regarding educational information, results, and professional advice."
  }
};

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();
  
  let pathPart = location.pathname.substring(1);
  const tabList = ['home', 'medicare', 'annuities', 'trust', 'taxes', 'magazine', 'articles', 'planning-tools', 'about', 'mission', 'privacy', 'terms', 'disclaimer'];
  
  let articlesDeepLink = new URLSearchParams(location.search).get('topic') || null;

  // Handle advanced SEO deep-linking for /articles/slug
  if (pathPart.startsWith('articles/')) {
    articlesDeepLink = pathPart.substring('articles/'.length);
    pathPart = 'articles';
  }
  
  const activeTab = tabList.includes(pathPart) ? pathPart : 'home';
  
  const [swipeDirection, setSwipeDirection] = useState<'left' | 'right'>('right');


  // Dynamic SEO Page Metadata Updater
  useEffect(() => {
    const meta = PAGE_METADATA[activeTab] || PAGE_METADATA.home;
    document.title = meta.title;

    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', meta.description);
  }, [activeTab]);

  // Interactive sidebar featured articles index and auto-scroll timer
  const [activeArticleIndex, setActiveArticleIndex] = useState(0);

  // Top bar ticker
  const [tickerIndex, setTickerIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % 3);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const totalCount = featuredArticles.length * 6;
    const interval = setInterval(() => {
      setActiveArticleIndex(prev => {
        if (prev >= totalCount - 5) {
          return 0; // Loop back
        }
        return prev + 1;
      });
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  // Advocacy & Support tab selection
  const [advocacyTab, setAdvocacyTab] = useState<'expert' | 'virtual'>('expert');

  const handleSetActiveTab = (newTab: string, topicId?: string | null) => {
    const tabList = ['home', 'medicare', 'annuities', 'trust', 'taxes', 'magazine', 'articles'];
    const prevIndex = tabList.indexOf(activeTab);
    const newIndex = tabList.indexOf(newTab);
    if (prevIndex !== -1 && newIndex !== -1 && prevIndex !== newIndex) {
      setSwipeDirection(newIndex > prevIndex ? 'right' : 'left');
    }

    let targetUrl = newTab === 'home' ? '/' : `/${newTab}`;
    if (topicId && newTab === 'articles') {
      targetUrl = `/articles/${topicId}`;
    } else if (topicId) {
      targetUrl += `?topic=${topicId}`;
    }
    navigate(targetUrl);

    // Smoothly scroll back to the hero section at the top of the viewport
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const textPathRef = useRef<SVGTextPathElement | null>(null);

  // Fluid 60fps animation loop for the SVG curved marquee path
  useEffect(() => {
    let animationFrameId: number;
    let offset = 0;
    const speed = 0.015; // premium slower marquee velocity

    const animate = () => {
      offset -= speed;
      if (offset <= -50) {
        offset = 0;
      }
      if (textPathRef.current) {
        textPathRef.current.setAttribute('startOffset', `${offset}%`);
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, []);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSocialSidebarOpen, setIsSocialSidebarOpen] = useState(false);
  const [modalBrand, setModalBrand] = useState<string | undefined>(undefined);
  const [modalTopic, setModalTopic] = useState<string | undefined>(undefined);

  // States for the home page contact questionnaire form
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [isContactSuccess, setIsContactSuccess] = useState(false);

  // States for the new hero magazine subscription form
  const [heroEmail, setHeroEmail] = useState('');
  const [isHeroSubscribed, setIsHeroSubscribed] = useState(false);
  const [isHeroSubmitting, setIsHeroSubmitting] = useState(false);

  // Dynamic page-specific configuration mapping for the persistent Hero section
  const getHeroImageSrc = (tab: string) => {
    switch (tab) {
      case 'medicare':
        return medicareHeroBg;
      case 'annuities':
        return annuitiesHeroBg;
      case 'trust':
        return trustHeroBg;
      case 'taxes':
        return taxesHeroBg;
      case 'magazine':
        return magazineHeroBg;
      case 'articles':
        return "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1600&q=80";
      default:
        return heroBgImage; // coastal deck couple
    }
  };

  const getHeroBadge = (tab: string) => {
    switch (tab) {
      case 'medicare':
        return "CMS Compliant Education";
      case 'annuities':
        return "Principal Protection & Guaranteed Income";
      case 'trust':
        return "Legacy & Asset Protection";
      case 'taxes':
        return "Tax-Efficient Distributions";
      case 'magazine':
        return "Free Monthly Digital Edition";
      case 'articles':
        return "Unbiased Consumer Retirement Articles";
      case 'planning-tools':
        return "Interactive Financial Calculators";
      default:
        return "Independent, Unbiased Consumer Retirement Education & Advocacy";
    }
  };

  const getHeroBadgeIcon = (tab: string) => {
    const iconStyle = { width: '13px', height: '13px', color: '#BCCA4B', flexShrink: 0 };
    switch (tab) {
      case 'medicare':
        return <Stethoscope style={iconStyle} />;
      case 'annuities':
        return <TrendingUp style={iconStyle} />;
      case 'trust':
        return <Landmark style={iconStyle} />;
      case 'taxes':
        return <Percent style={iconStyle} />;
      case 'magazine':
        return <Newspaper style={iconStyle} />;
      case 'articles':
        return <Library style={iconStyle} />;
      case 'planning-tools':
        return <Calculator style={iconStyle} />;
      default:
        return <ShieldCheck style={iconStyle} />;
    }
  };


  const getHeroHeading = (tab: string) => {
    switch (tab) {
      case 'medicare':
        return (
          <>
            Demystifying Medicare<br />
            <span className="text-brand-blue italic">for Mature Americans</span>
          </>
        );
      case 'annuities':
        return (
          <>
            Secure Your Lifetime<br />
            <span className="text-brand-blue italic">Pension Alternative</span>
          </>
        );
      case 'trust':
        return (
          <>
            Keep Your Estate<br />
            <span className="text-brand-blue italic">Out of Probate Court</span>
          </>
        );
      case 'taxes':
        return (
          <>
            <span className="whitespace-nowrap">Minimize Your Retirement</span><br />
            <span className="text-brand-blue italic">Tax Burden</span>
          </>
        );
      case 'magazine':
        return (
          <>
            Free Monthly<br />
            <span className="text-brand-blue italic">Digital Edition</span>
          </>
        );
      case 'articles':
        return (
          <>
            TRI Educational<br />
            <span className="text-brand-blue italic">Library</span>
          </>
        );
      case 'planning-tools':
        return (
          <>
            Retirement Planning<br />
            <span className="text-brand-blue italic">Tools & Calculators</span>
          </>
        );
      default:
        return (
          <>
            Retirement Decisions,<br />
            <span className="text-brand-blue italic">Made Simple & Clear.</span>
          </>
        );
    }
  };

  const getHeroSubtitle = (tab: string) => {
    switch (tab) {
      case 'medicare':
        return "We eliminate the noise and confusing marketing pitches surrounding Medicare. Get clear, objective information on Parts A, B, C, and D, and discover how to optimize your coverage while saving money.";
      case 'annuities':
        return "Traditional pensions are nearly gone, leaving you to manage market volatility alone. Discover how fixed index annuities can help protect your principal from market downturns while providing the opportunity for guaranteed lifetime income and long-term financial confidence.";
      case 'trust':
        return "A simple Will is often not enough to help your family avoid lengthy court proceedings, legal expenses, and public exposure of personal assets. Learn how a Revocable Living Trust can help streamline asset transfers, maintain privacy, and support a more efficient estate planning strategy.";
      case 'taxes':
        return "Many retirees are surprised to learn that a portion of their retirement income and Social Security benefits may be subject to taxation. Proactive tax planning strategies can help improve tax efficiency, preserve retirement assets, and support long-term financial goals.";
      case 'magazine':
        return "Our monthly digital publication is designed to be your trusted guide through retirement. We cut through commercial noise and deliver clear, high-value, and actionable insights directly to your inbox.";
      case 'articles':
        return "Browse our complete collection of unbiased, noise-free retirement guides, articles, and research reports.";
      case 'planning-tools':
        return "Empower your retirement with our suite of interactive calculators. Estimate your required minimum distributions, annuity income, and more.";
      default:
        return "We cut through the noise, confusion, and high-pressure sales pitches of retirement marketing. The Retirement Institute delivers clean, honest, and fully compliant educational resources.";
    }
  };

  const renderHeroCTA = (tab: string) => {
    if (tab === 'medicare') {
      return (
        <div className="space-y-5 text-left">
          {/* Why Education Comes First section */}
          <div className="max-w-lg space-y-3">
            <h3 className="text-slate-900 font-serif font-black text-xs uppercase tracking-wider">
              Why Education Comes First:
            </h3>
            <div className="space-y-2.5">
              <div className="flex items-start gap-2.5">
                <div className="shrink-0 mt-0.5 h-4.5 w-4.5 rounded-full bg-[#BCCA4B]/25 border border-[#BCCA4B]/45 flex items-center justify-center">
                  <span className="text-[#6e7724] font-bold text-[9.5px]">✓</span>
                </div>
                <div className="text-left font-sans">
                  <span className="font-bold text-slate-900 text-xs">Zero Bias: </span>
                  <span className="text-slate-655 text-xs leading-normal">We explain the core federal rules so you understand your rights before you speak with any agent.</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="shrink-0 mt-0.5 h-4.5 w-4.5 rounded-full bg-[#BCCA4B]/25 border border-[#BCCA4B]/45 flex items-center justify-center">
                  <span className="text-[#6e7724] font-bold text-[9.5px]">✓</span>
                </div>
                <div className="text-left font-sans">
                  <span className="font-bold text-slate-900 text-xs">Avoid Lifetime Penalties: </span>
                  <span className="text-slate-655 text-xs leading-normal">Learn the exact timelines to enroll and protect yourself from permanent premium surcharges.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Button: Connect with a Medicare Advisor */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              onClick={() => handleSelectTopic('Postema Insurance', 'Connect with a Medicare Advisor')}
              className="px-6 py-3 rounded-xl font-sans text-xs font-black uppercase tracking-wider text-slate-900 transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 active:scale-95 hover:scale-[1.01]"
              style={{
                background: 'linear-gradient(to bottom, #d4e04e, #BCCA4B)',
                boxShadow: '0 6px 20px rgba(188,202,75,0.35), inset 0 1px 0 rgba(255,255,255,0.4), inset 0 -1px 0 rgba(0,0,0,0.1)',
              }}
            >
              <Phone className="h-4 w-4 text-slate-700" />
              <span>Connect with a Medicare Advisor</span>
              <ArrowRight className="h-4 w-4 text-slate-700" />
            </button>
          </div>
        </div>
      );
    }

    if (tab === 'annuities') {
      return (
        <div className="space-y-5 text-left">
          {/* Key Highlights segment (transparent container) */}
          <div className="max-w-lg space-y-3">
            <h3 className="text-slate-900 font-serif font-black text-xs uppercase tracking-wider">
              Annuity Growth & Security Highlights:
            </h3>
            <div className="space-y-2.5">
              {[
                { title: '100% Protection', detail: 'Shield your principal from stock market downturns contractually.' },
                { title: 'Guaranteed Lifetime Income', detail: 'Secure a predictable monthly paycheck you cannot outlive.' },
                { title: 'Market-Linked Growth', detail: 'Participate in index gains with zero downside market exposure.' },
                { title: 'Tax-Deferred Compounding', detail: 'Maximize earnings power by deferring tax drag until withdrawal.' },
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-2.5">
                  <div className="shrink-0 mt-0.5 h-4.5 w-4.5 rounded-full bg-[#BCCA4B]/25 border border-[#BCCA4B]/45 flex items-center justify-center">
                    <span className="text-[#6e7724] font-bold text-[9.5px]">✓</span>
                  </div>
                  <div className="text-left font-sans">
                    <span className="font-bold text-slate-900 text-xs">{item.title}: </span>
                    <span className="text-slate-655 text-xs leading-normal">{item.detail}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Button: Consult an Income Specialist */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              onClick={() => handleSelectTopic('Postema Insurance', 'Consult an Income Specialist')}
              className="px-6 py-3 rounded-xl font-sans text-xs font-black uppercase tracking-wider text-slate-900 transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 active:scale-95 hover:scale-[1.01]"
              style={{
                background: 'linear-gradient(to bottom, #d4e04e, #BCCA4B)',
                boxShadow: '0 6px 20px rgba(188,202,75,0.35), inset 0 1px 0 rgba(255,255,255,0.4), inset 0 -1px 0 rgba(0,0,0,0.1)',
              }}
            >
              <Phone className="h-4 w-4 text-slate-700" />
              <span>Consult an Income Specialist</span>
              <ArrowRight className="h-4 w-4 text-slate-700" />
            </button>
          </div>
        </div>
      );
    }

    if (tab === 'trust') {
      return (
        <div className="space-y-5 text-left">
          {/* Key Highlights segment (transparent container) */}
          <div className="max-w-lg space-y-3">
            <h3 className="text-slate-900 font-serif font-black text-xs uppercase tracking-wider">
              The Living Trust Advantage:
            </h3>
            <div className="space-y-2.5">
              {[
                { title: '100% Private', detail: 'Unlike probate proceedings, assets held in a properly funded Living Trust generally remain outside public probate records.' },
                { title: 'Efficient Asset Transfer', detail: 'Trust assets can often be transferred more efficiently than assets subject to probate.' },
                { title: 'Greater Family Control', detail: 'Maintain control of how and when assets are distributed.' },
                { title: 'Estate Planning Flexibility', detail: 'Adapt your trust as circumstances change.' },
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-2.5">
                  <div className="shrink-0 mt-0.5 h-4.5 w-4.5 rounded-full bg-[#BCCA4B]/25 border border-[#BCCA4B]/45 flex items-center justify-center">
                    <span className="text-[#6e7724] font-bold text-[9.5px]">✓</span>
                  </div>
                  <div className="text-left font-sans">
                    <span className="font-bold text-slate-900 text-xs">{item.title}: </span>
                    <span className="text-slate-655 text-xs leading-normal">{item.detail}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Button: Connect with a Trust Specialist */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              onClick={() => handleSelectTopic('The Legacy Protectors', 'Connect with a Trust Specialist')}
              className="px-6 py-3 rounded-xl font-sans text-xs font-black uppercase tracking-wider text-slate-900 transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 active:scale-95 hover:scale-[1.01]"
              style={{
                background: 'linear-gradient(to bottom, #d4e04e, #BCCA4B)',
                boxShadow: '0 6px 20px rgba(188,202,75,0.35), inset 0 1px 0 rgba(255,255,255,0.4), inset 0 -1px 0 rgba(0,0,0,0.1)',
              }}
            >
              <Phone className="h-4 w-4 text-slate-700" />
              <span>Connect with a Trust Specialist</span>
              <ArrowRight className="h-4 w-4 text-slate-700" />
            </button>
          </div>
        </div>
      );
    }

    if (tab === 'taxes') {
      return (
        <div className="space-y-5 text-left">
          {/* Key Highlights segment */}
          <div className="max-w-lg space-y-3">
            <h3 className="text-slate-900 font-serif font-black text-xs uppercase tracking-wider">
              Tax Planning Opportunities:
            </h3>
            <div className="space-y-2.5">
              {[
                { title: 'Social Security Taxation Minimization', detail: 'Manage provisional income to reduce tax exposure on benefits.' },
                { title: 'Required Minimum Distribution (RMD) Planning', detail: 'Structure drawdowns to avoid penalty cliffs and bracket creep.' },
                { title: 'Roth IRA Conversion Strategies', detail: 'Lock in lower tax rates today for tax-free compounding later.' },
                { title: 'Retiree-Focused Annual Tax Preparation', detail: 'Ensure dedicated filing alignment tailored for senior income streams.' },
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-2.5">
                  <div className="shrink-0 mt-0.5 h-4.5 w-4.5 rounded-full bg-[#BCCA4B]/25 border border-[#BCCA4B]/45 flex items-center justify-center">
                    <span className="text-[#6e7724] font-bold text-[9.5px]">✓</span>
                  </div>
                  <div className="text-left font-sans">
                    <span className="font-bold text-slate-900 text-xs">{item.title}: </span>
                    <span className="text-slate-655 text-xs leading-normal">{item.detail}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Button: Consult a Tax Planner */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              onClick={() => handleSelectTopic('Postema Accounting', 'Consult a Tax Planner')}
              className="px-6 py-3 rounded-xl font-sans text-xs font-black uppercase tracking-wider text-slate-900 transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 active:scale-95 hover:scale-[1.01]"
              style={{
                background: 'linear-gradient(to bottom, #d4e04e, #BCCA4B)',
                boxShadow: '0 6px 20px rgba(188,202,75,0.35), inset 0 1px 0 rgba(255,255,255,0.4), inset 0 -1px 0 rgba(0,0,0,0.1)',
              }}
            >
              <Phone className="h-4 w-4 text-slate-700" />
              <span>Consult a Tax Planner</span>
              <ArrowRight className="h-4 w-4 text-slate-700" />
            </button>
          </div>
        </div>
      );
    }

    if (tab === 'magazine') {
      return (
        <div className="space-y-5 text-left">
          {/* Featured Insights */}
          <div className="max-w-lg space-y-3">
            <h3 className="text-slate-900 font-serif font-black text-xs uppercase tracking-wider">
              Featured Insights:
            </h3>
            <div className="space-y-2.5">
              {[
                'Unbiased analyses of Medicare Advantage & Supplement plans',
                'Straightforward breakdowns of annuity fees and payout rates',
                'Proactive tax sheltering and living trust optimization guides',
                'Everyday senior wellness, travel, and active living articles',
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-2.5">
                  <div className="shrink-0 mt-0.5 h-4.5 w-4.5 rounded-full bg-[#BCCA4B]/25 border border-[#BCCA4B]/45 flex items-center justify-center">
                    <span className="text-[#6e7724] font-bold text-[9.5px]">✓</span>
                  </div>
                  <div className="text-left font-sans">
                    <span className="text-slate-655 text-xs leading-normal">{item}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Subscription Form */}
          {!isHeroSubscribed ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!heroEmail) return;
                setIsHeroSubmitting(true);
                setTimeout(() => {
                  setIsHeroSubmitting(false);
                  setIsHeroSubscribed(true);
                }, 900);
              }}
              className="space-y-4"
            >
              <div className="flex flex-col sm:flex-row gap-2 max-w-md">
                <input
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={heroEmail}
                  onChange={(e) => setHeroEmail(e.target.value)}
                  className="flex-grow px-4 py-2.5 rounded-lg skeuo-input focus:skeuo-input-focus text-xs sm:text-sm font-sans text-slate-900 bg-white"
                />
                <button
                  type="submit"
                  disabled={isHeroSubmitting}
                  className="px-5 py-2.5 rounded-lg skeuo-btn-blue hover:skeuo-btn-blue-active disabled:bg-slate-400 text-white font-sans text-xs font-bold tracking-wider uppercase transition-all cursor-pointer whitespace-nowrap active:scale-95"
                >
                  {isHeroSubmitting ? "Subscribing..." : "Subscribe to the Magazine"}
                </button>
              </div>
            </form>
          ) : (
            <div className="bg-slate-100 border border-slate-200 p-5 rounded-2xl shadow-sm text-left max-w-md animate-fade-in">
              <span className="inline-flex items-center space-x-1.5 text-emerald-800 text-[10px] font-bold font-mono px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-100 mb-2">
                <span>✓ SUBSCRIPTION SECURED</span>
              </span>
              <h3 className="font-serif font-bold text-base text-slate-900 mb-1">
                Your Free Digital Access is Ready!
              </h3>
              <p className="font-sans text-xs text-slate-600 leading-relaxed">
                We have sent the current issue of <strong className="text-slate-900">The Retirement Institute</strong> digital magazine to <span className="font-semibold text-brand-blue">{heroEmail}</span>.
              </p>
            </div>
          )}
        </div>
      );
    }

    if (tab === 'home') {
      return (
        <>
          {!isHeroSubscribed ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!heroEmail) return;
                setIsHeroSubmitting(true);
                setTimeout(() => {
                  setIsHeroSubmitting(false);
                  setIsHeroSubscribed(true);
                }, 900);
              }}
              className="space-y-4"
            >
              <div className="skeuo-card-raised p-5 rounded-2xl space-y-3">
                <div className="space-y-1">
                  <h3 className="font-serif font-bold text-base sm:text-lg text-slate-900 leading-tight">
                    Get &ldquo;The Retirement Institute&rdquo; Digital Magazine Free
                  </h3>
                  <p className="font-sans text-xs text-slate-605 leading-relaxed font-normal">
                    Join 15,000+ seniors reading objective, ad-free advice on Medicare, taxes, and lifestyle instead.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="email"
                    required
                    placeholder="Enter your email address"
                    value={heroEmail}
                    onChange={(e) => setHeroEmail(e.target.value)}
                    className="flex-grow px-4 py-2.5 rounded-lg skeuo-input focus:skeuo-input-focus text-xs sm:text-sm font-sans text-slate-900"
                  />
                  <button
                    type="submit"
                    disabled={isHeroSubmitting}
                    className="px-5 py-2.5 rounded-lg skeuo-btn-blue hover:skeuo-btn-blue-active disabled:bg-slate-400 text-white font-sans text-xs font-bold tracking-wider uppercase transition-all cursor-pointer whitespace-nowrap active:scale-95"
                  >
                    {isHeroSubmitting ? "Sending..." : "Get Free Copy"}
                  </button>
                </div>
              </div>
            </form>
          ) : (
            <div className="bg-slate-100 border border-slate-200 p-5 rounded-2xl shadow-sm text-left animate-fade-in">
              <span className="inline-flex items-center space-x-1.5 text-emerald-800 text-[10px] font-bold font-mono px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-100 mb-2">
                <span>✓ SUBSCRIPTION SECURED</span>
              </span>
              <h3 className="font-serif font-bold text-base text-slate-900 mb-1">
                Your Free Digital Access is Ready!
              </h3>
              <p className="font-sans text-xs text-slate-600 leading-relaxed">
                We have sent the current issue of <strong className="text-slate-900">The Retirement Institute</strong> digital magazine to <span className="font-semibold text-brand-blue">{heroEmail}</span>. Expect unbiased, premium advice directly in your inbox.
              </p>
            </div>
          )}
        </>
      );
    }

    let secondaryActionLabel = "Request Consultation";
    let brandName = "The Legacy Protectors";
    let topicName = "Retirement Planning";

    if (tab === 'medicare') {
      secondaryActionLabel = "Speak to Medicare Specialist";
      brandName = "Postema Insurance";
      topicName = "Compare Medicare Plans";
    } else if (tab === 'annuities') {
      secondaryActionLabel = "Get Custom Rate Quotes";
      brandName = "Postema Insurance";
      topicName = "Request Annuity Lifetime Projection";
    } else if (tab === 'trust') {
      secondaryActionLabel = "Bypass Probate Process";
      brandName = "The Legacy Protectors";
      topicName = "Revocable Trusts Audit";
    } else if (tab === 'taxes') {
      secondaryActionLabel = "Mitigate RMD Tax Burden";
      brandName = "Postema Accounting";
      topicName = "Tax-Efficient Joint Audit";
    } else if (tab === 'articles') {
      secondaryActionLabel = "Ask a Plan Specialist";
      brandName = "The Legacy Protectors";
      topicName = "Static Curricula Review";
    }

    return (
      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        <button 
          onClick={() => handleOpenGeneralConsultation()}
          className="px-5 py-3 rounded-xl skeuo-btn-blue hover:skeuo-btn-blue-active text-white font-sans text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2 active:scale-95 shadow-md hover:scale-[1.01]"
        >
          <span>{secondaryActionLabel}</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    );
  };

  // States for dynamic June article email subscription promo
  const [promoEmail, setPromoEmail] = useState('');
  const [isPromoSubscribed, setIsPromoSubscribed] = useState(false);
  const [showPromoBadge, setShowPromoBadge] = useState(true);

  // States for interactive Medicare voice & chat simulator
  const [voiceActive, setVoiceActive] = useState(false);
  const [chatActive, setChatActive] = useState(false);
  const [voiceStep, setVoiceStep] = useState(0); 
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'user' | 'assistant', text: string }>>([
    { sender: 'assistant', text: "Hi! I am the TRI Virtual Companion. I can compare Medicare plans from top carriers in your zip code. What can I answer for you today?" }
  ]);

  // Scroll visibility handler for advocacy ribbon
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSelectTopic = (brandName: string, topicTitle: string) => {
    setModalBrand(brandName);
    setModalTopic(topicTitle);
    setIsModalOpen(true);
  };

  const handleOpenGeneralConsultation = () => {
    setModalBrand(undefined);
    setModalTopic(undefined);
    setIsModalOpen(true);
  };

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactEmail) return;

    // Simulate sending email lead
    setTimeout(() => {
      setIsContactSuccess(true);
      setContactName('');
      setContactEmail('');
      setContactPhone('');
      setContactMessage('');
    }, 1005);
  };

  const getTargetBrandAndReason = (topicId: string) => {
    switch (topicId) {
      case 'medicare':
        return { brandName: 'Postema Insurance', action: 'Schedule Medicare Audit' };
      case 'annuities':
        return { brandName: 'Postema Insurance', action: 'Compare Guaranteed Income Rates' };
      case 'life-insurance':
        return { brandName: 'Postema Insurance', action: 'Map Family Estate Protection' };
      case 'aging-in-place':
        return { brandName: 'Postema Insurance', action: 'Map Care Funding Options' };
      case 'mens-health-checklist':
        return { brandName: 'The Retirement Institute', action: 'Join the Free Newsletter' };
      case 'medicare-part-b':
        return { brandName: 'Postema Marketing Group', action: 'Schedule a Free Plan Review' };
      case 'medicare-vaccines':
        return { brandName: 'Postema Marketing Group', action: 'Schedule a Free Plan Review' };
      case 'annuity-comparison':
        return { brandName: 'Postema Insurance', action: 'Compare Annuity Options' };
      case 'tax-planning':
        return { brandName: 'Postema Accounting', action: 'Consult a Senior Tax Expert' };
      case 'living-trust-probate':
        return { brandName: 'The Legacy Protectors', action: 'Schedule a Legacy Audit' };
      case 'medicare-advantage-vs-original':
        return { brandName: 'Postema Marketing Group', action: 'Schedule a Free Plan Review' };
      case 'senior-summer-travel':
        return { brandName: 'The Retirement Institute', action: 'Join the Free Newsletter' };
      default:
        return { brandName: 'The Legacy Protectors', action: 'Get General Advisory Guidance' };
    }
  };

  const renderSpecializedTopics = (topicIds: string[]) => {
    const filtered = topics.filter(t => topicIds.includes(t.id));
    return (
      <div className="space-y-12 animate-in fade-in duration-300">
        {filtered.map(topic => {
          const brandDetails = getTargetBrandAndReason(topic.id);
          return (
            <div key={topic.id} className="bg-white rounded-3xl border border-gray-150 shadow-md p-6 md:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-gray-100">
                <div className="space-y-1">
                  <span className="font-mono text-[9px] font-bold text-brand-blue bg-brand-blue/10 border border-brand-blue/20 px-2.5 py-1 rounded-md uppercase tracking-wider block w-fit">
                    {topic.category}
                  </span>
                  <h2 className="font-sans font-black text-2xl text-gray-900 tracking-tight mt-1">
                    {topic.title}
                  </h2>
                </div>
                <button
                  onClick={() => handleSelectTopic(brandDetails.brandName, topic.title)}
                  className="px-5 py-2.5 bg-brand-blue hover:bg-brand-blue/90 text-white font-sans text-xs font-bold tracking-wide rounded-xl shadow-xs cursor-pointer transition-colors shrink-0"
                >
                  {brandDetails.action}
                </button>
              </div>

              <p className="font-sans text-sm text-gray-600 leading-relaxed max-w-4xl bg-slate-50 p-5 rounded-2xl border border-slate-100 italic">
                {topic.longDescription}
              </p>

              {/* Takeaways and Promo Frame */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3 bg-white p-5 rounded-2xl border border-gray-100 shadow-3xs">
                  <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-widest font-mono flex items-center">
                    <span className="h-2 w-2 rounded-full bg-brand-green mr-2" />
                    Essential Takeaways
                  </h4>
                  <ul className="space-y-2.5 font-sans">
                    {topic.keyTakeaways.map((takeaway, i) => (
                      <li key={i} className="text-sm text-gray-600 flex items-start space-x-2">
                        <span className="text-emerald-600 font-bold text-base shrink-0 mt-[-2px]">✓</span>
                        <span>{takeaway}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-5 rounded-2xl border border-emerald-100 bg-emerald-50/20 flex flex-col justify-between space-y-4">
                  <div className="space-y-1.5">
                    <span className="font-mono text-[9px] font-bold text-emerald-700 uppercase tracking-wider block">
                      Need Personal Project Plans?
                    </span>
                    <h4 className="font-sans font-extrabold text-sm text-gray-950 tracking-tight leading-tight">
                      Request an Unbiased Policy Comparison
                    </h4>
                    <p className="font-sans text-xs text-gray-500 leading-normal">
                      Let our license-accredited coordinators audit Medicare Gap programs or project your Fixed Index Annuity rates. Independent options, zero bias.
                    </p>
                  </div>
                  <button
                    onClick={() => handleSelectTopic(brandDetails.brandName, `${topic.title} Planning Review`)}
                    className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-sans text-xs font-bold rounded-lg transition-colors cursor-pointer text-center"
                  >
                    Schedule Unbiased Review
                  </button>
                </div>
              </div>

              {/* Articles Segment */}
              <div className="space-y-4 pt-4 border-t border-gray-100">
                <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-widest font-mono flex items-center">
                  <span className="h-2 w-2 rounded-full bg-brand-blue mr-2" />
                  Featured In-Depth Guidelines
                </h4>
                <div className="grid grid-cols-1 gap-6">
                  {topic.articles.map((art, idx) => (
                    <div key={idx} className="bg-slate-50/50 p-6 rounded-2xl border border-gray-250/25 space-y-3 shadow-3xs">
                      <h5 className="font-sans font-extrabold text-base text-slate-900 tracking-tight leading-snug">
                        {art.title}
                      </h5>
                      <p className="font-sans text-xs text-slate-550 leading-relaxed italic border-l-2 border-brand-blue/30 pl-3">
                        "{art.excerpt}"
                      </p>
                      <p className="font-sans text-xs text-slate-600 leading-relaxed whitespace-pre-line border-t border-gray-150 pt-3">
                        {art.content}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const currentMeta = PAGE_METADATA[activeTab] || PAGE_METADATA.home;
  const currentCanonical = `https://theretirementinstitute.org${activeTab === 'home' ? '' : `/${activeTab}`}`;

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "The Retirement Institute",
    "url": "https://theretirementinstitute.org",
    "logo": "https://theretirementinstitute.org/favicon.png",
    "description": "Independent, unbiased education and resources on Medicare, annuities, estate planning, and tax minimization for mature Americans.",
    "founder": {
      "@type": "Person",
      "name": "Dennis M. Postema",
      "url": "https://dennispostema.com"
    }
  };

  const personSchema = activeTab === 'about' ? {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Dennis M. Postema",
    "url": "https://dennispostema.com",
    "jobTitle": "Registered Financial Consultant",
    "worksFor": {
      "@type": "Organization",
      "name": "The Retirement Institute"
    },
    "sameAs": [
      "https://www.linkedin.com/in/dennispostema"
    ]
  } : null;

  return (
    <div id="app-root-container" className="min-h-screen bg-white text-gray-800 flex flex-col justify-between selection:bg-brand-blue/15 selection:text-brand-blue relative z-0">
      <Helmet>
        <title>{currentMeta.title}</title>
        <meta name="description" content={currentMeta.description} />
        <link rel="canonical" href={currentCanonical} />
        <meta property="og:title" content={currentMeta.title} />
        <meta property="og:description" content={currentMeta.description} />
        <meta property="og:url" content={currentCanonical} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://theretirementinstitute.org/images/trei_logo.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={currentMeta.title} />
        <meta name="twitter:description" content={currentMeta.description} />
        <meta name="twitter:image" content="https://theretirementinstitute.org/images/trei_logo.png" />
        <script type="application/ld+json">
          {JSON.stringify(organizationSchema)}
        </script>
        {personSchema && (
          <script type="application/ld+json">
            {JSON.stringify(personSchema)}
          </script>
        )}
      </Helmet>
      {/* TOP BANNER (Replaces Luxury Ad) */}
      <div className="w-full bg-[#048BD4] relative z-40 overflow-hidden border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-row items-center justify-between py-2">
             {/* Left Side: Text Switcher */}
             <div className="flex-1 flex items-center justify-start text-white/90 text-[11px] sm:text-xs md:text-sm font-medium tracking-wide">
                <span className="whitespace-nowrap hidden sm:inline">Retired Americans deserve&nbsp;</span>
                <span className="whitespace-nowrap sm:hidden">You deserve&nbsp;</span>
                <div className="relative h-6 overflow-hidden min-w-[120px] sm:min-w-[140px] flex items-center">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={tickerIndex}
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -20, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="absolute left-0 text-white font-bold italic whitespace-nowrap"
                    >
                      '{["honest answers", "unbiased education", "what matters"][tickerIndex]}'
                    </motion.span>
                  </AnimatePresence>
                </div>
             </div>

             {/* Center: Logo */}
             <div className="flex-1 flex items-center justify-center gap-2 sm:gap-3 cursor-pointer">
                <img src={logoImg} alt="TRI Logo" className="h-8 sm:h-10 md:h-12 w-auto object-contain shrink-0 drop-shadow-md" />
                <div className="hidden sm:flex flex-col justify-center leading-none text-left">
                  <span className="font-serif font-black text-xs sm:text-sm md:text-base tracking-tight whitespace-nowrap text-white drop-shadow-sm">
                    The Retirement
                  </span>
                  <span className="font-serif font-black text-xs sm:text-sm md:text-base uppercase block tracking-[0.15em] text-white/90 drop-shadow-sm -mt-[2px]">
                    Institute
                  </span>
                </div>
             </div>

             {/* Right Side: Subscribe, More */}
             <div className="flex-1 flex items-center justify-end gap-5 sm:gap-8">
                <button 
                  onClick={handleOpenGeneralConsultation}
                  className="text-white hover:text-white text-[11px] sm:text-xs md:text-sm font-bold uppercase tracking-widest transition-all duration-300 relative group py-1"
                >
                  Subscribe
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-white transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"></span>
                </button>
                <button 
                  onClick={() => setIsSocialSidebarOpen(true)}
                  className="text-white hover:text-white text-[11px] sm:text-xs md:text-sm font-bold uppercase tracking-widest transition-all duration-300 hidden sm:block relative group py-1"
                >
                  More
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-white transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"></span>
                </button>
             </div>
          </div>
        </div>
      </div>

      {/* Interactive Magnetic Dot Grid Background */}
      <MagneticDotGrid />

      {/* Persistent WebGL Smoke Background */}
      <TrustSmokeEffect />

      {/* Dynamic Header - STICKY WITH ZERO HEIGHT SO IT OVERLAPS HERO */}
      <div className="sticky top-0 h-0 w-full z-50">
        <Navbar 
          activeTab={activeTab} 
          setActiveTab={handleSetActiveTab} 
          onOpenConsultation={handleOpenGeneralConsultation} 
        />
      </div>

      {/* Main Container */}
      <main id="app-main-content" className="flex-grow relative z-10">


        {/* CONDITIONAL PAGES RENDER SEGMENT */}
        {activeTab === 'home' ? (
          <HomePortal onSelectTopic={handleSelectTopic} onNavigateToTopic={handleSetActiveTab} />
        ) : (
          <>
            {/* WRAPPER CONTAINING OTHER PORTALS */}
            {/*
              overflow: clip — clips children to bounds WITHOUT creating a scroll
              container, so the sticky WebGL canvas in TrustSmokeEffect works correctly.
            */}
            <div className="relative z-0 w-full bg-transparent" style={{ overflow: 'clip' }}>

              {/* CONTAINER FOR CORE DYNAMIC SECTIONS — z-[1] keeps it above smoke */}
              <div className="relative z-[1] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <AnimatePresence mode="wait">
                  
                  {/* PLANNING TOOLS VIEW */}
                  {activeTab === 'planning-tools' && (
                    <motion.div
                      key="tab-planning-tools"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                    >
                      <PlanningToolsPortal initialTool={articlesDeepLink} onCaptureLead={handleSelectTopic} />
                    </motion.div>
                  )}

                  {/* MEDICARE PORTAL VIEW */}
                  {activeTab === 'medicare' && (
                    <motion.div
                      key="tab-medicare"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                    >
                      <MedicarePortal onSelectTopic={handleSelectTopic} />
                    </motion.div>
                  )}

                  {/* ANNUITIES PORTAL VIEW */}
                  {activeTab === 'annuities' && (
                    <motion.div
                      key="tab-annuities"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                    >
                      <AnnuitiesPortal onSelectTopic={handleSelectTopic} />
                    </motion.div>
                  )}

                  {/* TRUST & LEGACY PORTAL VIEW */}
                  {activeTab === 'trust' && (
                    <motion.div
                      key="tab-trust"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                    >
                      <TrustPortal onSelectTopic={handleSelectTopic} />
                    </motion.div>
                  )}

                  {/* TAXES VIEW */}
                  {activeTab === 'taxes' && (
                    <motion.div
                      key="tab-taxes"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                    >
                      <TaxesPortal onSelectTopic={handleSelectTopic} />
                    </motion.div>
                  )}

                  {/* MAGAZINE INTERACTIVE READER */}
                  {activeTab === 'magazine' && (
                    <motion.div
                      key="tab-magazine-sub"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                    >
                      <MagazineReader onCaptureLead={handleSelectTopic} />
                    </motion.div>
                  )}

                  {/* ARTICLES EXPANDED LIBRARY */}
                  {activeTab === 'articles' && (
                    <motion.div
                      key="tab-articles-sub"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      className="pt-24 md:pt-32"
                    >
                      <TopicLibrary
                        onSelectTopic={handleSelectTopic}
                        initialExpandedTopicId={articlesDeepLink}
                        key={articlesDeepLink ?? 'articles-library'}
                      />
                    </motion.div>
                  )}

                  {/* ABOUT PORTAL (THE FOUNDER) */}
                  {activeTab === 'about' && (
                    <motion.div
                      key="tab-about"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                    >
                      <AboutPortal onSelectTopic={handleSelectTopic} />
                    </motion.div>
                  )}

                  {/* MISSION PORTAL */}
                  {activeTab === 'mission' && (
                    <motion.div
                      key="tab-mission"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                    >
                      <MissionPortal onSelectTopic={handleSelectTopic} />
                    </motion.div>
                  )}

                  {/* LEGAL PORTALS (PRIVACY, TERMS, DISCLAIMER) */}
                  {(activeTab === 'privacy' || activeTab === 'terms' || activeTab === 'disclaimer') && (
                    <motion.div
                      key={`tab-${activeTab}`}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                    >
                      <LegalPortal 
                        type={activeTab as 'privacy' | 'terms' | 'disclaimer'} 
                        onBackToHome={() => handleSetActiveTab('home')} 
                      />
                    </motion.div>
                  )}

                </AnimatePresence>
              </div>
            </div>
          </>
        )}
      </main>

      {/* Dynamic Legal / Footer Block */}
      <Footer 
        onNavigate={handleSetActiveTab} 
        onOpenConsultation={handleOpenGeneralConsultation} 
      />

      {/* THE CAPTURE DIALOG / MODAL FRAME */}
      <LeadModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        brandName={modalBrand}
        topicOfInterest={modalTopic}
      />

      {/* SOCIAL LINKS SIDEBAR */}
      <AnimatePresence>
        {isSocialSidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSocialSidebarOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100]"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-[320px] bg-gradient-to-b from-[#048BD4] to-[#025a8a] z-[110] shadow-[-20px_0_50px_rgba(0,0,0,0.5)] rounded-l-[2.5rem] flex flex-col overflow-hidden"
              style={{ filter: 'url(#premium-3d-border)' }}
            >
              <div className="p-6 pt-10 border-b border-white/10 flex items-center justify-between shadow-sm relative z-10">
                <h2 className="font-serif font-black text-2xl text-white drop-shadow-md">Follow Us</h2>
                <button onClick={() => setIsSocialSidebarOpen(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors text-white/80 hover:text-white backdrop-blur-sm">
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="p-6 flex flex-col gap-4 overflow-y-auto relative z-10">
                {[
                  { name: 'Facebook', url: 'https://www.facebook.com/TheRetirementInstitute/', icon: <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" className="w-5 h-5"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V7.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg> },
                  { name: 'X (Twitter)', url: '#', icon: <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" className="w-5 h-5"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg> },
                  { name: 'LinkedIn', url: 'https://www.linkedin.com/company/the-retirement-institure/', icon: <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" className="w-5 h-5"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg> },
                  { name: 'YouTube', url: 'https://www.youtube.com/@theretirementinstitute8485', icon: <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" className="w-5 h-5"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.5 12 3.5 12 3.5s-7.505 0-9.377.55a3.016 3.016 0 0 0-2.122 2.136C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.55 9.376.55 9.376.55s7.505 0 9.377-.55a3.016 3.016 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg> },
                  { name: 'TikTok', url: '#', icon: <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" className="w-5 h-5"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg> },
                  { name: 'Bluesky', url: '#', icon: <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" className="w-5 h-5"><path d="M12 10.8c-1.087-2.114-4.046-6.053-6.798-7.905C2.566 1.075 1.05 2.103.498 4.267c-.201 1.056-.47 3.553-.615 4.908-.346 3.238 2.333 4.226 5.22 3.655-2.868.513-4.833 2.213-4.887 4.24-.031 1.139.73 2.457 2.052 3.109 2.646 1.306 7.213-.67 9.732-5.013 2.519 4.343 7.086 6.319 9.732 5.013 1.322-.652 2.083-1.97 2.052-3.109-.054-2.027-2.019-3.727-4.887-4.24 2.887.571 5.566-.417 5.22-3.655-.145-1.355-.414-3.852-.615-4.908-.552-2.164-2.068-3.192-4.704-2.628-2.752 1.852-5.711 5.791-6.798 7.905z"/></svg> },
                  { name: 'Threads', url: '#', icon: <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" className="w-5 h-5"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12c3.555 0 6.745-1.549 8.948-4.02l-1.99-1.895A9.222 9.222 0 0 1 12 21.28c-5.118 0-9.28-4.162-9.28-9.28 0-5.118 4.162-9.28 9.28-9.28 5.118 0 9.28 4.162 9.28 9.28v1.365c0 1.258-.874 2.28-1.956 2.28s-1.955-1.022-1.955-2.28v-1.127a4.938 4.938 0 0 0-1.789-3.774 4.938 4.938 0 0 0-6.149 0 4.938 4.938 0 0 0 0 7.548 4.938 4.938 0 0 0 6.149 0v1.336c0 2.766 2.058 5.011 4.593 5.011s4.593-2.245 4.593-5.011V12C24 5.373 18.627 0 12 0zm0 14.606a2.606 2.606 0 1 1 0-5.212 2.606 2.606 0 0 1 0 5.212z"/></svg> },
                ].map((social) => (
                  <a key={social.name} href={social.url} target={social.url !== '#' ? '_blank' : undefined} rel={social.url !== '#' ? 'noopener noreferrer' : undefined} className="flex items-center gap-4 p-4 rounded-2xl bg-white/10 border border-white/20 hover:bg-white hover:border-white shadow-[inset_1px_1px_4px_rgba(255,255,255,0.3),0_4px_15px_rgba(0,0,0,0.2)] hover:shadow-[0_8px_25px_rgba(0,0,0,0.4)] transition-all duration-300 group hover:-translate-y-1 backdrop-blur-md">
                    <div className="w-12 h-12 rounded-full bg-white text-[#048BD4] border border-[#1080C5]/20 flex items-center justify-center group-hover:scale-110 group-hover:shadow-[0_0_15px_rgba(4,139,212,0.5)] transition-all duration-300 relative overflow-hidden shrink-0">
                      {social.icon}
                    </div>
                    <span className="font-bold text-white tracking-wide group-hover:text-[#048BD4] transition-colors">{social.name}</span>
                  </a>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
