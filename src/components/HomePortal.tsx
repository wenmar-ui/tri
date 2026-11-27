import { Helmet } from 'react-helmet-async';
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  TrendingUp, 
  ShieldCheck, 
  BookOpen, 
  Calculator, 
  Landmark, 
  Stethoscope, 
  Percent, 
  ArrowUpRight,
  Headphones,
  Users,
  Star,
  Compass,
  ChevronLeft,
  ChevronRight,
  HeartHandshake,
  Eye,
  FileCheck
} from 'lucide-react';
import heroBgImage from '../assets/images/TRI hero BG.png';
import medicareHeroBg from '../assets/images/medicare_hero_bg.png';
import annuitiesHeroBg from '../assets/images/annuities_hero_bg.png';
import trustHeroBg from '../assets/images/trust_hero_bg.png';
import taxesHeroBg from '../assets/images/taxes_hero_bg.png';
import magazineHeroBg from '../assets/images/magazine_hero_bg.png';
import { featuredArticles, getPublishedFeaturedArticles } from '../data/articles';
import { topics, isArticlePublished, parsePublishDate } from '../data/topics';
import CurvedMarquee from './CurvedMarquee';
import wealthXLogo from '../assets/images/wealth_x_logo.png';
import pmgLogo from '../assets/images/pmg_logo.png';
import treiLogo from '../assets/images/trei_logo.png';
import magazineCoverJune from '../assets/images/magazine_cover_june-FUXjTFNE2uVfZywogUk6dg.png';
import retireRichCover from '../assets/images/retire_rich_cover.jpg';


interface HomePortalProps {
  activeTab?: string;
  onSelectTopic: (brandName: string, topicTitle: string) => void;
  onNavigateToTopic?: (tab: string, topicId?: string | null) => void;
}

export default function HomePortal({ activeTab, onSelectTopic, onNavigateToTopic }: HomePortalProps) {
  const [heroEmail, setHeroEmail] = useState('');
  const [isHeroSubmitting, setIsHeroSubmitting] = useState(false);
  const [isHeroSubscribed, setIsHeroSubscribed] = useState(false);

  const [subEmail, setSubEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subEmail) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubscribed(true);
    }, 800);
  };
  
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  
  const scrollNext = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 412, behavior: 'smooth' });
    }
  };

  const scrollPrev = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -412, behavior: 'smooth' });
    }
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!heroEmail) return;
    setIsHeroSubmitting(true);
    setTimeout(() => {
      setIsHeroSubmitting(false);
      setIsHeroSubscribed(true);
    }, 900);
  };

  const [rightSubEmail, setRightSubEmail] = useState('');
  const [isRightSubmitting, setIsRightSubmitting] = useState(false);
  const [isRightSubscribed, setIsRightSubscribed] = useState(false);

  const handleRightSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rightSubEmail) return;
    setIsRightSubmitting(true);
    setTimeout(() => {
      setIsRightSubmitting(false);
      setIsRightSubscribed(true);
    }, 800);
  };

  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSlides = [
    {
      id: 'home',
      badge: 'Education Today. Confidence Tomorrow.',
      heading: <>Retirement Decisions,<br/>Made Simple & Clear.</>,
      subtitle: 'Retirement planning involves complex rules, timelines, and tradeoffs. The Retirement Institute provides clear, objective, and fully compliant educational resources to help you understand your options and make confident decisions.',
      image: heroBgImage,
      buttons: () => (
        <>
          <button
            onClick={() => onSelectTopic('The Legacy Protectors', 'Explore Topics')}
            className="px-8 py-4 bg-[#4CAF50] hover:bg-[#43a047] text-white font-bold rounded-lg transition-all flex items-center justify-center gap-3 shadow-[0_4px_20px_rgba(76,175,80,0.3)] hover:-translate-y-1 whitespace-nowrap"
          >
            Explore Topics <ArrowRight className="h-5 w-5" />
          </button>
          <button
            onClick={() => onSelectTopic('The Legacy Protectors', 'Use Planning Tools')}
            className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold rounded-lg transition-all flex items-center justify-center backdrop-blur-sm whitespace-nowrap"
          >
            Use Planning Tools
          </button>
        </>
      )
    },
    {
      id: 'medicare',
      badge: 'CMS Compliant Education',
      heading: <>Demystifying Medicare<br/><span className="text-white/70 italic">for Mature Americans</span></>,
      subtitle: 'We eliminate the noise and confusing marketing pitches surrounding Medicare. Get clear, objective information on Parts A, B, C, and D, and discover how to optimize your coverage while saving money.',
      image: medicareHeroBg,
      buttons: () => (
        <button
          onClick={() => onNavigateToTopic && onNavigateToTopic('medicare')}
          className="px-8 py-4 bg-[#4CAF50] hover:bg-[#43a047] text-white font-bold rounded-lg transition-all flex items-center justify-center gap-3 shadow-[0_4px_20px_rgba(76,175,80,0.3)] hover:-translate-y-1 whitespace-nowrap"
        >
          Explore Medicare <ArrowRight className="h-5 w-5" />
        </button>
      )
    },
    {
      id: 'annuities',
      badge: 'Principal Protection & Guaranteed Income',
      heading: <>Secure Your Lifetime<br/><span className="text-white/70 italic">Pension Alternative</span></>,
      subtitle: 'Traditional pensions are nearly gone, leaving you to manage market volatility alone. Discover how fixed index annuities can help protect your principal from market downturns while providing the opportunity for guaranteed lifetime income.',
      image: annuitiesHeroBg,
      buttons: () => (
        <button
          onClick={() => onNavigateToTopic && onNavigateToTopic('annuities')}
          className="px-8 py-4 bg-[#4CAF50] hover:bg-[#43a047] text-white font-bold rounded-lg transition-all flex items-center justify-center gap-3 shadow-[0_4px_20px_rgba(76,175,80,0.3)] hover:-translate-y-1 whitespace-nowrap"
        >
          Explore Annuities <ArrowRight className="h-5 w-5" />
        </button>
      )
    },
    {
      id: 'trust',
      badge: 'Legacy & Asset Protection',
      heading: <>Keep Your Estate<br/><span className="text-white/70 italic">Out of Probate Court</span></>,
      subtitle: 'A simple Will is often not enough to help your family avoid lengthy court proceedings, legal expenses, and public exposure of personal assets. Learn how a Revocable Living Trust can help streamline asset transfers.',
      image: trustHeroBg,
      buttons: () => (
        <button
          onClick={() => onNavigateToTopic && onNavigateToTopic('trust')}
          className="px-8 py-4 bg-[#4CAF50] hover:bg-[#43a047] text-white font-bold rounded-lg transition-all flex items-center justify-center gap-3 shadow-[0_4px_20px_rgba(76,175,80,0.3)] hover:-translate-y-1 whitespace-nowrap"
        >
          Explore Trusts <ArrowRight className="h-5 w-5" />
        </button>
      )
    },
    {
      id: 'taxes',
      badge: 'Tax-Efficient Distributions',
      heading: <><span className="whitespace-nowrap">Minimize Your Retirement</span><br/><span className="text-white/70 italic">Tax Burden</span></>,
      subtitle: 'Many retirees are surprised to learn that a portion of their retirement income and Social Security benefits may be subject to taxation. Proactive tax planning strategies can help improve tax efficiency.',
      image: taxesHeroBg,
      buttons: () => (
        <button
          onClick={() => onNavigateToTopic && onNavigateToTopic('taxes')}
          className="px-8 py-4 bg-[#4CAF50] hover:bg-[#43a047] text-white font-bold rounded-lg transition-all flex items-center justify-center gap-3 shadow-[0_4px_20px_rgba(76,175,80,0.3)] hover:-translate-y-1 whitespace-nowrap"
        >
          Explore Tax Strategies <ArrowRight className="h-5 w-5" />
        </button>
      )
    },
    {
      id: 'magazine',
      badge: 'Free Monthly Digital Edition',
      heading: <>Free Monthly<br/><span className="text-white/70 italic">Digital Edition</span></>,
      subtitle: 'Our monthly digital publication is designed to be your trusted guide through retirement. We cut through commercial noise and deliver clear, high-value, and actionable insights directly to your inbox.',
      image: magazineHeroBg,
      buttons: () => (
        <button
          onClick={() => onNavigateToTopic && onNavigateToTopic('magazine')}
          className="px-8 py-4 bg-[#4CAF50] hover:bg-[#43a047] text-white font-bold rounded-lg transition-all flex items-center justify-center gap-3 shadow-[0_4px_20px_rgba(76,175,80,0.3)] hover:-translate-y-1 whitespace-nowrap"
        >
          Get the Magazine <ArrowRight className="h-5 w-5" />
        </button>
      )
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(s => (s + 1) % heroSlides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const slide = heroSlides[currentSlide];

  const publishedTopics = topics.filter(t => isArticlePublished(t.publishDate));
  const publishedFeatured = getPublishedFeaturedArticles();

  const sortedPublishedTopics = [...publishedTopics].sort(
    (a, b) => parsePublishDate(b.publishDate) - parsePublishDate(a.publishDate)
  );

  const featuredTopic = sortedPublishedTopics[0] || publishedTopics[0];
  const featuredArticle = featuredTopic?.articles?.[0];

  const trendingTopics = sortedPublishedTopics
    .filter(t => t.id !== featuredTopic?.id)
    .map(t => ({
      id: t.id,
      title: t.title,
      imageUrl: t.articles[0]?.imageUrl,
      topic: t.id
    }));

  const expertInsights = publishedFeatured.slice(0, 3);
  const marketUpdates = publishedFeatured.slice(3, 5);

  return (
    <div className="bg-[#f8f9fa] font-sans overflow-x-clip w-full relative">
      <Helmet>
        <title>The Retirement Institute | The Retirement Institute</title>
        <meta name="description" content="Independent, unbiased consumer education, guides, and resources on Medicare, annuities, estate planning, and tax minimization for mature Americans." />
        <link rel="canonical" href="https://theretirementinstitute.org/" />
        <script type="application/ld+json">
          {JSON.stringify({"@context":"https://schema.org","@type":"WebPage","name":"The Retirement Institute","description":"Independent, unbiased consumer education, guides, and resources on Medicare, annuities, estate planning, and tax minimization for mature Americans.","url":"https://theretirementinstitute.org/"})}
        </script>
      </Helmet>
      
      {/* 
        ========================================================
        HERO SECTION
        ========================================================
      */}
      <section 
        className="relative w-full min-h-[850px] lg:h-[850px] bg-[#048BD4] overflow-hidden flex flex-col lg:flex-row rounded-b-[5rem] sm:rounded-b-[8rem] lg:rounded-b-[10rem]"
        style={{ filter: 'url(#premium-3d-border)' }}
      >
        
        {/* === SVG CLIP-PATH DEFINITION === */}
        <svg width="0" height="0" className="absolute pointer-events-none">
          <defs>
            <clipPath id="hero-organic-clip" clipPathUnits="objectBoundingBox">
              {/* This path creates the interlocking curve on the left, and organic roundings on top/bottom right */}
              <path d="M0.55,0 
                       C0.75,0.28 0.42,0.68 0.58,1 
                       L0.92,1 
                       C0.98,0.98 1,0.9 1,0.8 
                       L1,0.2 
                       C1,0.1 0.98,0.02 0.92,0 
                       Z" />
            </clipPath>
            <filter id="premium-3d-border-neutral" x="-50%" y="-50%" width="200%" height="200%">
              <feDropShadow in="SourceGraphic" dx="15" dy="15" stdDeviation="15" flood-color="#000000" flood-opacity="0.18" result="drop1"/>
              
              <feOffset dx="4" dy="4" in="SourceAlpha" result="off1"/>
              <feGaussianBlur stdDeviation="4" in="off1" result="blur1"/>
              <feComposite operator="out" in="SourceAlpha" in2="blur1" result="inv1"/>
              <feFlood flood-color="black" flood-opacity="0.3" result="flood1"/>
              <feComposite operator="in" in="flood1" in2="inv1" result="inner-shadow1"/>
              
              <feOffset dx="-4" dy="-4" in="SourceAlpha" result="off2"/>
              <feGaussianBlur stdDeviation="4" in="off2" result="blur2"/>
              <feComposite operator="out" in="SourceAlpha" in2="blur2" result="inv2"/>
              <feFlood flood-color="#FFFFFF" flood-opacity="0.35" result="flood2"/>
              <feComposite operator="in" in="flood2" in2="inv2" result="inner-highlight1"/>
              
              <feMorphology operator="erode" radius="6" in="SourceAlpha" result="erodedAlpha"/>
              
              <feOffset dx="3" dy="3" in="erodedAlpha" result="off3"/>
              <feGaussianBlur stdDeviation="3" in="off3" result="blur3"/>
              <feComposite operator="out" in="erodedAlpha" in2="blur3" result="inv3"/>
              <feFlood flood-color="black" flood-opacity="0.25" result="flood3"/>
              <feComposite operator="in" in="flood3" in2="inv3" result="inner-shadow2"/>
              
              <feOffset dx="-3" dy="-3" in="erodedAlpha" result="off4"/>
              <feGaussianBlur stdDeviation="3" in="off4" result="blur4"/>
              <feComposite operator="out" in="erodedAlpha" in2="blur4" result="inv4"/>
              <feFlood flood-color="#FFFFFF" flood-opacity="0.25" result="flood4"/>
              <feComposite operator="in" in="flood4" in2="inv4" result="inner-highlight2"/>
              
              <feMerge>
                <feMergeNode in="drop1"/>
                <feMergeNode in="inner-shadow1"/>
                <feMergeNode in="inner-highlight1"/>
                <feMergeNode in="inner-shadow2"/>
                <feMergeNode in="inner-highlight2"/>
              </feMerge>
            </filter>
          </defs>
        </svg>

        {/* Global styles for the responsive clip-path */}
        <style>
          {`
            .hero-interlock-mask {
              clip-path: url(#hero-organic-clip);
            }
            @media (max-width: 1023px) {
              .hero-interlock-mask {
                clip-path: none;
                border-radius: 1.5rem;
                margin-top: 2rem;
              }
            }
          `}
        </style>

        {/* RIGHT SIDE: INTERLOCKING IMAGE BACKGROUND */}
        <div className="absolute inset-0 z-0 hidden lg:block" style={{ filter: 'url(#premium-3d-border)' }}>
          <div className="w-full h-full hero-interlock-mask relative">
            <AnimatePresence mode="popLayout">
              <motion.img 
                key={slide.id}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.6, ease: 'easeInOut' }}
                src={slide.image} 
                alt="Retirement Portal Imagery" 
                className="absolute inset-0 w-full h-full object-cover"
              />
            </AnimatePresence>
            {/* Subtle gradient overlay to ensure card visibility */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/20 z-10 pointer-events-none"></div>
          </div>
        </div>

        {/* CONTENT WRAPPER */}
        <div className="max-w-[1600px] mx-auto w-full px-6 lg:px-12 xl:px-20 relative z-10 flex flex-col lg:flex-row items-center h-full py-16 lg:py-0">
          
          {/* LEFT SIDE: ASYMMETRIC TEXT CONTAINER */}
          <div className="w-full lg:w-[45%] flex flex-col justify-center text-left xl:pr-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
              >
                <h3 className="text-black font-bold text-xs tracking-[0.2em] uppercase mb-6">
                  {slide.badge}
                </h3>
                <h1 className="text-4xl lg:text-5xl xl:text-[3.5rem] font-serif font-black text-white leading-[1.1] tracking-tight mb-6">
                  {slide.heading}
                </h1>
                <p className="text-white/80 text-base lg:text-lg leading-relaxed max-w-md mb-10 font-medium">
                  {slide.subtitle}
                </p>
                
                {/* CTA Row */}
                <div className="flex flex-col sm:flex-row gap-4 mb-12">
                  {slide.buttons()}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Horizontal Social Proof Rating Badge */}
            <div className="flex items-center gap-5 bg-white/5 border border-white/10 rounded-2xl p-4 w-fit backdrop-blur-md">
              <div className="flex -space-x-4 shrink-0">
                <img src="https://i.pravatar.cc/100?img=68" alt="user" className="w-12 h-12 rounded-full border-2 border-[#048BD4]" />
                <img src="https://i.pravatar.cc/100?img=47" alt="user" className="w-12 h-12 rounded-full border-2 border-[#048BD4]" />
                <img src="https://i.pravatar.cc/100?img=44" alt="user" className="w-12 h-12 rounded-full border-2 border-[#048BD4]" />
                <img src="https://i.pravatar.cc/100?img=32" alt="user" className="w-12 h-12 rounded-full border-2 border-[#048BD4]" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-2 mb-1">
                  <div className="flex text-[#4CAF50]">
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                  </div>
                  <span className="text-white font-bold text-sm">4.9/5</span>
                </div>
                <span className="text-white/70 text-xs font-medium">Trusted by thousands of retirees</span>
              </div>
            </div>
          </div>

          {/* MOBILE IMAGE (Only visible on small screens) */}
          <div className="lg:hidden w-full relative z-0 mt-12 mb-8" style={{ filter: 'url(#premium-3d-border)' }}>
            <div className="w-full h-[400px] hero-interlock-mask relative overflow-hidden">
              <AnimatePresence mode="popLayout">
                <motion.img 
                  key={slide.id}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.6, ease: 'easeInOut' }}
                  src={slide.image} 
                  alt="Retirement Portal Imagery" 
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </AnimatePresence>
            </div>
          </div>

          {/* RIGHT SIDE: FLOATING CARD OVERLAY */}
          <div className="w-full lg:w-auto flex justify-center lg:absolute lg:-right-4 xl:-right-10 lg:top-1/2 lg:-translate-y-1/2 z-20 mt-8 lg:mt-0 px-6 lg:px-0">
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-black/20 border border-white/20 backdrop-blur-md rounded-[2rem] p-6 shadow-xl w-full max-w-[360px] flex flex-col gap-4 relative"
            >
              {/* Card Header */}
              <div className="flex flex-col">
                <h3 className="text-white font-black text-lg mb-2 flex items-center gap-2">
                  <HeartHandshake className="h-5 w-5 text-[#BCCA4B]" />
                  Our Advocacy Promise
                </h3>
                <p className="text-white/80 text-[11.5px] leading-relaxed font-medium">
                  Retired Americans deserve clear, factual answers. Our editorial focus is limited exclusively to the retirement topics that matter most—Medicare, income planning, estate protection, and tax efficiency.
                </p>
              </div>
              
              <div className="h-px bg-white/20 w-full" />
              
              {/* Feature 2 */}
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0 shadow-sm mt-1">
                  <Eye className="h-5 w-5 text-white" />
                </div>
                <div className="pt-0.5">
                  <h4 className="text-white font-bold text-sm mb-1">Absolute Transparency</h4>
                  <p className="text-white/80 text-[11px] leading-relaxed font-medium">
                    We clearly disclose our affiliate advisor relationships. You always know exactly who you are connecting with—no hidden broker routing.
                  </p>
                </div>
              </div>

              <div className="h-px bg-white/20 w-full" />
              
              {/* Feature 3 */}
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0 shadow-sm mt-1">
                  <FileCheck className="h-5 w-5 text-white" />
                </div>
                <div className="pt-0.5">
                  <h4 className="text-white font-bold text-sm mb-1">Strict Compliance</h4>
                  <p className="text-white/80 text-[11px] leading-relaxed font-medium">
                    Our Medicare and financial educational materials strictly adhere to CMS guidelines and FTC consumer-protection rules.
                  </p>
                </div>
              </div>

              <div className="h-px bg-white/20 w-full" />

              {/* Feature 4 */}
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0 shadow-sm mt-1">
                  <BookOpen className="h-5 w-5 text-white" />
                </div>
                <div className="pt-0.5">
                  <h4 className="text-white font-bold text-sm mb-1">Education First</h4>
                  <p className="text-white/80 text-[11px] leading-relaxed font-medium">
                    We believe that an educated consumer makes the best decisions. We never pressure you to buy, enroll, or sign any contracts.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* TIMELINE SLIDER (Extreme right viewport margin) */}
        <div className="hidden lg:flex absolute right-4 xl:right-8 top-1/2 -translate-y-1/2 flex-col items-center gap-4 z-30">
          <span className="text-white/90 text-[10px] font-bold tracking-[0.2em] transform -rotate-90 mb-4">01</span>
          <div className="w-px h-10 bg-white/20 relative">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
          </div>
          <div className="w-px h-10 bg-white/20 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-white/40" />
          </div>
          <div className="w-px h-10 bg-white/20 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-white/40" />
          </div>
          <div className="w-px h-10 bg-white/20 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-white/40" />
          </div>
          <span className="text-white/40 text-[10px] font-bold tracking-[0.2em] transform -rotate-90 mt-4">05</span>
        </div>

      </section>

      {/* CURVED SVG MARQUEE OVERLAY */}
      <CurvedMarquee />

      {/* NEW YORK TIMES BRAND TAGLINE */}
      <div className="w-full max-w-none px-0 my-10 flex items-center justify-center gap-4 sm:gap-6 md:gap-8">
        {/* Left Side: Premium Vintage Antique Line Divider */}
        <div className="hidden sm:flex flex-grow items-center justify-end select-none">
          <div className="flex-grow flex flex-col gap-[3px] self-center">
            <div className="h-px bg-[#0F7ECB]/30 w-full"></div>
            <div className="h-[2.5px] bg-[#0F7ECB] w-full shadow-[0_1px_2px_rgba(15,126,203,0.15)]"></div>
            <div className="h-px bg-[#0F7ECB]/30 w-full"></div>
          </div>
          {/* Detailed Vintage Antique Calligraphic scroll flourish */}
          <svg className="w-24 h-8 text-[#0F7ECB] fill-none stroke-current shrink-0 -ml-2 -mr-1" viewBox="0 0 80 30" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            {/* Elegant double swirls */}
            <path d="M 5,15 C 18,15 22,6 28,6 C 35,6 39,14 37,20 C 35,25 30,28 34,28 C 39,28 43,20 42,15 C 40,9 47,6 53,10 C 58,14 55,24 49,24 C 45,24 45,20 47,17" />
            <path d="M 12,18 C 20,18 24,25 28,25 C 32,25 35,21 33,17" opacity="0.6" strokeWidth="1" />
            
            {/* Small circular highlights */}
            <circle cx="28" cy="6" r="1.75" className="fill-[#0F7ECB] stroke-none" />
            <circle cx="42" cy="15" r="1.5" className="fill-[#0F7ECB] stroke-none" />
            <circle cx="53" cy="10" r="1.5" className="fill-[#0F7ECB] stroke-none" />
            
            {/* Leaf/crest accents */}
            <path d="M 22,12 Q 27,6 32,12" strokeWidth="0.75" opacity="0.7" />
            <path d="M 39,18 Q 44,24 49,18" strokeWidth="0.75" opacity="0.7" />
            
            {/* Symmetrical ending diamond and dots */}
            <circle cx="60" cy="15" r="1" className="fill-[#0F7ECB] stroke-none" />
            <polygon points="66,15 70,11 74,15 70,19" className="fill-[#0F7ECB] stroke-none" />
          </svg>
        </div>

        {/* Center: Elegant 3-Line Typographical Lockup */}
        <div className="flex flex-col items-center justify-center text-center shrink-0 mx-4">
          <span className="font-sans text-xs sm:text-sm md:text-base font-black uppercase tracking-[0.3em] text-[#4CAF50]">
            Independent, Unbiased
          </span>
          <span className="font-serif font-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#0F7ECB] leading-none my-3">
            Consumer Retirement
          </span>
          <span className="font-serif italic text-sm sm:text-base md:text-lg lg:text-xl font-bold text-slate-500 tracking-wider">
            Education & Advocacy
          </span>
        </div>

        {/* Right Side: Premium Vintage Antique Line Divider */}
        <div className="hidden sm:flex flex-grow items-center justify-start select-none">
          {/* Detailed Vintage Antique Calligraphic scroll flourish, flipped horizontally to face the text */}
          <svg className="w-24 h-8 text-[#0F7ECB] fill-none stroke-current shrink-0 -mr-2 -ml-1 transform -scale-x-100" viewBox="0 0 80 30" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M 5,15 C 18,15 22,6 28,6 C 35,6 39,14 37,20 C 35,25 30,28 34,28 C 39,28 43,20 42,15 C 40,9 47,6 53,10 C 58,14 55,24 49,24 C 45,24 45,20 47,17" />
            <path d="M 12,18 C 20,18 24,25 28,25 C 32,25 35,21 33,17" opacity="0.6" strokeWidth="1" />
            <circle cx="28" cy="6" r="1.75" className="fill-[#0F7ECB] stroke-none" />
            <circle cx="42" cy="15" r="1.5" className="fill-[#0F7ECB] stroke-none" />
            <circle cx="53" cy="10" r="1.5" className="fill-[#0F7ECB] stroke-none" />
            <path d="M 22,12 Q 27,6 32,12" strokeWidth="0.75" opacity="0.7" />
            <path d="M 39,18 Q 44,24 49,18" strokeWidth="0.75" opacity="0.7" />
            <circle cx="60" cy="15" r="1" className="fill-[#0F7ECB] stroke-none" />
            <polygon points="66,15 70,11 74,15 70,19" className="fill-[#0F7ECB] stroke-none" />
          </svg>
          <div className="flex-grow flex flex-col gap-[3px] self-center">
            <div className="h-px bg-[#0F7ECB]/30 w-full"></div>
            <div className="h-[2.5px] bg-[#0F7ECB] w-full shadow-[0_1px_2px_rgba(15,126,203,0.15)]"></div>
            <div className="h-px bg-[#0F7ECB]/30 w-full"></div>
          </div>
        </div>
      </div>

      {/* 
        ========================================================
        MAIN SPLIT GRID LAYOUT (Sticky Editorial Sidebar + Content)
        ========================================================
      */}
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-24 pb-16 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* LEFT COLUMN: Sticky Editorial Sidebar */}
          <aside 
            className="lg:col-span-3 lg:sticky lg:top-24 flex flex-col gap-8 self-start z-30 text-left bg-white p-6 rounded-3xl border-[3px] border-[#0F7ECB] shadow-2xl transition-all duration-300"
            style={{ filter: 'url(#premium-3d-border)' }}
          >
            
            {/* Magazine Promo Container */}
            <div className="space-y-4">
              <span className="inline-block bg-[#BCCA4B] text-slate-900 font-bold uppercase tracking-wider text-[10px] px-3 py-1 rounded-full w-fit">
                The June 2026 Issue is Live!
              </span>
              <h2 className="font-serif font-black text-xl text-slate-900 leading-tight">
                Get The Retirement Institute Digital Magazine Free
              </h2>
              <p className="text-slate-500 text-xs leading-relaxed font-medium">
                Join 15,000+ seniors reading objective, ad-free advice on Medicare, taxes, and lifestyle.
              </p>
              
              {!isSubscribed ? (
                <form onSubmit={handleSubscribeSubmit} className="space-y-2 pt-2">
                  <input
                    type="email"
                    required
                    placeholder="Your email address"
                    value={subEmail}
                    onChange={(e) => setSubEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl text-xs font-sans text-slate-900 bg-slate-50 border border-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F7ECB] focus:bg-white transition-all"
                  />
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-2.5 rounded-xl font-sans text-xs font-black uppercase tracking-wider text-slate-900 transition-all duration-200 cursor-pointer flex items-center justify-center whitespace-nowrap active:scale-95 disabled:opacity-50"
                    style={{
                      background: 'linear-gradient(to bottom, #d4e04e, #BCCA4B)',
                      boxShadow: '0 4px 12px rgba(188,202,75,0.25), inset 0 1px 0 rgba(255,255,255,0.4)',
                    }}
                  >
                    {isSubmitting ? "Subscribing..." : "Subscribe Free"}
                  </button>
                </form>
              ) : (
                <div className="space-y-2 animate-fade-in py-3 bg-emerald-50/50 border border-emerald-100 p-4 rounded-2xl">
                  <span className="inline-flex items-center space-x-1.5 text-emerald-800 text-[9px] font-bold font-mono px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-100">
                    <span>✓ SECURED</span>
                  </span>
                  <h3 className="font-serif font-bold text-sm text-slate-900">
                    Access Link Sent!
                  </h3>
                  <p className="text-slate-500 text-[11px] leading-relaxed">
                    Check your inbox at <span className="font-semibold text-slate-800">{subEmail}</span>.
                  </p>
                </div>
              )}
            </div>

            <div className="h-px bg-slate-100 w-full" />

            {/* Vertical Editorial Topics List */}
            <div className="space-y-4">
              <h3 className="text-slate-400 font-bold text-[10px] tracking-widest uppercase">
                Explore Topics
              </h3>
              <nav className="flex flex-col gap-2.5">
                {[
                  { title: 'Medicare & Health', desc: 'Parts A, B, C, D & Supplements', id: 'medicare', icon: <Stethoscope className="w-4 h-4 text-[#0F7ECB]" /> },
                  { title: 'Annuities & Income', desc: 'Secure lifetime pension alternatives', id: 'annuities', icon: <TrendingUp className="w-4 h-4 text-[#4CAF50]" /> },
                  { title: 'Trust & Legacy', desc: 'Keep your estate out of probate', id: 'trust', icon: <Landmark className="w-4 h-4 text-[#E63946]" /> },
                  { title: 'Tax Efficiency', desc: 'Minimize your retirement tax burden', id: 'taxes', icon: <Percent className="w-4 h-4 text-[#8A2BE2]" /> },
                  { title: 'Digital Magazine', desc: 'Ad-free issues & print delivery', id: 'magazine', icon: <BookOpen className="w-4 h-4 text-[#FF8C00]" /> },
                ].map((topic) => (
                  <button
                    key={topic.id}
                    onClick={() => {
                      if (onNavigateToTopic) {
                        onNavigateToTopic(topic.id);
                      } else {
                        onSelectTopic('The Retirement Institute', topic.title);
                      }
                    }}
                    className="w-full flex items-start gap-3.5 p-3 rounded-2xl border border-transparent hover:border-slate-200/60 hover:bg-slate-50 transition-all duration-300 text-left group cursor-pointer"
                  >
                    <div className="p-2 rounded-xl bg-slate-50 group-hover:bg-white border border-slate-100 group-hover:shadow-3xs transition-all shrink-0">
                      {topic.icon}
                    </div>
                    <div className="space-y-0.5 pt-0.5">
                      <span className="text-xs font-bold text-slate-800 group-hover:text-[#0F7ECB] transition-colors block leading-tight">
                        {topic.title}
                      </span>
                      <span className="text-[10px] text-slate-400 font-medium block leading-snug">
                        {topic.desc}
                      </span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-350 ml-auto self-center opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* RIGHT COLUMN: Home Page Main Content Area */}
          <div className="lg:col-span-9 flex flex-col gap-16">
                    {/* ADVERTISEMENT SPOT */}
            <div className="w-full">
              <a 
                href="https://wealthxcelerate.com/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="block w-full group relative overflow-hidden rounded-2xl border transition-all duration-300 hover:shadow-lg"
                style={{
                  background: 'linear-gradient(135deg, #0F7ECB 0%, #085285 100%)',
                  borderColor: 'rgba(255,255,255,0.08)'
                }}
              >
                <span className="absolute top-2 left-2 z-10 bg-white/10 backdrop-blur-md text-white/90 text-[8px] font-bold tracking-widest uppercase px-2 py-0.5 rounded border border-white/5">
                  Advertisement
                </span>
                
                <div className="w-full min-h-[100px] md:min-h-[110px] py-4 px-6 md:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
                  {/* Left Side: Logo */}
                  <div className="h-12 md:h-14 flex items-center justify-center shrink-0">
                    <img 
                      src={wealthXLogo} 
                      alt="WealthXcelerate Logo" 
                      className="max-h-full max-w-full object-contain group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                  
                  {/* Middle: Slogan */}
                  <div className="text-center md:text-left flex-grow md:ml-6 space-y-0.5 max-w-xl">
                    <p className="text-white text-sm md:text-base font-bold tracking-tight">
                      A Complete Financial Blueprint for Wealth, Protection & Legacy
                    </p>
                    <p className="text-sky-200/90 text-[11px] font-medium font-sans uppercase tracking-wider">
                      Led by Ray Lewis & Dennis Postema
                    </p>
                  </div>
                  
                  {/* Right Side: CTA Button */}
                  <div className="shrink-0">
                    <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-white text-[#0F7ECB] font-sans text-xs font-black uppercase tracking-wider rounded-xl transition-all duration-200 group-hover:bg-[#EAF3FA] shadow-md">
                      <span>Explore Blueprint</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </a>
            </div>

            {/* SECTION 2: FEATURED INSIGHT */}
            <div className="w-full">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                
                {/* Card 1: Featured Insight (spans 9 columns of this inner grid) */}
                <div className="lg:col-span-9 relative">
                  <div 
                     className="absolute inset-0 rounded-3xl bg-white pointer-events-none"
                     style={{ filter: 'url(#premium-3d-border)' }}
                  />
                  <div className="relative rounded-3xl overflow-hidden z-10 h-full">
                    <div className="grid grid-cols-1 lg:grid-cols-9 items-stretch h-full">
                      
                      {/* Left: Article Info */}
                      <div className="lg:col-span-4 p-8 lg:p-10 flex flex-col justify-center">
                        <span className="text-[#4CAF50] font-bold text-[10px] tracking-widest uppercase mb-4 block">Featured Insight</span>
                        <h2 className="text-2xl lg:text-3xl font-serif font-black text-slate-900 leading-tight mb-4">
                          {featuredArticle?.title || featuredTopic.title}
                        </h2>
                        <p className="text-slate-600 text-sm leading-relaxed mb-6">
                          {featuredArticle?.excerpt || featuredTopic.description}
                        </p>
                        <button 
                          onClick={() => onNavigateToTopic && onNavigateToTopic('articles', featuredTopic.id)}
                          className="text-slate-900 font-bold text-sm hover:text-[#0F7ECB] flex items-center gap-2 mt-auto w-fit transition-colors"
                        >
                          Read Full Article <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Right: Image with diagonal clip path */}
                      <div 
                        className="lg:col-span-5 relative h-64 lg:h-auto overflow-hidden cursor-pointer group"
                        onClick={() => onNavigateToTopic && onNavigateToTopic('articles', featuredTopic.id)}
                      >
                        <div 
                          className="absolute inset-0 bg-slate-200"
                          style={{ clipPath: 'polygon(15% 0, 100% 0, 100% 100%, 0% 100%)' }}
                        >
                          <img 
                            src={featuredArticle?.imageUrl} 
                            alt={featuredArticle?.title || featuredTopic.title} 
                            onError={(e) => {
                              e.currentTarget.onerror = null;
                              e.currentTarget.src = '/images/medicare-part-b-2026.png';
                            }}
                            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                          />
                        </div>
                      </div>

                    </div>
                  </div>
                </div>

                {/* Card 2: Trending Now (spans 3 columns of this inner grid) */}
                <div className="lg:col-span-3 relative min-h-[380px]">
                  <div 
                     className="absolute inset-0 rounded-3xl bg-slate-50 pointer-events-none"
                     style={{ filter: 'url(#premium-3d-border)' }}
                  />
                  <div className="relative rounded-3xl overflow-hidden z-10 h-full p-8 flex flex-col justify-between">
                    <div>
                      <h3 className="text-slate-900 font-bold text-[10px] uppercase tracking-widest mb-6">Trending Now</h3>
                      
                      <div 
                        className="relative h-[260px] overflow-hidden"
                        style={{
                          maskImage: 'linear-gradient(to bottom, transparent 0%, black 5%, black 95%, transparent 100%)',
                          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 5%, black 95%, transparent 100%)'
                        }}
                      >
                        <div className="animate-marquee-up flex flex-col gap-6 pb-6">
                          {trendingTopics.map((topic, idx) => (
                            <div 
                              key={`${topic.id}-1`} 
                              className="flex gap-3 group cursor-pointer items-center pr-2" 
                              onClick={() => onNavigateToTopic && onNavigateToTopic('articles', topic.topic)}
                            >
                              <span className="text-xl font-bold text-[#4CAF50] font-serif w-6 shrink-0 text-center">
                                {(idx + 1).toString().padStart(2, '0')}
                              </span>
                              {topic.imageUrl && (
                                <div className="w-16 h-12 shrink-0 rounded-lg overflow-hidden bg-slate-200 border border-slate-200/60 shadow-3xs">
                                  <img 
                                    src={topic.imageUrl} 
                                    alt={topic.title} 
                                    onError={(e) => {
                                      e.currentTarget.onerror = null;
                                      e.currentTarget.src = '/images/cola-2026-update.png';
                                    }}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                  />
                                </div>
                              )}
                              <p className="text-slate-800 text-xs font-semibold leading-snug group-hover:text-[#0F7ECB] transition-colors flex-1 line-clamp-2">
                                {topic.title}
                              </p>
                            </div>
                          ))}
                          {trendingTopics.map((topic, idx) => (
                            <div 
                              key={`${topic.id}-2`} 
                              className="flex gap-3 group cursor-pointer items-center pr-2" 
                              onClick={() => onNavigateToTopic && onNavigateToTopic('articles', topic.topic)}
                            >
                              <span className="text-xl font-bold text-[#4CAF50] font-serif w-6 shrink-0 text-center">
                                {(idx + 1).toString().padStart(2, '0')}
                              </span>
                              {topic.imageUrl && (
                                <div className="w-16 h-12 shrink-0 rounded-lg overflow-hidden bg-slate-200 border border-slate-200/60 shadow-3xs">
                                  <img 
                                    src={topic.imageUrl} 
                                    alt={topic.title} 
                                    onError={(e) => {
                                      e.currentTarget.onerror = null;
                                      e.currentTarget.src = '/images/cola-2026-update.png';
                                    }}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                  />
                                </div>
                              )}
                              <p className="text-slate-800 text-xs font-semibold leading-snug group-hover:text-[#0F7ECB] transition-colors flex-1 line-clamp-2">
                                {topic.title}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="pt-4 border-t border-slate-200 mt-2">
                      <button 
                        onClick={() => onNavigateToTopic && onNavigateToTopic('articles')}
                        className="text-slate-900 font-bold text-xs hover:text-[#0F7ECB] flex items-center gap-2"
                      >
                        View All Articles <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* SECTION 3: TOOLS & RESOURCES */}
            <div className="w-full">
              <div className="flex flex-col xl:flex-row gap-6">
                
                {/* Left Dark Box with 3D Bevel */}
                <div className="xl:w-[280px] shrink-0 relative flex flex-col justify-center min-h-[300px] rounded-3xl overflow-hidden">
                  <div 
                     className="absolute inset-0 rounded-3xl bg-[#0F7ECB] pointer-events-none"
                     style={{ filter: 'url(#premium-3d-border)' }}
                  />
                  <div className="relative p-6 lg:p-8 z-10 flex flex-col justify-center h-full text-left">
                    <span className="text-[#4CAF50] font-bold text-[10px] tracking-widest uppercase mb-3 block">Tools & Resources</span>
                    <h2 className="text-2xl font-serif font-black text-white leading-tight mb-3">
                      Plan smarter with the right tools.
                    </h2>
                    <p className="text-white/80 text-xs leading-relaxed mb-6 font-medium">
                      Our free calculators and resources help you compare options, model scenarios, and make informed decisions.
                    </p>
                    <div className="flex flex-col sm:flex-row xl:flex-col gap-2.5">
                      <button 
                        onClick={() => onNavigateToTopic && onNavigateToTopic('planning-tools')}
                        className="px-5 py-2.5 bg-white text-[#0F7ECB] hover:bg-[#EAF3FA] font-bold text-xs rounded-lg flex items-center justify-center gap-2 transition-all w-fit cursor-pointer active:scale-95 duration-200 shadow-sm"
                      >
                        View All Tools <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* 4 Cards Grid - 2 above and 2 below */}
                <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {[
                    { title: 'Retirement Income Calculator', icon: <TrendingUp className="w-6 h-6 text-[#4CAF50]" />, desc: 'See how your assets and income sources can sustain your retirement.', action: 'Use Calculator', id: 'retirement' },
                    { title: 'RMD Calculator', icon: <Calculator className="w-6 h-6 text-[#4CAF50]" />, desc: 'Calculate your required minimum distributions with ease.', action: 'Use Calculator', id: 'rmd' },
                    { title: 'Medicare Plan Finder', icon: <ShieldCheck className="w-6 h-6 text-[#4CAF50]" />, desc: 'Compare plans in your area and find the right coverage.', action: 'Get Started', id: 'medicare' },
                    { title: 'Annuity Calculator', icon: <Percent className="w-6 h-6 text-[#4CAF50]" />, desc: 'Estimate potential income from annuities based on your goals.', action: 'Use Calculator', id: 'annuity' },
                  ].map((tool, idx) => (
                    <div 
                      key={idx} 
                      onClick={() => onNavigateToTopic && onNavigateToTopic('planning-tools', tool.id)}
                      className="relative group cursor-pointer hover:-translate-y-2 transition-transform duration-500 flex flex-col rounded-3xl overflow-hidden min-h-[200px]"
                    >
                      <div 
                         className="absolute inset-0 rounded-3xl bg-white pointer-events-none"
                         style={{ filter: 'url(#premium-3d-border)' }}
                      />
                      <div className="relative z-10 p-6 flex flex-col justify-between h-full flex-1 text-left">
                        <div>
                          <div className="mb-3">{tool.icon}</div>
                          <h4 className="text-sm font-bold text-slate-900 mb-1.5 leading-snug">{tool.title}</h4>
                          <p className="text-slate-500 text-[11px] leading-relaxed mb-4">{tool.desc}</p>
                        </div>
                        <span className="text-[#4CAF50] font-bold text-[9px] tracking-wider uppercase flex items-center gap-2 group-hover:text-[#43a047] transition-colors mt-auto">
                          {tool.action} <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            </div>

            {/* SECTION 4 & 5: MAGAZINE FEATURE & MOST READS */}
            <div className="w-full">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                
                {/* Left Column (spans 8 columns of this inner grid) */}
                <div className="lg:col-span-8 lg:sticky lg:top-24 flex flex-col gap-8 text-left self-start">
                  
                  {/* Left Image: Magazine Lifestyle Visual */}
                  <div className="flex flex-col text-left">
                    <span className="text-[#4CAF50] font-bold text-[10px] tracking-widest uppercase mb-3 block">Featured Publication</span>
                    <img 
                      src={retireRichCover} 
                      alt="Retire Rich - Book by Dennis M. Postema" 
                      className="w-full h-[450px] object-contain rounded-2xl border border-slate-250/50 shadow-md mb-4 bg-slate-50 p-6"
                      style={{ filter: 'url(#premium-3d-border-thin)' }}
                    />
                    <h3 className="font-serif font-black text-xl lg:text-2xl text-slate-900 leading-tight mb-2">Retire Rich: Shattering the Myths of Traditional Retirement Planning</h3>
                    <p className="text-slate-655 text-xs leading-relaxed font-sans font-medium">
                      What if retirement didn’t mean running out of money, fearing market crashes, or handing half your life’s work to the IRS?<br /><br />
                      What if it meant freedom, control, and a legacy that outlives you?<br /><br />
                      In <em>Retire Rich</em>, financial strategist Dennis M. Postema, RFC, shatters the myths of traditional retirement planning and reveals a radically different path—one used quietly by the wealthy for decades but rarely taught to everyday families. With a powerful foreword by NFL Hall of Famer Ray Lewis, this book is more than a financial guide—it’s a call to transformation.<br /><br />
                      Blending financial strategy with faith, <em>Retire Rich</em> isn’t about getting rich quick. It’s about building a system that works as hard for you as you’ve worked for it—one that brings peace of mind today and purpose for generations to come.
                    </p>
                  </div>

                  {/* Middle Content: Books List */}
                  <div className="flex flex-col pt-6 border-t border-slate-200">
                    <span className="text-[#4CAF50] font-bold text-[10px] tracking-widest uppercase mb-3 block">Recommended Reading</span>
                    <h3 className="text-lg font-serif font-black text-slate-900 leading-tight mb-4 border-b border-slate-200 pb-2">Most Read Books</h3>

                    {(() => {
                      const booksList = [
                        {
                          id: 'cost-of-goodbye',
                          title: 'The Cost of Goodbye',
                          author: 'Dennis M. Postema',
                          genre: 'Financial Planning',
                        },
                        {
                          id: 'medicare-now',
                          title: 'Medicare Now!',
                          author: 'Dennis M. Postema',
                          genre: 'Medicare',
                        },
                        {
                          id: 'financing-your-life',
                          title: 'Financing Your Life',
                          author: 'Dennis M. Postema',
                          genre: 'Personal Finance',
                        },
                        {
                          id: 'alzheimers-legacy-guide',
                          title: "Alzheimer's Legacy Guide",
                          author: 'Dennis M. Postema',
                          genre: 'Estate Planning',
                        },
                        {
                          id: 'avoiding-legacy-nightmare',
                          title: 'Avoiding a Legacy Nightmare',
                          author: 'Dennis M. Postema',
                          genre: 'Estate Planning',
                        },
                        {
                          id: 'physicians-money-for-life',
                          title: 'Physicians: Money for Life',
                          author: 'Dennis M. Postema',
                          genre: 'Retirement Planning',
                        },
                      ];
                      return (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-1">
                          {booksList.map((book, idx) => (
                            <div
                              key={book.id}
                              onClick={() => onNavigateToTopic && onNavigateToTopic('magazine')}
                              className="py-2.5 flex gap-3.5 items-start group cursor-pointer border-b border-slate-100 last:border-0 md:last:border-b"
                            >
                              <span className="text-base font-serif font-black text-slate-300 group-hover:text-[#4CAF50] transition-colors w-5 shrink-0 text-center">
                                {(idx + 1).toString().padStart(2, '0')}
                              </span>
                              <div className="flex-1">
                                <span className="text-[9px] text-[#4CAF50] font-bold uppercase tracking-wider block mb-0.5">
                                  {book.author} • {book.genre}
                                </span>
                                <p className="text-slate-800 text-xs font-bold leading-snug group-hover:text-[#0F7ECB] transition-colors line-clamp-2">
                                  {book.title}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      );
                    })()}

                    <button
                      onClick={() => onNavigateToTopic && onNavigateToTopic('magazine')}
                      className="text-slate-900 font-bold text-xs hover:text-[#0F7ECB] flex items-center gap-2 mt-4 transition-colors w-fit border-t border-slate-200 pt-3 w-full justify-start cursor-pointer"
                    >
                      Browse All Books <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>

                </div>

                {/* Right Column: Scrollable Magazine + Categories (spans 4 columns of this inner grid) */}
                <div className="lg:col-span-4 flex flex-col gap-8">
                  
                  {/* Magazine Cover and Subscribe */}
                  <div className="flex flex-col text-left">
                    <span className="text-[#4CAF50] font-bold text-[9px] tracking-widest uppercase mb-3 block">June 2026 Issue</span>
                    
                    <div className="flex flex-col items-center p-6 bg-slate-50 border border-slate-200/60 rounded-3xl mb-4">
                      <div className="w-full max-w-[280px] aspect-[3/4] rounded-xl overflow-hidden shadow-lg border border-slate-200/50 mb-4 bg-white transition-transform duration-500 hover:scale-[1.02]">
                        <img 
                          src={magazineCoverJune} 
                          alt="The Retirement Institute Magazine Cover - June 2026" 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <h4 className="font-serif font-black text-lg text-slate-900 leading-tight mb-1 text-center">
                        The Retirement Institute
                      </h4>
                      <p className="text-slate-550 text-xs font-medium text-center leading-relaxed">
                        Subscribe to receive each digital issue free of ads, products, or sales pitches.
                      </p>
                    </div>

                    <div className="w-full">
                      {!isRightSubscribed ? (
                        <form onSubmit={handleRightSubscribe} className="space-y-2">
                          <input
                            type="email"
                            required
                            placeholder="Your email address"
                            value={rightSubEmail}
                            onChange={(e) => setRightSubEmail(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg text-xs font-sans text-slate-900 bg-white border border-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#4CAF50] transition-all"
                          />
                          <button
                            type="submit"
                            disabled={isRightSubmitting}
                            className="w-full py-2 rounded-lg font-sans text-[10px] font-black uppercase tracking-wider text-slate-900 transition-all duration-200 cursor-pointer flex items-center justify-center bg-gradient-to-b from-[#d4e04e] to-[#BCCA4B] hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 shadow-sm"
                            style={{
                              boxShadow: '0 4px 12px rgba(188,202,75,0.2), inset 0 1px 0 rgba(255,255,255,0.4)'
                            }}
                          >
                            {isRightSubmitting ? "Subscribing..." : "Subscribe Free"}
                          </button>
                        </form>
                      ) : (
                        <div className="text-center py-3 bg-emerald-50/50 border border-emerald-100 rounded-xl animate-fade-in">
                          <span className="text-emerald-700 text-[9px] font-bold font-mono px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-100 inline-block mb-1">
                            ✓ SUBSCRIPTION SECURED
                          </span>
                          <p className="text-slate-655 text-xs font-medium">We sent your digital access link!</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Market & Tax Updates */}
                  <div className="flex flex-col text-left">
                    <span className="text-[#4CAF50] font-bold text-[9px] tracking-widest uppercase mb-2 block">Market & Tax Updates</span>
                    <h4 className="font-serif font-black text-sm text-slate-900 leading-tight mb-3 border-b border-slate-200 pb-1.5">
                      Latest Updates
                    </h4>
                    <div className="space-y-4">
                      {marketUpdates.map((update) => (
                        <div key={update.id} className="flex gap-3.5 group cursor-pointer" onClick={() => onSelectTopic('The Retirement Institute', update.title)}>
                          <div className="w-16 h-12 shrink-0 rounded-lg overflow-hidden bg-slate-100 relative border border-slate-200/50">
                            <img 
                              src={update.imageUrl} 
                              alt={update.title} 
                              onError={(e) => {
                                e.currentTarget.onerror = null;
                                e.currentTarget.src = '/images/cola-2026-update.png';
                              }}
                              className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                            />
                          </div>
                          <div className="flex flex-col justify-center">
                            <h5 className="font-bold text-xs text-slate-900 leading-snug group-hover:text-[#0F7ECB] transition-colors line-clamp-2">
                              {update.title}
                            </h5>
                            <span className="text-[#4CAF50] font-bold text-[8.5px] uppercase flex items-center gap-1 group-hover:underline tracking-wider mt-1">
                              Read Update <ArrowRight className="w-2 h-2" />
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Categories */}
                  <div className="flex flex-col text-left">
                    <span className="text-[#4CAF50] font-bold text-[9px] tracking-widest uppercase mb-2 block">Magazine Columns</span>
                    <h4 className="font-serif font-black text-sm text-slate-900 leading-tight mb-3 border-b border-slate-200 pb-1.5">
                      Browse Departments
                    </h4>
                    <div className="flex flex-col gap-0.5">
                      {[
                        { name: 'Medicare & Health', id: 'medicare', count: 'Monthly Column', color: 'text-[#0F7ECB]' },
                        { name: 'Annuities & Income', id: 'annuities', count: 'Featured Column', color: 'text-[#4CAF50]' },
                        { name: 'Trusts & Estate', id: 'trust', count: 'Special Feature', color: 'text-[#E63946]' },
                        { name: 'Tax Efficiency', id: 'taxes', count: 'Regular Section', color: 'text-[#8A2BE2]' },
                        { name: 'Retirement Lifestyle', id: 'articles', count: 'Monthly Column', color: 'text-[#FF8C00]' },
                      ].map((cat) => (
                        <div 
                          key={cat.id}
                          onClick={() => onNavigateToTopic && onNavigateToTopic(cat.id)}
                          className="flex items-center justify-between py-2 border-b border-slate-100 hover:bg-slate-50/50 px-2 rounded-lg transition-all duration-200 group/item cursor-pointer"
                        >
                          <div className="flex items-center gap-2.5">
                            <div className={`w-1.5 h-1.5 rounded-full bg-current ${cat.color}`} />
                            <span className="text-slate-800 text-xs font-bold group-hover/item:text-[#0F7ECB] transition-colors">{cat.name}</span>
                          </div>
                          <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider group-hover/item:text-slate-600">{cat.count}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Sidebar Advertisement */}
                  <div className="flex flex-col text-left mt-2">
                    <span className="text-slate-400 text-[9px] font-bold tracking-widest uppercase mb-2 block text-center">Advertisement</span>
                    <button 
                      onClick={() => onSelectTopic('The Retirement Institute', 'Become a TRI Certified Coach')}
                      className="w-full text-center group relative overflow-hidden rounded-2xl bg-white border border-slate-200 hover:border-[#0F7ECB]/30 hover:shadow-lg transition-all duration-300 p-6 flex flex-col items-center justify-center min-h-[240px] cursor-pointer"
                    >
                      <img 
                        src={treiLogo} 
                        alt="TRI Certified Coach Logo" 
                        className="max-h-[70px] max-w-full object-contain group-hover:scale-[1.03] transition-transform duration-500 mb-4"
                      />
                      <span className="text-[#0F7ECB] text-[11px] font-extrabold uppercase tracking-widest">
                        TRI Certified Coach
                      </span>
                      <p className="text-[12px] text-slate-850 font-bold mt-2 leading-snug">
                        Come and Join the Movement
                      </p>
                      <p className="text-[10px] text-slate-500 font-semibold mt-1.5 leading-relaxed">
                        Become a certified retirement advocate. Empower seniors and grow your practice.
                      </p>
                      <span className="mt-4 px-4 py-1.5 bg-[#0F7ECB] text-white text-[10px] font-black uppercase tracking-wider rounded-lg group-hover:bg-[#0d6aab] transition-colors">
                        Apply Now
                      </span>
                    </button>
                  </div>

                </div>

              </div>
            </div>

          </div>

        </div>
      </div>

      {/* 
        ========================================================
        SECTION 6: FLOATING GREEN BANNER
        ========================================================
      */}
      <section className="relative z-20 px-4 sm:px-6 lg:px-12 xl:px-24 -mb-20">
        <div 
          className="max-w-[1400px] mx-auto bg-[#4CAF50] rounded-3xl p-5 lg:py-6 lg:px-8 flex flex-col xl:flex-row items-center justify-between gap-6 shadow-2xl"
          style={{ filter: 'url(#premium-3d-border-neutral)' }}
        >
          
          {/* Left: Text */}
          <div className="flex items-center gap-4 flex-1">
            <div className="hidden sm:flex w-12 h-12 rounded-xl border-2 border-white/30 items-center justify-center shrink-0">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <h3 className="text-white font-serif font-black text-xl lg:text-2xl mb-0.5">Stay informed. Stay confident.</h3>
              <p className="text-white/90 text-xs font-medium">Get our weekly insights, market updates, and retirement tips.</p>
            </div>
          </div>

          {/* Center: Form */}
          <div className="flex-1 w-full xl:w-auto">
            {!isHeroSubscribed ? (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 w-full max-w-lg mx-auto xl:mx-0">
                <input
                  type="email"
                  required
                  value={heroEmail}
                  onChange={(e) => setHeroEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 px-4 py-2.5 rounded-xl border border-white/20 bg-white/10 text-white placeholder-white/60 focus:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/50 text-sm"
                />
                <button
                  type="submit"
                  disabled={isHeroSubmitting}
                  className="px-6 py-2.5 bg-[#0F7ECB] hover:bg-[#0d6aab] text-white font-bold text-xs rounded-xl transition-all shadow-md hover:shadow-lg whitespace-nowrap"
                >
                  {isHeroSubmitting ? 'Sending...' : 'Subscribe'}
                </button>
              </form>
            ) : (
              <div className="bg-white/10 border border-white/20 p-4 rounded-xl flex items-center justify-center gap-3 w-full max-w-lg">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shrink-0">
                  <span className="text-[#4CAF50] font-bold text-sm">✓</span>
                </div>
                <p className="text-sm font-bold text-white">You're on the list! Check your inbox.</p>
              </div>
            )}
          </div>

          {/* Right: Social Proof */}
          <div className="flex items-center gap-4 flex-1 justify-end">
            <div className="text-right hidden sm:block">
              <p className="text-white font-bold text-xs sm:text-sm leading-snug max-w-[200px] sm:max-w-none">
                Join 25,000+ retirees who trust our education every week.
              </p>
            </div>
            <div className="flex items-center gap-3 bg-white/10 p-2 pr-4 rounded-full border border-white/20">
              <div className="flex -space-x-3">
                <div className="w-10 h-10 rounded-full border-2 border-[#4CAF50] bg-slate-200 overflow-hidden"><img src="https://i.pravatar.cc/100?img=68" alt="user" /></div>
                <div className="w-10 h-10 rounded-full border-2 border-[#4CAF50] bg-slate-200 overflow-hidden"><img src="https://i.pravatar.cc/100?img=47" alt="user" /></div>
                <div className="w-10 h-10 rounded-full border-2 border-[#4CAF50] bg-slate-200 overflow-hidden"><img src="https://i.pravatar.cc/100?img=44" alt="user" /></div>
                <div className="w-10 h-10 rounded-full border-2 border-[#4CAF50] bg-slate-200 overflow-hidden"><img src="https://i.pravatar.cc/100?img=32" alt="user" /></div>
              </div>
              <span className="text-white font-black text-sm tracking-wide">25K+</span>
            </div>
          </div>

        </div>
      </section>

      {/* 
        ========================================================
        SECTION 7: TRUST FOOTER (TRANSPARENT LIME GLASS)
        ========================================================
      */}
      <section 
        className="backdrop-blur-md border-t border-[#C5D24C]/30 pt-32 pb-16 px-4 sm:px-6 lg:px-12 xl:px-24 relative z-10"
        style={{
          backgroundColor: 'rgba(197, 210, 76, 0.4)',
          backgroundImage: 'radial-gradient(rgba(16, 128, 197, 0.2) 1.5px, transparent 1.5px)',
          backgroundSize: '24px 24px'
        }}
      >
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-8 lg:gap-12">
          
          <div className="flex gap-4 items-start text-left">
            <div className="w-12 h-12 shrink-0 flex items-center justify-center border border-white/40 rounded-xl bg-white/40 shadow-3xs">
              <BookOpen className="w-6 h-6 text-[#0F7ECB]" />
            </div>
            <div>
              <h4 className="text-slate-900 font-bold text-base mb-1">Independent Education</h4>
              <p className="text-slate-700 text-xs leading-relaxed font-medium">Unbiased information to help you make informed decisions.</p>
            </div>
          </div>

          <div className="flex gap-4 items-start text-left">
            <div className="w-12 h-12 shrink-0 flex items-center justify-center border border-white/40 rounded-xl bg-white/40 shadow-3xs">
              <Users className="w-6 h-6 text-[#0F7ECB]" />
            </div>
            <div>
              <h4 className="text-slate-900 font-bold text-base mb-1">Trusted by Thousands</h4>
              <p className="text-slate-700 text-xs leading-relaxed font-medium">Join more than 25,000 retirees who rely on our expert guidance.</p>
            </div>
          </div>

          <div className="flex gap-4 items-start text-left">
            <div className="w-12 h-12 shrink-0 flex items-center justify-center border border-white/40 rounded-xl bg-white/40 shadow-3xs">
              <ShieldCheck className="w-6 h-6 text-[#0F7ECB]" />
            </div>
            <div>
              <h4 className="text-slate-900 font-bold text-base mb-1">Focused on Your Future</h4>
              <p className="text-slate-700 text-xs leading-relaxed font-medium">Resources and tools designed to help you plan, protect, and prosper.</p>
            </div>
          </div>

          <div className="flex gap-4 items-start text-left">
            <div className="w-12 h-12 shrink-0 flex items-center justify-center border border-white/40 rounded-xl bg-white/40 shadow-3xs">
              <Headphones className="w-6 h-6 text-[#0F7ECB]" />
            </div>
            <div>
              <h4 className="text-slate-900 font-bold text-base mb-1">Always Here to Help</h4>
              <p className="text-slate-700 text-xs leading-relaxed font-medium">Our team is ready to support your journey with clarity and care.</p>
            </div>
          </div>

        </div>
      </section>
      
      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        @keyframes marquee-up-scroll {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(-50%);
          }
        }
        .animate-marquee-up {
          animation: marquee-up-scroll 45s linear infinite;
        }
        .animate-marquee-up:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}
