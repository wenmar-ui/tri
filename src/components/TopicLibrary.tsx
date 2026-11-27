import { Helmet } from 'react-helmet-async';
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { topics, isArticlePublished, parsePublishDate } from '../data/topics';
import { Topic } from '../types';
import * as Icons from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';


// Help resolve icon string to actual Lucide node dynamically
const DynamicIcon = ({ name, className }: { name: string; className?: string }) => {
  const IconComponent = (Icons as any)[name];
  if (!IconComponent) return <Icons.BookOpen className={className} />;
  return <IconComponent className={className} />;
};

const categoryDisplayNames: { [key: string]: string } = {
  healthcare: 'Healthcare',
  finance: 'Wealth & Tax',
  insurance: 'Insurance',
  lifestyle: 'Retirement'
};

interface TopicLibraryProps {
  onSelectTopic: (brandName: string, topicTitle: string) => void;
  initialExpandedTopicId?: string | null;
}
export default function TopicLibrary({ onSelectTopic, initialExpandedTopicId }: TopicLibraryProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [expandedTopicId, setExpandedTopicId] = useState<string | null>(initialExpandedTopicId ?? null);
  const navigate = useNavigate();

  const publishedTopics = topics.filter(t => isArticlePublished(t.publishDate));

  useEffect(() => {
    navigate(expandedTopicId ? `/articles/${expandedTopicId}` : '/articles', { replace: true });
    if (expandedTopicId) {
      const topic = publishedTopics.find(t => t.id === expandedTopicId);
      if (topic) {
        document.title = `${topic.title} | Educational Resource Library`;
        
        let metaDescription = document.querySelector('meta[name="description"]');
        if (!metaDescription) {
          metaDescription = document.createElement('meta');
          metaDescription.setAttribute('name', 'description');
          document.head.appendChild(metaDescription);
        }
        metaDescription.setAttribute('content', topic.description || topic.longDescription);
      }
    } else {
      document.title = "Educational Resource Library | The Retirement Institute";
      let metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription) {
        metaDescription.setAttribute('content', "Explore the TRI archive of comprehensive, ad-free retirement columns, guides, checklists, and reports written by senior retirement advocates.");
      }
    }
  }, [expandedTopicId]);

  const categories = [
    { id: 'all', label: 'All Columns' },
    { id: 'healthcare', label: 'Healthcare' },
    { id: 'finance', label: 'Wealth & Tax' },
    { id: 'insurance', label: 'Insurance' },
    { id: 'lifestyle', label: 'Retirement' },
  ];

  const filteredTopics = [...publishedTopics]
    .sort((a, b) => parsePublishDate(b.publishDate) - parsePublishDate(a.publishDate))
    .filter((topic) => {
      const matchesCategory = selectedCategory === 'all' || topic.category === selectedCategory;
      const matchesSearch =
        topic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        topic.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        topic.longDescription.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });

  const selectedTopicObj = expandedTopicId ? publishedTopics.find(t => t.id === expandedTopicId) : null;

  const currentTitle = selectedTopicObj
    ? `${selectedTopicObj.title} | Educational Resource Library`
    : "Educational Resource Library | The Retirement Institute";
  const currentDesc = selectedTopicObj
    ? (selectedTopicObj.description || selectedTopicObj.longDescription)
    : "Directory of all published senior retirement columns, check-lists, and articles.";
  const currentUrl = selectedTopicObj
    ? `https://theretirementinstitute.org/articles/${selectedTopicObj.id}`
    : "https://theretirementinstitute.org/articles";

  const blogPostingSchema = selectedTopicObj ? {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": selectedTopicObj.title,
    "description": selectedTopicObj.description || selectedTopicObj.longDescription,
    "image": `https://theretirementinstitute.org${selectedTopicObj.articles[0]?.imageUrl || '/images/trei_logo.png'}`,
    "datePublished": "2026-05-25",
    "dateModified": "2026-08-12",
    "author": {
      "@type": "Person",
      "name": "Dennis M. Postema",
      "url": "https://dennispostema.com",
      "jobTitle": "Registered Financial Consultant",
      "sameAs": [
        "https://www.linkedin.com/in/dennispostema"
      ]
    },
    "publisher": {
      "@type": "Organization",
      "name": "The Retirement Institute",
      "url": "https://theretirementinstitute.org",
      "logo": {
        "@type": "ImageObject",
        "url": "https://theretirementinstitute.org/favicon.png"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": currentUrl
    }
  } : null;

  const faqPageSchema = selectedTopicObj && selectedTopicObj.keyTakeaways && selectedTopicObj.keyTakeaways.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": selectedTopicObj.keyTakeaways.map((takeaway, idx) => ({
      "@type": "Question",
      "name": `Key Insight #${idx + 1}: ${selectedTopicObj.title}`,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": takeaway
      }
    }))
  } : null;

  return (
    <section id="education-library" className="space-y-8 animate-in fade-in duration-300">
      <Helmet>
        <title>{currentTitle}</title>
        <meta name="description" content={currentDesc} />
        <link rel="canonical" href={currentUrl} />
        <meta property="og:title" content={currentTitle} />
        <meta property="og:description" content={currentDesc} />
        <meta property="og:url" content={currentUrl} />
        <meta property="og:type" content={selectedTopicObj ? "article" : "website"} />
        <meta property="og:image" content={selectedTopicObj?.articles[0]?.imageUrl ? `https://theretirementinstitute.org${selectedTopicObj.articles[0].imageUrl}` : "https://theretirementinstitute.org/images/trei_logo.png"} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={currentTitle} />
        <meta name="twitter:description" content={currentDesc} />
        <meta name="twitter:image" content={selectedTopicObj?.articles[0]?.imageUrl ? `https://theretirementinstitute.org${selectedTopicObj.articles[0].imageUrl}` : "https://theretirementinstitute.org/images/trei_logo.png"} />
        {blogPostingSchema && (
          <script type="application/ld+json">
            {JSON.stringify(blogPostingSchema)}
          </script>
        )}
        {faqPageSchema && (
          <script type="application/ld+json">
            {JSON.stringify(faqPageSchema)}
          </script>
        )}
        {!blogPostingSchema && (
          <script type="application/ld+json">
            {JSON.stringify({"@context":"https://schema.org","@type":"WebPage","name":"Educational Resource Library","description":"Directory of all published senior retirement columns, check-lists, and articles.","url":"https://theretirementinstitute.org/articles"})}
          </script>
        )}
      </Helmet>
      {/* Structural Header */}
      <div id="education-header" className="text-center max-w-3xl mx-auto space-y-3">
        <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1080C5] bg-brand-blue/10 px-3 py-1 rounded-full border border-brand-blue/20">
          Print & Digital Guide Catalog
        </span>
        <h1 className="font-sans font-bold text-3xl md:text-4xl text-gray-900 tracking-tight leading-none">
          Browse Our Monthly Print Issues & Columns
        </h1>
        <p className="font-sans text-base text-gray-500 leading-relaxed max-w-2xl mx-auto">
          Explore comprehensive, ad-free guide topics extracted directly from our physical publication.
          Access step-by-step clarity on Medicare, Taxes, Annuities, and Estate planning.
        </p>
      </div>

      {/* Controls Container (Search + Categories) — skeuo raised tray */}
      <div id="education-controls" className="bg-gradient-to-b from-slate-100 to-slate-50 p-4 rounded-2xl border border-slate-200 flex flex-col md:flex-row gap-4 items-center justify-between shadow-[0_2px_8px_rgba(0,0,0,0.07),inset_0_1px_0_rgba(255,255,255,0.85)]">
        {/* Search Input — recessed skeuo field */}
        <div className="relative w-full md:max-w-xs">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
            <Icons.Search className="h-4 w-4" />
          </span>
          <input
            type="text"
            id="topic-search-input"
            className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue text-gray-800 font-sans shadow-[inset_0_2px_5px_rgba(0,0,0,0.07),inset_0_1px_2px_rgba(0,0,0,0.05)] transition-shadow"
            placeholder="Search Medicare, Tax planning..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Categories Carousel / Tabs — skeuo toggle buttons */}
        <div className="flex flex-wrap gap-1.5 justify-center md:justify-end w-full">
          {categories.map((cat) => (
            <button
              key={cat.id}
              id={`cat-tab-${cat.id}`}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold font-sans tracking-wide transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-gradient-to-b from-[#1080C5] to-[#0b6aab] text-white shadow-[0_3px_8px_rgba(16,128,197,0.4),inset_0_1px_0_rgba(255,255,255,0.2),inset_0_-1px_0_rgba(0,0,0,0.15)]'
                  : 'bg-gradient-to-b from-white to-slate-100 border border-slate-200 text-gray-600 hover:text-brand-blue shadow-[0_1px_4px_rgba(0,0,0,0.08),inset_0_1px_0_rgba(255,255,255,0.9)]'
              }`}
            >
              {cat.id === 'all' && <Icons.Library className="h-3 w-3 inline mr-1" />}
              {cat.id === 'healthcare' && <Icons.Activity className="h-3 w-3 inline mr-1" />}
              {cat.id === 'finance' && <Icons.Landmark className="h-3 w-3 inline mr-1" />}
              {cat.id === 'insurance' && <Icons.ShieldCheck className="h-3 w-3 inline mr-1" />}
              {cat.id === 'lifestyle' && <Icons.Sunrise className="h-3 w-3 inline mr-1" />}
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Dynamic Content Area: Master-Detail Layout OR Grid */}
      {expandedTopicId ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* LEFT COLUMN: Expanded Topic Deep Dive */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              {filteredTopics.filter(t => t.id === expandedTopicId).map((topic) => (
                <motion.div
                  key={`expanded-${topic.id}`}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="bg-gradient-to-b from-white to-slate-50 rounded-[2rem] border-2 border-brand-blue ring-1 ring-brand-blue/15 flex flex-col justify-between overflow-hidden shadow-[0_8px_24px_rgba(16,128,197,0.12),inset_0_1px_0_rgba(255,255,255,0.9)]"
                >
                  <div className="p-8 space-y-6">
                    <Helmet>
                      <script type="application/ld+json">
                        {`
                          {
                            "@context": "https://schema.org",
                            "@type": "Article",
                            "headline": "${topic.title}",
                            "description": "${topic.description}",
                            "datePublished": "${topic.publishDate.split(' · ')[0]}",
                            "author": {
                              "@type": "Organization",
                              "name": "The Retirement Institute"
                            },
                            "publisher": {
                              "@type": "Organization",
                              "name": "The Retirement Institute",
                              "logo": {
                                "@type": "ImageObject",
                                "url": "https://theretirementinstitute.org/images/trei_logo.png"
                              }
                            },
                            "mainEntityOfPage": {
                              "@type": "WebPage",
                              "@id": "https://theretirementinstitute.org/articles/${topic.id}"
                            }
                          }
                        `}
                      </script>
                    </Helmet>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500 bg-brand-grey/25 px-3.5 py-1.5 rounded-lg border border-brand-grey">
                        {topic.tag || topic.category}
                      </span>
                      <div className="p-3 bg-brand-blue/10 text-brand-blue rounded-xl">
                        <DynamicIcon name={topic.iconName} className="h-6 w-6" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-serif font-black text-3xl md:text-4xl text-gray-900 tracking-tight leading-tight">
                        {topic.title}
                      </h3>
                      <p className="font-sans text-base md:text-lg text-gray-600 leading-relaxed">
                        {topic.description}
                      </p>
                    </div>

                    <div className="space-y-8 pt-6 border-t border-brand-grey font-sans">
                      <p className="text-gray-800 text-[15px] leading-relaxed bg-slate-50 p-6 rounded-2xl border border-brand-grey shadow-xs">
                        {topic.longDescription}
                      </p>

                      <div className="space-y-4">
                        <h4 className="text-xs font-bold text-brand-blue uppercase tracking-widest font-mono flex items-center space-x-2">
                          <Icons.Award className="h-4 w-4" />
                          <span>Essential Takeaways</span>
                        </h4>
                        <ul className="space-y-3 bg-white p-5 rounded-2xl border border-brand-grey shadow-xs">
                          {topic.keyTakeaways.map((takeaway, i) => (
                            <li key={i} className="text-[15px] text-gray-700 flex items-start space-x-3">
                              <Icons.ChevronRight className="h-5 w-5 text-brand-green mt-0.5 shrink-0" />
                              <span>{takeaway}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-4">
                        <h4 className="text-xs font-bold text-brand-blue uppercase tracking-widest font-mono flex items-center space-x-2">
                          <Icons.BookOpen className="h-4 w-4" />
                          <span>Featured Print Guides</span>
                        </h4>
                        <div className="grid grid-cols-1 gap-6">
                          {topic.articles.map((art, i) => (
                            <div key={i} className="p-6 md:p-8 rounded-2xl border border-brand-grey bg-white shadow-sm hover:shadow-md transition-shadow">
                              {art.imageUrl && (
                                <img 
                                  src={art.imageUrl} 
                                  alt={art.title} 
                                  loading="lazy" 
                                  onError={(e) => {
                                    e.currentTarget.onerror = null;
                                    e.currentTarget.src = '/images/medicare-part-b-2026.png';
                                  }}
                                  className="w-full h-auto mb-6 rounded-xl object-cover shadow-xs border border-gray-100" 
                                />
                              )}
                              <h5 className="font-sans font-bold text-2xl text-gray-900 tracking-tight leading-snug">
                                {art.title}
                              </h5>
                              <p className="text-[15px] text-gray-500 mt-3 leading-relaxed italic border-l-2 border-brand-blue/30 pl-4">
                                "{art.excerpt}"
                              </p>
                              <div className="text-[16px] text-gray-800 mt-6 leading-loose whitespace-pre-line border-t border-dashed border-gray-200 pt-6">
                                {art.content}
                              </div>

                              {/* Premium CTA Block — only rendered when cta data is present */}
                              {art.cta && (
                                <div className="mt-10 relative overflow-hidden rounded-3xl">
                                  {/* Gradient background */}
                                  <div className="absolute inset-0 bg-gradient-to-br from-[#0d6498] via-brand-blue to-[#0a4f7a] z-0" />
                                  {/* Decorative circles */}
                                  <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/5 z-0 pointer-events-none" />
                                  <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full bg-white/5 z-0 pointer-events-none" />
                                  <div className="absolute top-4 right-24 w-16 h-16 rounded-full bg-brand-green/20 z-0 pointer-events-none" />

                                  <div className="relative z-10 p-7 md:p-9 flex flex-col md:flex-row md:items-center gap-7">
                                    {/* Left: icon + text */}
                                    <div className="flex-1 space-y-3">
                                      <div className="flex items-center gap-2.5">
                                        <div className="p-2 bg-brand-green/20 rounded-xl">
                                          <Icons.MessageSquare className="h-4 w-4 text-brand-green" />
                                        </div>
                                        <span className="font-mono text-[9px] font-extrabold tracking-widest text-brand-green uppercase">
                                          Free Advocate Consultation
                                        </span>
                                      </div>
                                      <h6 className="font-serif font-black text-xl md:text-2xl text-white leading-snug tracking-tight">
                                        Ready to take the next step?
                                      </h6>
                                      <p className="font-sans text-sm text-white/80 leading-relaxed max-w-md">
                                        {art.cta.text}
                                      </p>
                                    </div>

                                    {/* Right: CTA button */}
                                    <div className="shrink-0">
                                      <button
                                        id={`article-cta-btn-${i}`}
                                        onClick={() => onSelectTopic(art.cta!.brand, topic.title)}
                                        className="group relative overflow-hidden w-full md:w-auto px-7 py-4 bg-white hover:bg-brand-green rounded-2xl font-sans text-sm font-extrabold text-brand-blue hover:text-slate-900 tracking-wide transition-all duration-300 shadow-[0_8px_25px_rgba(0,0,0,0.3)] hover:shadow-[0_12px_35px_rgba(0,0,0,0.4)] cursor-pointer flex items-center gap-2.5 active:scale-[0.97] whitespace-nowrap"
                                      >
                                        <span>{art.cta.buttonText}</span>
                                        <Icons.ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                                      </button>
                                      <p className="font-sans text-[10px] text-white/50 text-center mt-2.5 font-medium">
                                        No cost · No obligation
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              )}

                              {/* Per-article Disclaimer — only shown when disclaimer data is present */}
                              {art.disclaimer && (
                                <div className="mt-8 pt-6 border-t border-gray-200 space-y-3">
                                  <div className="flex items-center gap-2 mb-3">
                                    <Icons.ShieldAlert className="h-4 w-4 text-brand-blue/60 shrink-0" />
                                    <span className="font-mono text-[9px] uppercase tracking-widest text-brand-blue/60 font-bold">Disclaimer</span>
                                  </div>
                                  {art.disclaimer.map((line, di) => (
                                    <p key={di} className="text-[11px] text-gray-500 leading-relaxed bg-slate-50 border border-gray-200 rounded-xl p-4 italic">
                                      {line}
                                    </p>
                                  ))}
                                </div>
                              )}

                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Expanded card footer — only Back button, CTA is handled inside the article */}
                  <div className="px-8 py-5 border-t border-brand-grey bg-slate-50 flex items-center">
                    <button
                      onClick={() => setExpandedTopicId(null)}
                      className="text-sm font-bold font-sans text-brand-blue hover:text-brand-blue/80 flex items-center space-x-2 cursor-pointer py-2"
                    >
                      <Icons.ArrowLeft className="h-4 w-4" />
                      <span>Back to all topics</span>
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* RIGHT COLUMN: Sidebar of Other Topics */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 self-start space-y-4">
            <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-slate-500 mb-4 pl-1">
              Others you may be interested in
            </h3>
            <div className="space-y-3">
              <AnimatePresence mode="popLayout">
                {filteredTopics.filter(t => t.id !== expandedTopicId).map(topic => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    key={`sidebar-${topic.id}`}
                    onClick={() => setExpandedTopicId(topic.id)}
                    className="bg-gradient-to-b from-white to-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200 hover:border-brand-blue/60 hover:shadow-[0_4px_16px_rgba(16,128,197,0.15)] transition-all cursor-pointer flex gap-4 items-center group shadow-[0_2px_6px_rgba(0,0,0,0.06),inset_0_1px_0_rgba(255,255,255,0.9)]"
                  >
                    <div className="p-3 bg-brand-grey/30 group-hover:bg-brand-blue/10 group-hover:text-brand-blue transition-colors text-slate-600 rounded-xl shrink-0">
                      <DynamicIcon name={topic.iconName} className="h-5 w-5" />
                    </div>
                    <div className="space-y-1 pr-2">
                      <span className="text-[9px] font-mono uppercase tracking-widest text-brand-blue font-bold">
                        {topic.tag || topic.category}
                      </span>
                      <h4 className="font-sans font-bold text-sm text-gray-900 leading-snug line-clamp-2">
                        {topic.title}
                      </h4>
                    </div>
                    <Icons.ChevronRight className="h-4 w-4 text-gray-400 ml-auto group-hover:text-brand-blue transition-colors shrink-0" />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      ) : (
        /* GRID VIEW — each card is fully clickable, no footer buttons */
        <div id="topics-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredTopics.map((topic) => (
              <motion.div
                key={topic.id}
                id={`topic-card-${topic.id}`}
                layout="position"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                onClick={() => setExpandedTopicId(topic.id)}
                className="bg-gradient-to-b from-white to-slate-50 rounded-2xl border border-slate-200 hover:border-brand-blue/50 transition-all duration-300 flex flex-col overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.06),inset_0_1px_0_rgba(255,255,255,0.9)] hover:shadow-[0_8px_24px_rgba(16,128,197,0.12)] cursor-pointer group"
              >
                {/* Upper Content */}
                <div className="p-6 space-y-4 flex-1">
                  {/* Category Banner + Icon */}
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500 bg-brand-grey/25 px-2.5 py-1 rounded-md border border-brand-grey">
                      {topic.tag || topic.category}
                    </span>
                    <div className="p-2.5 bg-brand-blue/10 text-brand-blue rounded-xl group-hover:bg-brand-blue group-hover:text-white transition-all duration-300">
                      <DynamicIcon name={topic.iconName} className="h-5 w-5" />
                    </div>
                  </div>

                  {/* Title & Short Details */}
                  <div className="space-y-1.5">
                    <h3 className="font-sans font-bold text-xl text-gray-900 tracking-tight group-hover:text-brand-blue transition-colors duration-300">
                      {topic.title}
                    </h3>
                    <p className="font-sans text-sm text-gray-500 leading-relaxed">
                      {topic.description}
                    </p>
                    {topic.publishDate && (
                      <div className="flex items-center gap-1.5 pt-1">
                        <Icons.CalendarDays className="h-3.5 w-3.5 text-brand-blue/60 shrink-0" />
                        <span className="font-mono text-[10px] text-brand-blue/70 font-semibold tracking-wide">
                          {topic.publishDate}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Footer — tap indicator only, no buttons */}
                <div className="px-6 py-3.5 border-t border-brand-grey/60 bg-brand-grey/5 flex items-center justify-between">
                  <span className="font-sans text-xs font-bold text-brand-blue/70 group-hover:text-brand-blue transition-colors duration-300 flex items-center gap-1.5">
                    <Icons.BookOpen className="h-3.5 w-3.5" />
                    Read Magazine Guide
                  </span>
                  <div className="p-1.5 rounded-full bg-brand-blue/0 group-hover:bg-brand-blue/10 transition-all duration-300">
                    <Icons.ArrowRight className="h-3.5 w-3.5 text-brand-blue/50 group-hover:text-brand-blue group-hover:translate-x-0.5 transition-all duration-300" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {filteredTopics.length === 0 && (
        <div id="topics-empty-state" className="p-12 text-center rounded-2xl border border-dashed border-gray-200 bg-gray-50 space-y-3">
          <Icons.Info className="h-10 w-10 text-gray-400 mx-auto" />
          <h4 className="font-sans font-bold text-lg text-gray-700">No Magazine Guides Match Your Search</h4>
          <p className="font-sans text-xs text-gray-500 max-w-sm mx-auto">
            Try adjusting your search terms or using a general column filter. Let our team know if there is an unavailable topic.
          </p>
          <button
            onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}
            className="px-4 py-1.5 rounded-lg border border-gray-200 bg-white text-xs font-semibold text-gray-600 hover:bg-gray-50 cursor-pointer"
          >
            Clear Search Filter
          </button>
        </div>
      )}
    </section>
  );
}
