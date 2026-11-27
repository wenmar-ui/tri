/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { brands, teamMembers } from '../data/brands';
import { Brand } from '../types';
import { CheckCircle2, ChevronRight, Calculator, CalendarCheck, ShieldAlert, Users, Award, BookOpen, Send, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface BrandEcosystemProps {
  onCaptureLead: (brandName: string, topicTitle: string) => void;
}

export default function BrandEcosystem({ onCaptureLead }: BrandEcosystemProps) {
  const [selectedBrandId, setSelectedBrandId] = useState<string>('postema-insurance');

  // Calculator states for Postema Accounting
  const [iraBalance, setIraBalance] = useState<number>(250000);
  const [targetYears, setTargetYears] = useState<number>(5);

  // Checklist state for The Legacy Protectors
  const [estateChecklist, setEstateChecklist] = useState({
    ownsHome: false,
    hasPretaxIra: false,
    hasHeirs: false,
    hasOutofStateAsset: false
  });

  const activeBrand = brands.find((b) => b.id === selectedBrandId) || brands[0];

  // Roth Conversion Calculator Math
  const annualConversionAmount = Math.round(iraBalance / targetYears);
  const estimatedTaxSaved = Math.round(iraBalance * 0.12); // Sample estimation factor

  return (
    <section id="brand-ecosystem-section" className="space-y-8 animate-in fade-in duration-300">
      {/* Brand Group Heading */}
      <div id="brands-introduction" className="text-center max-w-3xl mx-auto space-y-3">
        <span className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-blue bg-brand-blue/10 px-3 py-1 rounded-full">
          The Postema Brands Family
        </span>
        <h2 className="font-sans font-bold text-3xl md:text-4xl text-gray-900 tracking-tight leading-none">
          Our Specialised Planning Partners
        </h2>
        <p className="font-sans text-base text-gray-500 leading-relaxed max-w-2xl mx-auto">
          The Retirement Institute coordinates with Dennis Postema’s specialized agencies to transition 
          your secure educational goals into structured individual plans.
        </p>
      </div>

      {/* Horizontal Tabs selector for Brand details */}
      <div id="brands-tabs" className="grid grid-cols-2 md:grid-cols-4 gap-2.5 max-w-5xl mx-auto">
        {brands.map((brand) => {
          const isSelected = selectedBrandId === brand.id;
          return (
            <button
              key={brand.id}
              id={`brand-tab-${brand.id}`}
              onClick={() => setSelectedBrandId(brand.id)}
              className={`p-4 rounded-2xl border text-center font-sans transition-all duration-200 cursor-pointer flex flex-col items-center justify-center space-y-1 shadow-xs ${
                isSelected
                  ? 'bg-[#004B75] text-white border-[#004B75] font-semibold scale-102 ring-2 ring-brand-blue/20'
                  : 'bg-white text-gray-600 border-gray-150 hover:bg-gray-50 hover:text-brand-blue hover:border-brand-blue'
              }`}
            >
              <span className="font-bold text-sm tracking-tight block">
                {brand.name}
              </span>
              <span className={`font-mono text-[9px] block uppercase tracking-wider ${isSelected ? 'text-brand-green font-bold' : 'text-gray-400'}`}>
                {brand.id === 'postema-insurance' && 'Insurance & Medicare'}
                {brand.id === 'legacy-protectors' && 'Trusts & Wills'}
                {brand.id === 'postema-accounting' && 'CPA Tax Audits'}
                {brand.id === 'postema-marketing-group' && 'Advisor Contracts'}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Single Card Showcase for Selected Brand */}
      <div id="brand-showcase-panel" className="max-w-5xl mx-auto bg-white rounded-3xl border border-gray-150 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left Grid: Brand credentials & services */}
        <div className="lg:col-span-7 p-6 md:p-8 space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="space-y-1">
              <span className="font-mono text-[10px] font-bold text-brand-blue bg-brand-blue/10 border border-brand-blue/20 px-2.5 py-1 rounded-md uppercase tracking-wider block w-fit">
                Planning Sponsor
              </span>
              <h3 className="font-sans font-black text-3xl text-gray-900 tracking-tight leading-none leading-snug">
                {activeBrand.name}
              </h3>
              <p className="font-sans text-sm font-semibold text-brand-blue tracking-tight">
                {activeBrand.tagline}
              </p>
            </div>

            <p className="font-sans text-sm text-gray-550 leading-relaxed">
              {activeBrand.description}
            </p>

            <div className="space-y-2 pt-2">
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest font-mono">
                Key Services Provided:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-sans">
                {activeBrand.services.map((srv, i) => (
                  <div key={i} className="flex items-start space-x-2 text-xs text-gray-600">
                    <CheckCircle2 className="h-4 w-4 text-brand-green shrink-0 mt-0.5" />
                    <span>{srv}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-100">
            <button
              id={`brand-cta-${activeBrand.id}`}
              onClick={() => onCaptureLead(activeBrand.name, 'Affiliated Service Program Inquiry')}
              className="px-6 py-3 bg-brand-blue hover:bg-brand-blue/90 text-white font-sans text-sm font-bold rounded-xl shadow-xs hover:shadow-md cursor-pointer transition-all flex items-center space-x-1.5"
            >
              <CalendarCheck className="h-4 w-4" />
              <span>{activeBrand.ctaText}</span>
            </button>
          </div>
        </div>

        {/* Right Grid: Beautiful Interactive Widgets depending on selection */}
        <div className="lg:col-span-5 bg-slate-50 border-t lg:border-t-0 lg:border-l border-gray-150 p-6 md:p-8 flex flex-col justify-center">
          <AnimatePresence mode="wait">
            {selectedBrandId === 'postema-insurance' && (
              /* POSTEMA INSURANCE COMPASS WIDGET */
              <motion.div
                key="widget-insurance"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4 font-sans"
              >
                <div className="p-3 bg-white rounded-xl border border-gray-150 shadow-xs space-y-1.5">
                  <h4 className="font-bold text-sm text-gray-800 flex items-center gap-1.5">
                    <ShieldAlert className="h-4 w-4 text-brand-blue" />
                    <span>Medicare Supplement Compass</span>
                  </h4>
                  <p className="text-[11.5px] text-gray-500 leading-relaxed">
                    Compare Medigap Supplement Plan G alongside traditional networks. Discover cost efficiency!
                  </p>
                </div>

                <div className="bg-[#004B75] text-white p-4 rounded-xl border border-[#003d61] space-y-3">
                  <span className="text-[10px] font-bold text-brand-green uppercase tracking-widest font-mono block">
                    MEDIGAP PLAN G HIGHLIGHTS:
                  </span>
                  <ul className="space-y-1.5 text-xs text-[#dbe878]">
                    <li className="flex items-center space-x-1.5">
                      <span>•</span>
                      <span>Bypasses 20% inpatient doctors caps</span>
                    </li>
                    <li className="flex items-center space-x-1.5">
                      <span>•</span>
                      <span>Visit any hospital nation-wide accepting original Medicare</span>
                    </li>
                    <li className="flex items-center space-x-1.5">
                      <span>•</span>
                      <span>Zero network limitations or authorizations required</span>
                    </li>
                  </ul>
                  <button
                    onClick={() => onCaptureLead('Postema Insurance', 'Medigap Plan G Pricing Audit')}
                    className="w-full py-2 bg-brand-blue hover:bg-brand-blue/90 text-white font-bold text-[11px] uppercase tracking-wider rounded-lg transition-colors cursor-pointer"
                  >
                    Compare Supplement Prices
                  </button>
                </div>
              </motion.div>
            )}

            {selectedBrandId === 'legacy-protectors' && (
              /* THE LEGACY PROTECTORS PROBATE CHEKER */
              <motion.div
                key="widget-legacy"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4 font-sans"
              >
                <div className="p-3 bg-white rounded-xl border border-gray-150 shadow-xs space-y-1.5">
                  <h4 className="font-bold text-sm text-gray-800 flex items-center gap-1.5">
                    <Calculator className="h-4 w-4 text-brand-blue" />
                    <span>Estate Probate Bypass Checker</span>
                  </h4>
                  <p className="text-[11.5px] text-gray-500 leading-relaxed">
                    Check which circumstances subject your heirs to state court probate timelines and costs.
                  </p>
                </div>

                <div className="space-y-2 bg-white p-4 rounded-xl border border-gray-200">
                  <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider font-mono block mb-1">
                    YOUR ASSET ATTRIBUTES:
                  </div>
                  <div className="space-y-2 text-xs">
                    <label className="flex items-center space-x-2 cursor-pointer text-gray-600 hover:text-gray-900">
                      <input
                        type="checkbox"
                        className="rounded border-gray-300 text-brand-blue focus:ring-brand-blue cursor-pointer"
                        checked={estateChecklist.ownsHome}
                        onChange={(e) => setEstateChecklist({ ...estateChecklist, ownsHome: e.target.checked })}
                      />
                      <span>Own some residential real estate</span>
                    </label>
                    <label className="flex items-center space-x-2 cursor-pointer text-gray-600 hover:text-gray-900">
                      <input
                        type="checkbox"
                        className="rounded border-gray-300 text-brand-blue focus:ring-brand-blue cursor-pointer"
                        checked={estateChecklist.hasPretaxIra}
                        onChange={(e) => setEstateChecklist({ ...estateChecklist, hasPretaxIra: e.target.checked })}
                      />
                      <span>Hold Traditional Pre-tax savings</span>
                    </label>
                    <label className="flex items-center space-x-2 cursor-pointer text-gray-600 hover:text-gray-900">
                      <input
                        type="checkbox"
                        className="rounded border-gray-300 text-brand-blue focus:ring-brand-blue cursor-pointer"
                        checked={estateChecklist.hasHeirs}
                        onChange={(e) => setEstateChecklist({ ...estateChecklist, hasHeirs: e.target.checked })}
                      />
                      <span>Wish to distribute securely to heirs</span>
                    </label>
                  </div>

                  <div className="pt-2 border-t border-gray-100 font-mono text-[11px]">
                    {estateChecklist.ownsHome || estateChecklist.hasPretaxIra ? (
                      <span className="text-orange-600 font-semibold block leading-tight">
                        ⚠ WARNING: Real estate holdings are generally subject to probate blocks unless set inside a Living Trust.
                      </span>
                    ) : (
                      <span className="text-gray-400 block leading-tight">
                        Check fields above to run diagnostic bypass checks...
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {selectedBrandId === 'postema-accounting' && (
              /* POSTEMA ACCOUNTING ROTH CONVERTER */
              <motion.div
                key="widget-accounting"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4 font-sans"
              >
                <div className="p-3 bg-white rounded-xl border border-gray-150 shadow-xs space-y-1.5">
                  <h4 className="font-bold text-sm text-gray-800 flex items-center gap-1.5">
                    <Calculator className="h-4 w-4 text-brand-green" />
                    <span>Roth Sweet-Spot Estimator</span>
                  </h4>
                  <p className="text-[11.5px] text-gray-500 leading-relaxed">
                    Estimate partial distribution conversions before RMD force-liquidations.
                  </p>
                </div>

                <div className="space-y-3 bg-white p-4 rounded-xl border border-gray-200">
                  {/* Slider 1 */}
                  <div>
                    <div className="flex justify-between text-xs text-gray-500 mb-0.5">
                      <span>Traditional IRA Balance</span>
                      <span className="font-semibold text-brand-blue">${iraBalance.toLocaleString()}</span>
                    </div>
                    <input
                      type="range"
                      min="50000"
                      max="1000000"
                      step="50000"
                      className="w-full accent-brand-blue"
                      value={iraBalance}
                      onChange={(e) => setIraBalance(Number(e.target.value))}
                    />
                  </div>

                  {/* Slider 2 */}
                  <div>
                    <div className="flex justify-between text-xs text-gray-500 mb-0.5">
                      <span>Target Conversion Timeline</span>
                      <span className="font-semibold text-[#73821d]">{targetYears} Years</span>
                    </div>
                    <input
                      type="range"
                      min="3"
                      max="10"
                      step="1"
                      className="w-full accent-[#BCCA4B]"
                      value={targetYears}
                      onChange={(e) => setTargetYears(Number(e.target.value))}
                    />
                  </div>

                  {/* Estimated Conversion Math outputs */}
                  <div className="p-2.5 bg-brand-green/10 rounded-lg border border-brand-green/20 flex justify-between text-[11.5px]">
                    <div className="text-gray-550 leading-tight">
                      Annual Conversion:<br/>
                      <strong className="text-gray-800">${annualConversionAmount.toLocaleString()}/yr</strong>
                    </div>
                    <div className="text-brand-blue text-right leading-tight">
                      Est. Lifetime Tax Saved:<br/>
                      <strong className="text-brand-blue font-extrabold">${estimatedTaxSaved.toLocaleString()}</strong>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {selectedBrandId === 'postema-marketing-group' && (
              /* PMG ADVISOR WIDGET */
              <motion.div
                key="widget-pmg"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4 font-sans"
              >
                <div className="p-3 bg-white rounded-xl border border-gray-150 shadow-xs space-y-1.5">
                  <h4 className="font-bold text-sm text-gray-800 flex items-center gap-1.5">
                    <Users className="h-4 w-4 text-[#73821d]" />
                    <span>Independent Practitioner Portal</span>
                  </h4>
                  <p className="text-[11.5px] text-gray-500 leading-relaxed">
                    Designed for insurance advisors, CPAs, and agency managers seeking to partner with Dennis Postema.
                  </p>
                </div>

                <div className="bg-[#004B75] text-white p-4 rounded-xl border border-[#003d61] space-y-2">
                  <span className="text-[10px] font-bold text-brand-green uppercase tracking-widest font-mono block">
                    PMG CONTRACTING CREDENTIALS:
                  </span>
                  <p className="text-xs text-gray-100 leading-relaxed">
                    Gain exclusive access to pre-prepared educational curriculum, licensed brochures, client lead streams, and premium marketing webinars curated directly by our executive family.
                  </p>
                  <button
                    onClick={() => onCaptureLead('Postema Marketing Group', 'Practitioner Affiliation')}
                    className="w-full py-1.5 bg-white text-brand-blue hover:bg-brand-blue/5 rounded text-xs font-bold transition-all cursor-pointer block text-center"
                  >
                    Review Contracting Options
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Meet Dennis Postema Core Education segment */}
      <div id="brands-team" className="max-w-5xl mx-auto rounded-3xl border border-gray-100 bg-white p-6 md:p-8 space-y-6 shadow-sm">
        <h3 className="font-sans font-bold text-xl text-gray-900 tracking-tight flex items-center gap-1.5">
          <Award className="h-5 w-5 text-brand-blue" />
          <span>Taught by Qualified Senior Specialists</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {teamMembers.map((member, i) => (
            <div key={i} className="flex flex-col sm:flex-row items-center sm:items-start gap-4 p-4 rounded-2xl border border-gray-100 hover:border-gray-150 bg-slate-50/50 transition-all">
              {/* Photo */}
              <img
                src={member.image}
                alt={member.name}
                referrerPolicy="no-referrer"
                className="w-20 h-24 object-cover rounded-xl shadow-xs shrink-0"
              />
              <div className="space-y-1 text-center sm:text-left">
                <h4 className="font-sans font-bold text-base text-gray-950 block leading-tight">
                  {member.name}
                </h4>
                <span className="font-mono text-[10px] text-brand-blue bg-brand-blue/10 border border-brand-blue/20 px-2 py-0.5 rounded-md font-semibold tracking-wider block w-fit mx-auto sm:mx-0">
                  {member.role}
                </span>
                <p className="font-sans text-xs text-gray-550 leading-relaxed pt-1.5">
                  {member.bio}
                </p>
                <div className="pt-2 border-t border-dashed border-gray-150 text-[10px] text-gray-400 font-mono">
                  SPECIALTY: {member.specialty}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
