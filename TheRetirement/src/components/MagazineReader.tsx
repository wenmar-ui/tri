import { Helmet } from 'react-helmet-async';
/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import { useState, useEffect, useRef } from 'react';
import { magazineIssues } from '../data/magazine';
import {
  BookOpen,
  Calendar,
  ArrowRight,
  ShieldCheck,
  Compass,
  Award,
  Layers,
  ChevronRight,
  Bookmark,
  Stethoscope,
  Landmark
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import mainFeaturedImg from '../assets/images/magazine_main_featured.png';
import seniorSurvivalGuideCover from '../assets/images/senior_survival_guide_cover.jpg';
import motivationBookCover from '../assets/images/motivation_book_cover.jpg';
import newspaperCtaImg from '../assets/images/magazine_newspaper_cta.png';
import dennisHeadshot from '../assets/images/dennis_postema_headshot.png';
import costOfGoodbyeCover from '../assets/images/cost_of_goodbye_cover.jpg';
import medicareNowCover from '../assets/images/medicare_now_cover.jpg';
import financingYourLifeCover from '../assets/images/financing_your_life_cover.jpg';
import alzheimersLegacyGuideCover from '../assets/images/alzheimers_legacy_guide_cover.jpg';
import avoidingLegacyNightmareCover from '../assets/images/avoiding_legacy_nightmare_cover.jpg';
import physiciansMoneyForLifeCover from '../assets/images/physicians_money_for_life_cover.jpg';


interface MagazineReaderProps {
  onCaptureLead: (brandName: string, topicTitle: string) => void;
}

export default function MagazineReader({ onCaptureLead }: MagazineReaderProps) {
  const [activeIssueId, setActiveIssueId] = useState<string>('issue-6');
  const [scrollY, setScrollY] = useState<number>(0);
  const [isSubscribed, setIsSubscribed] = useState<boolean>(false);
  const [submittingSub, setSubmittingSub] = useState<boolean>(false);
  const [subEmail, setSubEmail] = useState<string>('');
  const [showFullSummary, setShowFullSummary] = useState<boolean>(false);
  const [selectedBook, setSelectedBook] = useState<null | {
    id: string;
    title: string;
    author: string;
    category: string;
    tag: string;
    cover: string;
    description: string;
    published?: string;
    pages?: number | null;
  }>(null);

  const activeIssue = magazineIssues.find((issue) => issue.id === activeIssueId) || magazineIssues[0];

  useEffect(() => {
    setShowFullSummary(false);
    if (activeIssue) {
      document.title = `${activeIssue.title} | The Retirement Institute`;
      
      let metaDescription = document.querySelector('meta[name="description"]');
      if (!metaDescription) {
        metaDescription = document.createElement('meta');
        metaDescription.setAttribute('name', 'description');
        document.head.appendChild(metaDescription);
      }
      metaDescription.setAttribute('content', activeIssue.editorNote || "Read the latest digital issue of The Retirement Institute's ad-free educational magazine.");
    }
  }, [activeIssueId, activeIssue]);

  // Track window scroll for subtle parallax/sheen transitions
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const secRefs = [
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null)
  ];

  const scrollToSection = (index: number) => {
    const target = secRefs[index].current;
    if (target) {
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = target.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Subtle 3D perspective rotation (kept clean and steady)
  const getTiltTransform = () => {
    const factor = Math.min(2000, scrollY);
    const rotateX = 3 + (factor / 700); 
    const rotateY = -10 + (factor / 800); 
    return `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(0.97)`;
  };

  const getSheenStyle = () => {
    const percent = Math.min(100, (scrollY / 1800) * 100);
    return {
      background: `linear-gradient(135deg, rgba(255,255,255,0) 25%, rgba(255,255,255,0.12) ${percent - 10}%, rgba(255,255,255,0.3) ${percent}%, rgba(255,255,255,0.12) ${percent + 10}%, rgba(255,255,255,0) 75%)`,
    };
  };

  // Content mapping matching active issue
  const getSectionData = () => {
    if (activeIssueId === 'issue-6') {
      return {
        s1: {
          tag: 'SUMMER EDITORIAL INSIGHT',
          title: 'Safeguarding Your Lifetime Wealth',
          author: 'Dennis Postema',
          quote: 'Our mission remains: clear, consumer-first guidance to make your retirement years your best years, shielding your assets from market volatility.',
          body: 'Dear Reader, as we step into the warmth of summer, our focus turns toward safeguarding what you have built. In this issue, we dive deep into the Medicare maze—mapping out exact steps to secure supplemental plans without overpaying. We also examine the modern landscape of annuities as a tool for financial peace of mind.'
        },
        s2: {
          tag: 'FEATURED BOOK SEGMENT',
          title: 'The Senior Survival Guide to Dental, Vision, and Hearing Insurance',
          author: 'Dennis M. Postema',
          image: seniorSurvivalGuideCover,
          highlight: 'Medicare leaves costly gaps in dental, vision, and hearing care—the foundations of independence—that can quickly compromise your quality of life.',
          bodyL: 'Turning 65 is supposed to bring peace of mind—but for many seniors, it brings confusion. Most people assume Medicare has them fully covered. The truth is far more unsettling. When it comes to dental, vision, and hearing care—the very foundations of independence, confidence, and connection—Medicare leaves costly gaps that can quietly drain savings and compromise quality of life.\n\nIn The Senior Survival Guide to Dental, Vision, and Hearing Insurance, Dennis M. Postema exposes what too many seniors discover too late. Drawing on real client experiences, clear financial analysis, and decades of professional insight, this book reveals how the system really works, why so many plans fall short, and and how to make smarter, more confident decisions before a crisis.',
          bodyR: 'Through powerful stories and plain-English explanations, readers learn how dental, vision, and hearing health are deeply connected to overall wellness, cognitive function, emotional well-being, and long-term independence. You’ll see how a single overlooked detail can cost thousands—and how the right planning can protect both your health and your legacy.\n\nThis is not a sales pitch or a technical insurance manual. It’s an empowering guide designed to replace fear and guesswork with clarity and confidence. Whether you’re approaching Medicare, already enrolled, or helping a loved one navigate their options, this book equips you with the knowledge to ask the right questions, avoid common traps, and choose coverage that truly fits you.'
        },
        s3: {
          tag: 'RETIREMENT INCOME STRATEGY',
          title: 'Demystifying Annuities: Building a Personal Income Pension',
          author: 'Dennis Postema',
          paras: [
            'As defined-benefit corporate pensions vanish, modern retirees face the daunting task of self-managing longevity risk. A Fixed Index Annuity (FIA) offers a reliable alternative, combining downside protection with tax-deferred growth.',
            'An FIA guarantees that your principal is contractually safe from market corrections, locking in gains. In exchange for this downside floor, growth is indexed to performance up to specific caps.',
            'To establish income security, map your core fixed living costs (healthcare, utilities, taxes) against Social Security. Address any remaining deficit using a lifetime income rider to guarantee payouts you cannot outlive.'
          ]
        },
        s4: {
          tag: 'MOTIVATIONAL BOOK SEGMENT',
          title: 'Developing Perseverance',
          author: 'Dennis M. Postema',
          image: motivationBookCover,
          desc: 'Dennis M. Postema, RFC is a successful entrepreneur, international best-selling author, certified life coach, speaker, registered financial consultant, certified personal trainer and certified health coach. He is the founder of multiple companies you can view at DennisPostema.com.\n\nFor over 2 decades, Dennis has taught and coached clients, agents and associates how to find motivation and ascend psychological barriers to achieve success. His dedication to improving lives has led him to work with renowned motivational and self-help industry heavyweights.\n\nDennis’s personal experience with tragedy, life-changing surgeries and health issues has given him a unique perspective on what it means to achieve success and what is really standing in the way of it. He channels that perspective into educational and motivational books and programs in the topics of finance, perseverance, success and business.'
        },
        s5: {
          tag: 'LIFESTYLE & STORIES',
          title: 'Accessible Summer Travel on a Budget',
          author: 'The Retirement Institute Staff',
          desc: 'Retirement is the perfect season to explore. Discover how mature travelers are organizing accessible, budget-friendly itineraries using senior benefits and off-peak scheduling, safeguarding fixed income streams.',
          imgText: 'Summer Travel Strategy: Off-Peak Scheduling & Senior Travel Vouchers extend purchasing power by up to 30% without sacrificing luxury.'
        }
      };
    } else {
      return {
        s1: {
          tag: 'SPRING EDITORIAL INSIGHT',
          title: 'Maximizing Lifetime Tax Efficiency',
          author: 'Dennis Postema',
          quote: 'The Roth Conversion sweet spot represents one of the most lucrative planning opportunities in the modern tax code, saving you and your heirs thousands in lifetime taxes.',
          body: 'Welcome to our May edition. Spring is a season of renewal, and a perfect time to renew your commitment to tax efficiency. In this issue, we examine the powerful Roth Conversion window—a brief period between your final working day and the start of mandatory distributions.'
        },
        s2: {
          tag: 'TAX-EFFICIENT PLANNING FEATURE',
          title: 'Mastering the Roth Conversion Sweet Spot',
          author: 'Dennis Postema',
          image: mainFeaturedImg,
          highlight: 'Converting pre-tax traditional IRA balances to Roth IRAs at lower tax rates today locks in tax-free compounding and shields heirs from tax drag.',
          bodyL: 'Traditional pre-tax retirement accounts are subject to mandatory tax liquidations starting at age 73 (RMDs). These forced distributions count as ordinary income, potentially pushing you into higher tax brackets and triggering Social Security taxation.',
          bodyR: 'A strategic Roth conversion during your low-income retirement window allows you to pay minimal taxes on the converted balance today. The funds can then grow 100% tax-free, with zero lifetime RMD obligations.'
        },
        s3: {
          tag: 'INSURANCE COORDINATION REPORT',
          title: 'The Essential Guide to Final Expense & Graceful Planning',
          author: 'Dennis Postema',
          paras: [
            'Grief is hard enough without the added burden of immediate financial stress. A Final Expense policy is a small, specialized life insurance policy designed specifically to cover immediate expenses after a loved one passes.',
            'Unlike traditional life insurance which requires rigorous physical exams, final expense policies use simplified underwriting with basic health questions, ensuring rapid approvals and premiums that never increase.',
            'By funding a modest policy of $10,000 to $25,000, you guarantee that your spouse or children will receive cash within 24 to 48 hours of your passing, allowing them to make arrangements with absolute peace of mind.'
          ]
        },
        s4: {
          tag: 'HEALTHCARE COMPLIANCE AUDIT',
          title: 'Part B Premium Rises to $202.90',
          author: 'The Retirement Institute Staff',
          quote: 'Medicare inflation requires active yearly premium auditing to prevent sudden erosion of cash flow.',
          desc: 'Medicare Part B covers physician services and outpatient care. The $17.90 premium increase, alongside a rising annual deductible, directly impacts retirees on fixed budgets.',
          benefit: 'Coordinating Part B premium changes with Social Security COLA increases is essential. Strategic planners ensure healthcare cost increases do not trigger cash flow deficits.'
        },
        s5: {
          tag: 'LIFESTYLE & WELLNESS',
          title: '7 Habits to Help Protect Your Memory',
          author: 'Retiree Health Advisory Board',
          desc: 'Explore research-backed habits that support cognitive health and active memory. From neurological exercise to dietary patterns, learn how small adjustments keep your mind sharp throughout a long retirement.',
          imgText: 'Cognitive Health: Daily mental stimulation and low-inflammatory nutrition lower risk profiles for age-related memory deterioration.'
        }
      };
    }
  };

  const sData = getSectionData();

  const booksData = [
    {
      id: 'cost-of-goodbye',
      title: 'The Cost of Goodbye',
      author: 'Dennis M. Postema',
      category: 'Financial Planning',
      tag: 'FEATURED BOOK',
      published: 'April 10, 2026',
      pages: null,
      cover: costOfGoodbyeCover,
      description: 'What happens to your finances when a loved one passes? The Cost of Goodbye walks you through the often-overlooked financial consequences of losing a spouse or family member — from immediate cash flow disruptions to long-term estate and income planning gaps. A practical, compassionate guide for every family.'
    },
    {
      id: 'medicare-now',
      title: 'Medicare Now!',
      author: 'Dennis M. Postema',
      category: 'Medicare',
      tag: 'FEATURED BOOK',
      published: 'July 15, 2024',
      pages: 95,
      cover: medicareNowCover,
      description: 'Are you confused by the rules, plans and parts of Medicare? Medicare Now gives you a new approach to understanding the complex system of benefits and services, allowing you to quickly and easily make the right decision for the future of your healthcare. Inside, we\'ve broken down the plans, parts and benefits offered so that you know what to expect as you transition to Medicare coverage. The handy charts outline copayments, deductibles and different plan benefits while the glossary and Frequently Asked Questions make all the lingo and conditions easy to understand.'
    },
    {
      id: 'financing-your-life',
      title: 'Financing Your Life',
      author: 'Dennis M. Postema',
      category: 'Personal Finance',
      tag: 'FEATURED BOOK',
      published: 'May 4, 2014',
      pages: 253,
      cover: financingYourLifeCover,
      description: 'A novel that follows four families as they struggle to overcome debt, spending addiction, and unrealistic expectations in order to create financial security. Through real-life examples, the book provides an easy to understand plan for securing financial freedom — with practical advice on saving money and securing a financially stable life for you and your loved ones.'
    },
    {
      id: 'alzheimers-legacy-guide',
      title: "Alzheimer's Legacy Guide",
      author: 'Dennis M. Postema',
      category: 'Estate Planning',
      tag: 'FEATURED BOOK',
      published: 'August 18, 2013',
      pages: 100,
      cover: alzheimersLegacyGuideCover,
      description: 'Estate planning is hard enough without being one of the 5.4 million individuals reported to have Alzheimer\'s disease. Alzheimer\'s patients and their caregivers face a race against the clock and must learn how to cement a well-thought-out legacy plan before the disease\'s effects start to take their toll. This book provides solid, practical advice on safeguarding savings, knowing your beneficiaries, Medicaid, funeral coverages, retirement accounts, annuities, and much more.'
    },
    {
      id: 'avoiding-legacy-nightmare',
      title: 'Avoiding a Legacy Nightmare',
      author: 'Dennis M. Postema',
      category: 'Estate Planning',
      tag: 'FEATURED BOOK',
      published: 'April 22, 2013',
      pages: 72,
      cover: avoidingLegacyNightmareCover,
      description: 'You might not be worried about night time monsters hiding under the bed but you should be concerned with the many ways poor planning can turn your estate into a barren, nightmare landscape for your loved ones. This guide helps you start an internal conversation about what your legacy means to you and what you want it to accomplish — and gives you a simple plan to get started creating an effective estate plan.'
    },
    {
      id: 'physicians-money-for-life',
      title: 'Physicians: Money for Life',
      author: 'Dennis M. Postema',
      category: 'Retirement Planning',
      tag: 'FEATURED BOOK',
      published: 'November 19, 2013',
      pages: 108,
      cover: physiciansMoneyForLifeCover,
      description: 'You wouldn\'t provide care to your patients without having the right tools and information, so why wouldn\'t you show your retirement plan the same respect? Physicians: Money for Life casts aside traditional advice that\'s no longer suited to a conservative approach to retirement planning and focuses on helping physicians design a plan that will allow them to have money for life.'
    },
  ];

  return (
    <div className="font-sans space-y-0 w-full relative bg-transparent">
      <Helmet>
        <title>TRI Monthly Magazine | The Retirement Institute</title>
        <meta name="description" content="Ad-free digital print magazine reader covering health, lifestyle, and financial guides." />
        <link rel="canonical" href="https://theretirementinstitute.org/magazine" />
        <script type="application/ld+json">
          {JSON.stringify({"@context":"https://schema.org","@type":"WebPage","name":"TRI Monthly Magazine","description":"Ad-free digital print magazine reader covering health, lifestyle, and financial guides.","url":"https://theretirementinstitute.org/magazine"})}
        </script>
      </Helmet>
      
      {/* Overview Intro Grid (Modern, Understated Layout) */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-12 pb-6 border-b border-[#E4E4E3]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 text-left">
            <span className="inline-flex items-center gap-1.5 font-mono text-[9px] bg-[#E4E4E3]/50 text-[#0d263b] border border-[#E4E4E3] px-3.5 py-1.5 rounded-full uppercase tracking-widest font-extrabold">
              <BookOpen className="h-3 w-3 text-[#1080C5]" /> DIGITAL PUBLICATION ARCHIVE
            </span>
            <h1 className="font-serif font-black text-3xl md:text-4.5xl text-[#0d263b] tracking-tight leading-tight">
              Interactive Digital Editorial Feed
            </h1>
            <p className="text-[#0d263b]/70 text-xs sm:text-sm max-w-xl leading-relaxed">
              Scroll to browse this month's featured articles compiled from <strong className="text-[#0d263b]">The Retirement Institute Magazine</strong>. Adjust cover selection below to update content.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] text-[#0d263b]/60 font-bold uppercase tracking-wider">Active Edition:</span>
            <span className="font-mono text-xs font-black text-white bg-[#1080C5] border border-[#1080C5]/35 px-4 py-2 rounded-xl shadow-xs">
              {activeIssue.publishDate.toUpperCase()} ISSUE
            </span>
          </div>
        </div>
      </div>

      {/* Part A: Top Horizontal Teaser Strip */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-6 border-b border-[#E4E4E3]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: "Medicare Enrollment Timeline Gaps",
              date: "June 2026",
              icon: Stethoscope,
              tag: "Medicare"
            },
            {
              title: "Fixed Index Annuity Cap Adjustments",
              date: "June 2026",
              icon: Award,
              tag: "Annuities"
            },
            {
              title: "Living Trust vs. Will Court Analysis",
              date: "May 2026",
              icon: Landmark,
              tag: "Estate Planning"
            },
            {
              title: "Roth Conversion Bracket Strategy",
              date: "May 2026",
              icon: ShieldCheck,
              tag: "Tax Preservation"
            }
          ].map((teaser, idx) => (
            <div key={idx} className="flex items-center gap-3 bg-white p-3 rounded-xl border border-[#E4E4E3] hover:border-[#1080C5]/40 transition-colors shadow-2xs">
              <div className="h-10 w-10 rounded-full bg-[#1080C5]/10 flex items-center justify-center text-[#1080C5] shrink-0">
                <teaser.icon className="h-5 w-5" />
              </div>
              <div className="text-left space-y-0.5 min-w-0">
                <p className="font-sans font-bold text-[11px] text-[#0d263b] leading-tight truncate hover:text-[#1080C5] cursor-pointer">
                  {teaser.title}
                </p>
                <p className="font-mono text-[9px] text-[#0d263b]/50 font-semibold uppercase">
                  {teaser.tag} • {teaser.date}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Part B: Two-Column Editorial Grid */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column (2/3 width) */}
          <div className="lg:col-span-8 space-y-8 text-left">
            
            {/* Large Featured Post */}
            <div className="space-y-4">
              <div className="relative rounded-2xl overflow-hidden border border-[#E4E4E3] shadow-xs aspect-video sm:max-h-[380px] flex items-center justify-center bg-slate-50 p-4 transition-all duration-300">
                <img
                  key={selectedBook?.id ?? 'default'}
                  src={selectedBook ? selectedBook.cover : sData.s2.image}
                  alt={selectedBook ? selectedBook.title : 'Featured Analysis'}
                  className={`w-full h-full ${selectedBook || activeIssueId === 'issue-6' ? 'object-contain' : 'object-cover'} opacity-90 transition-opacity duration-300`}
                  style={{ filter: 'url(#premium-3d-border-thin)' }}
                />
                <div className="absolute top-4 left-4 bg-[#1080C5] text-white font-mono text-[9px] font-black px-2.5 py-1 rounded uppercase tracking-wider">
                  {selectedBook ? selectedBook.tag : (activeIssueId === 'issue-6' ? 'FEATURED BOOK' : 'FEATURED ANALYSIS')}
                </div>
                {selectedBook && (
                  <button
                    onClick={() => setSelectedBook(null)}
                    className="absolute top-4 right-4 bg-black/40 hover:bg-black/60 text-white font-mono text-[8px] font-black px-2 py-1 rounded uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    ✕ Reset
                  </button>
                )}
              </div>

              <div className="space-y-2.5">
                <span className="font-mono text-[9px] font-black text-[#1080C5] uppercase tracking-widest block">
                  {selectedBook ? selectedBook.category : sData.s2.tag}
                </span>
                <h3 className="font-serif font-black text-2.5xl md:text-3.5xl text-[#0d263b] tracking-tight leading-tight transition-colors">
                  {selectedBook ? selectedBook.title : sData.s2.title}
                </h3>
                <div className="flex items-center gap-3 font-mono text-[9px] text-[#0d263b]/50 font-bold">
                  <span>BY {(selectedBook ? selectedBook.author : sData.s2.author).toUpperCase()}</span>
                  <span>•</span>
                  <span>{selectedBook ? `Published ${selectedBook.published}` : `${activeIssue.publishDate.toUpperCase()} ISSUE`}</span>
                  {selectedBook?.pages && <><span>•</span><span>{selectedBook.pages} Pages</span></>}
                  {!selectedBook && <><span>•</span><span>6 MIN READ</span></>}
                </div>

                <div className="font-sans text-sm text-[#0d263b]/80 leading-relaxed font-medium space-y-4">
                  {selectedBook ? (
                    <p>{selectedBook.description}</p>
                  ) : (
                    <>
                      {sData.s2.bodyL.split('\n\n').map((para, i) => (
                        <p key={`l-${i}`}>{para}</p>
                      ))}

                      {activeIssueId === 'issue-6' && !showFullSummary && (
                        <button
                          onClick={() => setShowFullSummary(true)}
                          className="text-[#1080C5] hover:text-[#0d263b] font-bold text-xs font-mono uppercase tracking-wider transition-colors inline-flex items-center gap-1 cursor-pointer mt-1"
                        >
                          See More...
                        </button>
                      )}

                      {((activeIssueId === 'issue-6' && showFullSummary) || activeIssueId !== 'issue-6') && (
                        <>
                          {sData.s2.bodyR.split('\n\n').map((para, i) => (
                            <p key={`r-${i}`}>{para}</p>
                          ))}
                          {activeIssueId === 'issue-6' && showFullSummary && (
                            <button
                              onClick={() => setShowFullSummary(false)}
                              className="text-[#1080C5] hover:text-[#0d263b] font-bold text-xs font-mono uppercase tracking-wider transition-colors inline-flex items-center gap-1 cursor-pointer mt-1"
                            >
                              See Less
                            </button>
                          )}
                        </>
                      )}
                    </>
                  )}
                </div>

                <div className="pt-2">
                  <a
                    href="https://www.amazon.com/stores/Dennis-M.-Postema/author/B00BT05QAE?ref=ap_rdr&shoppingPortalEnabled=true"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg skeuo-btn-blue hover:skeuo-btn-blue-active text-white font-mono text-[9px] font-black uppercase tracking-wider cursor-pointer shadow-sm"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>Browse All Books</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Top Story Section */}
            <div className="space-y-4 pt-6 border-t border-[#E4E4E3]">
              <div className="flex items-center justify-between border-b border-[#E4E4E3] pb-2">
                <h4 className="font-mono text-[10px] font-black text-[#0d263b] uppercase tracking-widest">
                  {activeIssueId === 'issue-6' ? 'FEATURED MOTIVATIONAL BOOK' : 'Top Story'}
                </h4>
                <div className="h-px bg-[#E4E4E3] flex-grow mx-4" />
              </div>

              {/* Sub-card with image on the left, title and description on the right */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 bg-white border border-[#E4E4E3] rounded-xl p-4 hover:shadow-xs transition-shadow">
                <div className={`md:col-span-4 rounded-lg overflow-hidden border border-[#E4E4E3]/40 relative aspect-video md:aspect-square flex items-center justify-center ${sData.s4.image ? 'bg-slate-50 p-2' : 'bg-[#0d263b]/5'}`}>
                  {sData.s4.image ? (
                    <img 
                      src={sData.s4.image} 
                      alt={sData.s4.title} 
                      className="max-h-full max-w-full object-contain"
                      style={{ filter: 'url(#premium-3d-border-thin)' }}
                    />
                  ) : (
                    <div className="absolute inset-0 bg-[#0d263b]/5 flex items-center justify-center">
                      <Layers className="h-8 w-8 text-[#BCCA4B] opacity-40" />
                    </div>
                  )}
                </div>
                <div className="md:col-span-8 flex flex-col justify-between text-left space-y-2">
                  <div className="space-y-1">
                    <span className="font-mono text-[8px] text-[#BCCA4B] bg-[#0d263b] px-2 py-0.5 rounded uppercase tracking-wider inline-block">
                      {sData.s4.tag}
                    </span>
                    <h5 className="font-serif font-black text-lg text-[#0d263b] leading-snug hover:text-[#1080C5] cursor-pointer transition-colors">
                      {sData.s4.title}
                    </h5>
                    <div className="font-sans text-[11px] text-[#0d263b]/70 leading-normal space-y-2">
                      {sData.s4.desc.split('\n\n').map((para, i) => (
                        <p key={i}>{para}</p>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center justify-between font-mono text-[9px] text-[#0d263b]/50 font-bold pt-1">
                    <span>BY {sData.s4.author.toUpperCase()}</span>
                    <span>12k Views • 8k Reads</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column (1/3 width) */}
          <div className="lg:col-span-4 space-y-8 text-left">
            
            {/* Medium Sidebar Featured Post */}
            <div className="bg-white border border-[#E4E4E3] rounded-xl p-4 space-y-4 hover:shadow-xs transition-shadow">
              <div className="relative rounded-lg overflow-hidden border border-[#E4E4E3]/40 bg-slate-50 shadow-2xs aspect-video flex items-center justify-center p-2">
                <img
                  src={physiciansMoneyForLifeCover}
                  alt="Physicians: Money for Life"
                  className="max-h-full max-w-full object-contain"
                  style={{ filter: 'url(#premium-3d-border-thin)' }}
                />
              </div>

              <div className="space-y-2">
                <span className="font-mono text-[8px] font-black text-[#1080C5] uppercase tracking-widest block">
                  {sData.s3.tag}
                </span>
                <h4 className="font-serif font-black text-md text-[#0d263b] leading-tight hover:text-[#1080C5] cursor-pointer transition-colors">
                  {sData.s3.title}
                </h4>
                <p className="font-sans text-[11px] text-[#0d263b]/70 leading-relaxed line-clamp-2">
                  {sData.s3.paras[0]}
                </p>
                <div className="flex items-center justify-between font-mono text-[9px] text-[#0d263b]/50 font-bold pt-1">
                  <span>9.2k Session Reads</span>
                  <span>14k Views</span>
                </div>
              </div>
            </div>

            {/* Most Read Books */}
            <div className="space-y-4">
              <h4 className="font-mono text-[10px] font-black text-[#0d263b] uppercase tracking-widest border-b border-[#E4E4E3] pb-1">
                Most Read Books
              </h4>
              <div className="space-y-3">
                {booksData.map((book) => (
                  <div
                    key={book.id}
                    onClick={() => setSelectedBook(selectedBook?.id === book.id ? null : book)}
                    className={`flex gap-3 items-center border-b border-[#E4E4E3]/40 pb-3 last:border-0 last:pb-0 group cursor-pointer rounded-lg px-2 py-1 -mx-2 transition-all duration-200 ${
                      selectedBook?.id === book.id
                        ? 'bg-[#1080C5]/8 border-l-2 border-l-[#1080C5] pl-3'
                        : 'hover:bg-[#0d263b]/5'
                    }`}
                  >
                    <div className="h-14 w-10 rounded-md overflow-hidden border border-[#E4E4E3] shrink-0 flex items-center justify-center bg-[#0d263b]/5 transition-transform duration-200 group-hover:scale-105">
                      <img
                        src={book.cover}
                        alt={book.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="space-y-0.5 text-left min-w-0 flex-1">
                      <h5 className={`font-serif font-black text-xs leading-tight transition-colors truncate ${
                        selectedBook?.id === book.id ? 'text-[#1080C5]' : 'text-[#0d263b] group-hover:text-[#1080C5]'
                      }`}>
                        {book.title}
                      </h5>
                      <div className="flex items-center gap-2 font-mono text-[8px] text-[#0d263b]/50 font-bold">
                        <span className={`uppercase ${ selectedBook?.id === book.id ? 'text-[#1080C5]' : 'text-[#1080C5]'}`}>{book.category}</span>
                        <span>•</span>
                        <span>{book.author}</span>
                      </div>
                    </div>
                    {selectedBook?.id === book.id && (
                      <span className="font-mono text-[7px] font-black text-[#1080C5] uppercase tracking-wider shrink-0">Viewing</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>



      {/* Part C: Bottom Newsletter Strip */}
      <section className="w-full bg-[#E4E4E3]/40 border-t border-[#E4E4E3] py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left side details */}
            <div className="lg:col-span-7 text-left space-y-6">
              <div className="space-y-2">
                <span className="font-mono text-[10px] font-black text-[#1080C5] uppercase tracking-widest block">
                  Weekly Briefs
                </span>
                <h3 className="font-serif font-black text-3xl md:text-4xl text-[#0d263b] tracking-tight leading-tight">
                  Get Every Weekly Updates
                </h3>
                <p className="text-[#0d263b]/70 text-xs sm:text-sm leading-relaxed max-w-xl">
                  Sign up for our complimentary newsletter to receive the latest retirement updates, Medicare alerts, and wealth-preservation insights delivered directly to your inbox every week.
                </p>
              </div>

              <AnimatePresence mode="wait">
                {!isSubscribed ? (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!subEmail) return;
                      setSubmittingSub(true);
                      setTimeout(() => {
                        setSubmittingSub(false);
                        setIsSubscribed(true);
                      }, 1000);
                    }}
                    className="flex flex-col sm:flex-row gap-2 max-w-md pt-2"
                  >
                    <input
                      required
                      type="email"
                      placeholder="Your Business Email"
                      value={subEmail}
                      onChange={(e) => setSubEmail(e.target.value)}
                      className="flex-grow px-4 py-3 rounded-lg skeuo-input focus:skeuo-input-focus text-xs sm:text-sm font-sans text-[#0d263b] bg-white"
                    />
                    <button
                      type="submit"
                      disabled={submittingSub}
                      className="px-6 py-3 rounded-lg skeuo-btn-blue text-white font-mono text-xs font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap active:scale-95 flex items-center justify-center gap-2"
                    >
                      <span>{submittingSub ? 'Submitting...' : 'Subscribe Now'}</span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </form>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-[#1080C5]/5 border border-[#1080C5]/12 p-5 rounded-xl text-center max-w-md space-y-1.5"
                  >
                    <div className="h-7 w-7 rounded-full bg-[#1080C5]/10 flex items-center justify-center text-[#1080C5] mx-auto mb-1">
                      <ShieldCheck className="h-4 w-4" />
                    </div>
                    <h4 className="font-serif font-bold text-[#0d263b] text-sm">
                      Subscription Confirmed!
                    </h4>
                    <p className="text-[#0d263b]/80 text-xs leading-relaxed font-sans font-medium">
                      Thank you for subscribing. We will send the latest newsletter updates to <span className="font-semibold text-[#1080C5]">{subEmail}</span>.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Right side - Dennis Postema photo */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative rounded-2xl overflow-hidden border border-[#E4E4E3] shadow-md max-w-xs aspect-[3/4] w-full">
                <img
                  src={dennisHeadshot}
                  alt="Dennis M. Postema"
                  className="w-full h-full object-cover object-top"
                /></div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
