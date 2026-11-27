import { Helmet } from 'react-helmet-async';
import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Award, 
  BookOpen, 
  CheckCircle, 
  Heart, 
  Mail, 
  Phone, 
  ArrowRight,
  ShieldCheck,
  Star,
  Users
} from 'lucide-react';
import dennisPhoto from '../../Untitled design.png';


interface AboutPortalProps {
  onSelectTopic: (brandName: string, topicName: string) => void;
}

export default function AboutPortal({ onSelectTopic }: AboutPortalProps) {
  return (
    <div className="font-sans space-y-0 w-full pt-4">
      <Helmet>
        <title>About Dennis M. Postema | The Retirement Institute</title>
        <meta name="description" content="Background on the RFC®, bestselling author, and founder of The Retirement Institute." />
        <link rel="canonical" href="https://theretirementinstitute.org/about" />
        <script type="application/ld+json">
          {JSON.stringify({"@context":"https://schema.org","@type":"WebPage","name":"About Dennis M. Postema","description":"Background on the RFC®, bestselling author, and founder of The Retirement Institute.","url":"https://theretirementinstitute.org/about"})}
        </script>
      </Helmet>
      
      {/* ══════════════════════════════════════════════
          FOUNDER PROFILE SUMMARY
      ══════════════════════════════════════════════ */}
      <section className="mb-24 text-left">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-start">
          
          {/* Left: Bio Details */}
          <div className="lg:col-span-6 space-y-6 lg:pt-8">
            <span className="inline-flex items-center gap-2 font-mono text-[10px] bg-[#048BD4]/10 text-[#048BD4] border border-[#048BD4]/20 px-4 py-1.5 rounded-full uppercase tracking-widest font-extrabold">
              <Users className="h-3.5 w-3.5" /> Leadership & Vision
            </span>
            <h1 className="font-serif font-black text-4xl md:text-5xl text-slate-900 tracking-tight leading-none">
              Meet Dennis M. Postema
            </h1>
            <h3 className="font-sans text-lg font-bold text-[#048BD4] leading-relaxed">
              "Seniors deserve unbiased truths, not high-pressure sales pitches."
            </h3>
            <div className="space-y-4 text-slate-655 text-sm md:text-base leading-relaxed font-sans font-medium">
              <p>
                Dennis is an incredibly successful entrepreneur, #1 bestselling author, coach, speaker, and RFC. After working as a captive agent for a large insurance carrier, he realized he could offer his clients more options, better products, and a more secure future if he went independent. So, at age 23, he did.
              </p>
              <p>
                Today, Dennis' independent agency, Postema Insurance & Investments (PI&I), works with over 90 carriers to ensure all of his clients have access to the best products from the most highly rated carriers. PI&I has over two dozen agents and offices in five locations throughout Ohio, Indiana, and Kentucky. In addition, Dennis' focus on helping clients rather than simply selling products landed him on the cover of <em>Agents Sales Journal (Senior Market Edition)</em> in 2011.
              </p>
              <p>
                In 2009, Dennis Launched Postema Marketing Group (PMG) to help independent agents across the country deliver industry-leading products and services to their clients and build thriving agencies. Combining the same "help rather than sell" approach with one of the product lines in the business has put PMG on a growth trajectory far exceeding Dennis' expectations.
              </p>
              <p>
                Dennis contributes much of his success to his dedication to improving lives and teaching clients, agents, and associates how to find motivation and ascend psychological barriers. His personal experiences with tragedy, life-changing surgeries, and health issues give him a unique perspective on what it means to achieve success and what's actually standing in the way of it. He channels that perspective into educational and motivational books and programs on the topics of finance, perseverance, success, and business.
              </p>
              <p>
                In 2012, he released his first book, <em>Retirement You Can't Outlive</em>, which became a #1 Bestseller on Amazon. The following year he released <em>Avoiding a Legacy Nightmare</em>, another #1 Bestseller. Since then, Dennis has released several other books of which multiple have achieved #1 status. Furthermore, Dennis founded MotivationandSuccess.com, StoriesofPerseverance.org, FinancingYourLife.com, and TheRetirementInstitute.org.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <button 
                onClick={() => onSelectTopic('The Retirement Institute', 'Message from Founder')}
                className="px-6 py-3 rounded-xl font-sans text-xs font-black uppercase tracking-wider text-slate-900 transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 active:scale-95 bg-gradient-to-b from-[#d4e04e] to-[#BCCA4B] shadow-md hover:scale-[1.01]"
              >
                <Mail className="w-4 h-4 text-slate-700" />
                <span>Contact Dennis</span>
                <ArrowRight className="w-4 h-4 text-slate-700" />
              </button>
            </div>
          </div>

          {/* Right: Founder Photo — premium editorial presentation */}
          <div className="lg:col-span-6 lg:sticky lg:top-20 self-start flex justify-center">
            <div className="relative w-full max-w-[540px]">
              {/* Decorative backdrop shape */}
              <div 
                className="absolute -inset-4 rounded-[2.5rem] opacity-60 -z-10"
                style={{
                  background: 'radial-gradient(ellipse at 50% 30%, rgba(4,139,212,0.08) 0%, rgba(188,202,75,0.06) 50%, transparent 80%)',
                }}
              />
              
              {/* Photo container with gradient fade */}
              <div 
                className="relative overflow-hidden rounded-3xl"
                style={{ maxHeight: '640px' }}
              >
                <img 
                  src={dennisPhoto} 
                  alt="Dennis M. Postema - Founder of The Retirement Institute" 
                  className="w-full h-full object-cover object-top drop-shadow-[0_8px_30px_rgba(0,0,0,0.08)]"
                />
                {/* Bottom gradient fade — smoothly blends out the lower portion */}
                <div 
                  className="absolute bottom-0 left-0 right-0 pointer-events-none"
                  style={{
                    height: '45%',
                    background: 'linear-gradient(to bottom, transparent 0%, rgba(255,255,255,0.03) 20%, rgba(255,255,255,0.15) 40%, rgba(255,255,255,0.5) 60%, rgba(255,255,255,0.85) 80%, rgba(255,255,255,1) 100%)',
                  }}
                />
              </div>

              {/* Name & Titles */}
              <div className="mt-5 text-center space-y-1.5">
                <div className="mx-auto w-16 h-0.5 rounded-full bg-gradient-to-r from-[#048BD4] to-[#BCCA4B] opacity-50 mb-3" />
                <h3 className="font-serif font-black text-xl text-slate-900 tracking-tight">
                  Dennis M. Postema
                </h3>
                <p className="font-sans text-xs font-bold text-[#048BD4] uppercase tracking-widest">
                  RFC · Bestselling Author · Speaker
                </p>
                <p className="font-sans text-[11px] font-medium text-slate-400 tracking-wide">
                  Certified Life Coach · Certified Personal Trainer · Health Coach
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ══════════════════════════════════════════════
          FOUNDER PHILSOPHY AND BOOKS
      ══════════════════════════════════════════════ */}
      <section className="mb-24">
        <div className="text-center mb-16 space-y-3">
          <span className="inline-flex items-center gap-2 font-mono text-[10px] bg-[#BCCA4B]/25 text-[#6e7724] border border-[#BCCA4B]/35 px-4 py-1.5 rounded-full uppercase tracking-widest font-extrabold">
            <BookOpen className="h-3.5 w-3.5" /> Educational Mandate
          </span>
          <h2 className="font-serif font-black text-3xl md:text-4xl text-slate-900 tracking-tight">
            Dennis's Core Principles for TRI
          </h2>
          <p className="text-slate-500 text-sm max-w-2xl mx-auto leading-relaxed">
            Every resource, calculator, and print page published by The Retirement Institute follows Dennis's foundational principles.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          {[
            {
              title: '100% Ad-Free Content',
              desc: 'We never accept advertisements or commercial placements from investment banks, insurance carriers, or product sponsors. Our columns are entirely funded by community education grants.',
              icon: <ShieldCheck className="h-6 w-6 text-[#048BD4]" />
            },
            {
              title: 'Absolute Objectivity',
              desc: 'We break down federal laws, Medicare rules, and tax codes directly from official guidelines. If there are liquidity limits or penalty risks, we state them upfront without sugarcoating.',
              icon: <Award className="h-6 w-6 text-[#BCCA4B]" />
            },
            {
              title: 'Empowered Advocacy',
              desc: 'We connect you with vetted, licensed coordinators who act as educators. There are no sales quotas or high-pressure targets—just clear answers to help you make informed decisions.',
              icon: <Heart className="h-6 w-6 text-[#048BD4]" />
            }
          ].map((card, i) => (
            <div 
              key={i} 
              className="skeuo-card-raised p-6 rounded-3xl flex flex-col justify-between space-y-6 hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="h-12 w-12 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center shadow-sm">
                {card.icon}
              </div>
              <div className="space-y-2">
                <h4 className="font-sans font-black text-base text-slate-950 tracking-tight leading-snug">
                  {card.title}
                </h4>
                <p className="text-slate-500 text-xs leading-relaxed font-medium">
                  {card.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          Dennis's Publications / Books
      ══════════════════════════════════════════════ */}
      <section className="mb-12 relative overflow-hidden rounded-3xl py-16 px-8 md:px-14 bg-gradient-to-b from-slate-100 to-slate-50 border border-slate-200 shadow-md">
        <div className="text-center mb-12 space-y-3">
          <span className="inline-flex items-center gap-2 font-mono text-[10px] bg-[#048BD4]/10 text-[#048BD4] border border-[#048BD4]/20 px-4 py-1.5 rounded-full uppercase tracking-widest font-extrabold">
            <Star className="h-3.5 w-3.5" /> PRINTED RESOURCES
          </span>
          <h2 className="font-serif font-black text-3xl md:text-4xl text-slate-900 tracking-tight">
            Authored Guides & Publications
          </h2>
          <p className="text-slate-500 text-sm max-w-2xl mx-auto leading-relaxed">
            Dennis M. Postema has written extensively to help seniors secure their financial futures. Explore his key educational publications:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
          {[
            {
              title: 'Medicare Clarity Guide',
              year: '2026 Edition',
              desc: 'An in-depth handbook clarifying Part A, B, C, and D timelines, IRMAA surcharge brackets, and secondary supplemental gaps.',
            },
            {
              title: 'Probate Avoidance & Trusts',
              year: '2025 Edition',
              desc: 'A practical, senior-focused walkthrough on the differences between simple Wills and Revocable Living Trusts, designed for middle-class families.',
            },
            {
              title: 'Tax-Efficient Retirement Paychecks',
              year: '2026 Edition',
              desc: 'A comprehensive playbook detailing withdrawal sequencing, provisional income management, RMD planning, and Roth conversions.',
            }
          ].map((book, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-3xs flex flex-col justify-between space-y-4 group hover:border-[#048BD4]/40 transition-colors">
              <div className="space-y-1.5">
                <span className="font-mono text-[9px] font-bold text-[#048BD4] uppercase tracking-wider block">{book.year}</span>
                <h4 className="font-serif font-black text-lg text-slate-950 tracking-tight leading-snug">{book.title}</h4>
                <p className="text-slate-500 text-xs leading-relaxed">{book.desc}</p>
              </div>
              <button 
                onClick={() => onSelectTopic('The Retirement Institute', `Request Book: ${book.title}`)}
                className="text-[10px] text-[#048BD4] hover:text-[#0b6aab] font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer mt-auto w-fit"
              >
                <span>Request Free Copy</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
