import React, { useState, useMemo } from 'react';
import { ChevronRight, Percent, CircleDollarSign, CalendarRange, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';

interface SelfAssessmentProps {
  onCaptureLead: (brandName: string, topicTitle: string) => void;
}

export default function SelfAssessment({ onCaptureLead }: SelfAssessmentProps) {
  const [monthlyContribution, setMonthlyContribution] = useState<number>(500);
  const [currentAge, setCurrentAge] = useState<number>(35);
  const [retirementAge, setRetirementAge] = useState<number>(65);
  const [returnRate, setReturnRate] = useState<number>(7);

  const yearsToGrow = Math.max(0, retirementAge - currentAge);

  const calculations = useMemo(() => {
    if (yearsToGrow <= 0) {
      return {
        totalDeposits: 0,
        totalInterest: 0,
        futureValue: 0,
        graphData: [],
      };
    }

    const n = yearsToGrow * 12;
    const r = returnRate / 100 / 12;
    
    let fv = 0;
    if (r === 0) {
      fv = monthlyContribution * n;
    } else {
      fv = monthlyContribution * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
    }

    const totalDeposits = monthlyContribution * n;
    const totalInterest = Math.max(0, fv - totalDeposits);

    const graphData: { age: number; deposits: number; total: number }[] = [];
    const interval = Math.max(1, Math.ceil(yearsToGrow / 10));

    for (let y = 0; y <= yearsToGrow; y += y === yearsToGrow ? 999 : interval) {
      const curY = Math.min(y, yearsToGrow);
      const curN = curY * 12;
      let curFv = 0;
      if (r === 0) {
        curFv = monthlyContribution * curN;
      } else {
        curFv = monthlyContribution * ((Math.pow(1 + r, curN) - 1) / r) * (1 + r);
      }
      
      const curDeposits = monthlyContribution * curN;
      
      graphData.push({
        age: currentAge + curY,
        deposits: curDeposits,
        total: Math.round(curFv),
      });

      if (curY === yearsToGrow) break;
    }

    return {
      totalDeposits,
      totalInterest,
      futureValue: fv,
      graphData,
    };
  }, [monthlyContribution, currentAge, retirementAge, returnRate, yearsToGrow]);

  const maxTotal = calculations.graphData.length > 0 
    ? Math.max(...calculations.graphData.map(d => d.total), 1000) 
    : 1000;

  const width = 500;
  const height = 200;
  const padding = 25;

  const points = useMemo(() => {
    if (calculations.graphData.length === 0) return '';
    return calculations.graphData
      .map((d, index) => {
        const x = padding + (index / (calculations.graphData.length - 1)) * (width - 2 * padding);
        const y = height - padding - (d.total / maxTotal) * (height - 2 * padding);
        return `${x},${y}`;
      })
      .join(' ');
  }, [calculations.graphData, maxTotal]);

  const depositPoints = useMemo(() => {
    if (calculations.graphData.length === 0) return '';
    return calculations.graphData
      .map((d, index) => {
        const x = padding + (index / (calculations.graphData.length - 1)) * (width - 2 * padding);
        const y = height - padding - (d.deposits / maxTotal) * (height - 2 * padding);
        return `${x},${y}`;
      })
      .join(' ');
  }, [calculations.graphData, maxTotal]);

  const fillPoints = useMemo(() => {
    if (points === '') return '';
    const firstX = padding;
    const lastX = width - padding;
    const baseY = height - padding;
    return `${firstX},${baseY} ${points} ${lastX},${baseY}`;
  }, [points]);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <section id="assessment-widget" className="animate-in fade-in duration-300 w-full mb-12">
      {/* Animated wave keyframes injected via style tag */}
      <style>{`
        @keyframes waveFlow1 {
          0%   { d: path("M0,180 L1440,180 L1440,35 Q1150,-15 900,80 Q650,170 350,105 Q150,55 0,135 Z"); }
          33%  { d: path("M0,180 L1440,180 L1440,50 Q1200,10 950,90 Q700,160 400,95 Q180,45 0,120 Z"); }
          66%  { d: path("M0,180 L1440,180 L1440,25 Q1100,-25 860,75 Q600,165 320,115 Q120,65 0,150 Z"); }
          100% { d: path("M0,180 L1440,180 L1440,35 Q1150,-15 900,80 Q650,170 350,105 Q150,55 0,135 Z"); }
        }
        .wave-fill { animation: waveFlow1 2.5s ease-in-out infinite; }
      `}</style>

      {/* Container blue layout */}
      <div 
        id="plans-gradient-container"
        className="w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] border-b border-[#0d649c]/40 overflow-visible mt-0 mb-24 md:mb-32 py-12 md:py-16 px-4 sm:px-6 md:px-8 z-10 flex flex-col items-center"
        style={{ backgroundImage: 'linear-gradient(to bottom, #ffffff 0%, #1080C5 280px, #1080C5 100%)' }}
      >
        
        {/* Animated Wave shape on bottom */}
        <svg 
          className="absolute bottom-0 left-0 w-full h-16 sm:h-24 md:h-32 pointer-events-none translate-y-[98%] z-10 scale-y-[-1]" 
          viewBox="0 0 1440 180" 
          preserveAspectRatio="none"
        >
          <path 
            className="wave-fill"
            d="M0,180 L1440,180 L1440,35 Q1150,-15 900,80 Q650,170 350,105 Q150,55 0,135 Z" 
            fill="#1080C5" 
          />
        </svg>

        {/* Header Block */}
        <div className="max-w-7xl mx-auto w-full text-center space-y-3 mb-8 relative z-20 px-4 sm:px-6 lg:px-8">
          <span className="font-mono text-[10px] font-extrabold text-white bg-brand-blue border border-white/20 px-3 py-1 rounded-md uppercase tracking-wider inline-block">
            THE RETIREMENT INSTITUTE PLANS
          </span>
          <h2 className="font-sans font-black text-3xl sm:text-4.5xl text-white tracking-tight leading-none">
            Evaluate Your Retirement Readiness
          </h2>
          <p className="font-sans text-xs sm:text-sm text-slate-100 max-w-xl mx-auto leading-relaxed">
            Adjust your monthly savings and growth targets to test compound interest projections and secure your future estate floor.
          </p>
        </div>

        {/* Calculator Card — skeuomorphic dot-grid background */}
        <div className="w-full max-w-7xl relative z-20 px-4 sm:px-6 lg:px-8">
          <div
            className="relative overflow-hidden rounded-3xl p-6 md:p-8 shadow-2xl transition-all duration-300 hover:shadow-[0_30px_70px_rgba(0,0,0,0.22)]"
            style={{
              backgroundColor: '#f8fafc',
              border: '1px solid rgba(16,128,197,0.15)',
              boxShadow: '0 20px 60px rgba(0,0,0,0.18), inset 0 1px 0 rgba(255,255,255,0.9), inset 0 -1px 0 rgba(16,128,197,0.08)',
              backgroundImage: `
                radial-gradient(circle, rgba(16,128,197,0.18) 1.5px, transparent 1.5px)
              `,
              backgroundSize: '22px 22px',
            }}
          >
            {/* Subtle vignette overlay so dots fade at edges */}
            <div
              className="absolute inset-0 pointer-events-none rounded-3xl z-0"
              style={{
                background: 'radial-gradient(ellipse at center, transparent 40%, rgba(248,250,252,0.85) 100%)',
              }}
            />

            <div className="relative z-10">
              <div className="border-b border-gray-200/60 pb-5 mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2.5">
                  <TrendingUp className="h-6 w-6 text-[#1080C5] shrink-0" /> Compound Interest Projection Tool
                </h3>
                <p className="text-slate-500 text-xs mt-1 font-medium">
                  Estimate prospective market accumulations based on variable saving indices.
                </p>
              </div>
              <div className="flex items-center gap-1 bg-white/65 px-3 py-1.5 rounded-lg border border-gray-150 text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest leading-none">
                <span>LICENSED AUDIT PATH</span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Sliders Input Form */}
              <div className="lg:col-span-7 space-y-6">
                
                {/* Monthly Contribution */}
                <div className="bg-gradient-to-b from-slate-50 to-white p-4 rounded-2xl border border-slate-200 shadow-[0_2px_8px_rgba(0,0,0,0.06),inset_0_1px_0_rgba(255,255,255,0.9),inset_0_2px_4px_rgba(0,0,0,0.04)]">
                  <div className="flex justify-between items-center mb-2.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider font-sans flex items-center gap-1.5">
                      <CircleDollarSign className="h-4 w-4 text-[#1080C5]" />
                      Monthly Savings Contribution
                    </label>
                    <span className="text-lg font-black text-[#1080C5] font-mono drop-shadow-sm">
                      {formatCurrency(monthlyContribution)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="5000"
                    step="50"
                    value={monthlyContribution}
                    onChange={(e) => setMonthlyContribution(Number(e.target.value))}
                    className="w-full h-1.5 rounded-lg bg-gray-200 appearance-none cursor-pointer"
                    style={{ accentColor: '#1080C5' }}
                  />
                  <div className="flex justify-between text-[10px] font-bold text-slate-400 font-mono mt-1 px-1">
                    <span>$50/mo</span>
                    <span>$5,000/mo</span>
                  </div>
                </div>

                {/* Ages Dynamic Input */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-gradient-to-b from-slate-50 to-white p-4 rounded-2xl border border-slate-200 shadow-[0_2px_8px_rgba(0,0,0,0.06),inset_0_1px_0_rgba(255,255,255,0.9),inset_0_2px_4px_rgba(0,0,0,0.04)]">
                    <div className="flex justify-between items-center mb-2.5">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-wider font-sans flex items-center gap-1.5">
                        <CalendarRange className="h-4 w-4 text-[#1080C5]" />
                        Current Age
                      </label>
                      <span className="text-sm font-black text-slate-900 font-mono">
                        {currentAge} yrs
                      </span>
                    </div>
                    <input
                      type="range"
                      min="18"
                      max="79"
                      value={currentAge}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setCurrentAge(val);
                        if (val >= retirementAge) {
                          setRetirementAge(val + 5);
                        }
                      }}
                      className="w-full h-1.5 rounded-lg bg-gray-200 appearance-none cursor-pointer"
                      style={{ accentColor: '#1080C5' }}
                    />
                  </div>

                  <div className="bg-gradient-to-b from-slate-50 to-white p-4 rounded-2xl border border-slate-200 shadow-[0_2px_8px_rgba(0,0,0,0.06),inset_0_1px_0_rgba(255,255,255,0.9),inset_0_2px_4px_rgba(0,0,0,0.04)]">
                    <div className="flex justify-between items-center mb-2.5">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-wider font-sans flex items-center gap-1.5">
                        <TrendingUp className="h-4 w-4 text-[#1080C5]" />
                        Retirement Age
                      </label>
                      <span className="text-sm font-black text-slate-900 font-mono">
                        {retirementAge} yrs
                      </span>
                    </div>
                    <input
                      type="range"
                      min={currentAge + 1}
                      max="85"
                      value={retirementAge}
                      onChange={(e) => setRetirementAge(Number(e.target.value))}
                      className="w-full h-1.5 rounded-lg bg-gray-200 appearance-none cursor-pointer"
                      style={{ accentColor: '#1080C5' }}
                    />
                  </div>
                </div>

                {/* Projected Return Rate */}
                <div className="bg-gradient-to-b from-slate-50 to-white p-4 rounded-2xl border border-slate-200 shadow-[0_2px_8px_rgba(0,0,0,0.06),inset_0_1px_0_rgba(255,255,255,0.9),inset_0_2px_4px_rgba(0,0,0,0.04)]">
                  <div className="flex justify-between items-center mb-2.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider font-sans flex items-center gap-1.5">
                      <Percent className="h-4 w-4 text-[#1080C5]" />
                      Annual Return Target
                    </label>
                    <span className="text-lg font-black text-[#BCCA4B] font-mono drop-shadow-sm">
                      {returnRate}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="15"
                    step="0.5"
                    value={returnRate}
                    onChange={(e) => setReturnRate(Number(e.target.value))}
                    className="w-full h-1.5 rounded-lg bg-gray-200 appearance-none cursor-pointer"
                    style={{ accentColor: '#BCCA4B' }}
                  />
                  <div className="flex justify-between text-[10px] font-bold text-slate-400 font-mono mt-1 px-1">
                    <span>1% Avg</span>
                    <span>15% Aggressive</span>
                  </div>
                </div>

                {/* Stats bar */}
                <div className="bg-gradient-to-b from-[#deeef8] to-[#EAF3FA] border border-[#1080C5]/25 rounded-2xl p-4 grid grid-cols-3 gap-2 text-center shadow-[inset_0_2px_6px_rgba(0,0,0,0.08),0_1px_0_rgba(255,255,255,0.7)]">
                  <div>
                    <p className="text-[9px] uppercase font-bold text-[#1080C5]/70 tracking-wider">Total Saved</p>
                    <p className="text-xs sm:text-sm font-black text-slate-900 font-mono mt-0.5 drop-shadow-sm">
                      {formatCurrency(calculations.totalDeposits)}
                    </p>
                  </div>
                  <div className="border-x border-[#1080C5]/15">
                    <p className="text-[9px] uppercase font-bold text-[#1080C5]/70 tracking-wider">Growth Gain</p>
                    <p className="text-xs sm:text-sm font-black text-emerald-600 font-mono mt-0.5 drop-shadow-sm">
                      {formatCurrency(calculations.totalInterest)}
                    </p>
                  </div>
                  <div>
                    <p className="text-[9px] uppercase font-bold text-[#1080C5]/70 tracking-wider">Growth Span</p>
                    <p className="text-xs sm:text-sm font-black text-[#1080C5] font-mono mt-0.5 drop-shadow-sm">
                      {yearsToGrow} Years
                    </p>
                  </div>
                </div>

              </div>

              {/* Graphical representation & Action layout */}
              <div className="lg:col-span-5 flex flex-col justify-between">
                
                {/* SVG Graph block */}
                <div className="bg-gradient-to-br from-[#1080C5] to-[#0b5c88] border border-[#0d649c]/30 rounded-2xl p-4 sm:p-5 text-white shadow-xl flex-1 flex flex-col justify-between">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[9px] font-bold font-mono uppercase text-slate-200/90 tracking-widest">
                      Compound Cap Curve
                    </span>
                    <span className="text-[10px] font-bold text-[#BCCA4B] font-mono bg-white/15 px-2 py-0.5 rounded border border-white/10">
                      {currentAge} yr → {retirementAge} yr
                    </span>
                  </div>

                  <div className="my-2.5">
                    <p className="text-[9px] text-[#EAF3FA]/80 uppercase tracking-widest font-mono">Future Value Sum</p>
                    <span className="text-3xl sm:text-4xl font-black tracking-tight text-[#BCCA4B] font-mono block animate-pulse">
                      {formatCurrency(calculations.futureValue)}
                    </span>
                  </div>

                  {/* SVG Graph */}
                  <div className="relative w-full h-[120px] bg-white/10 backdrop-blur-sm rounded-xl overflow-hidden my-3 border border-white/10">
                    {yearsToGrow > 0 ? (
                      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full" preserveAspectRatio="none">
                        <defs>
                          <linearGradient id="growthGradFill" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#BCCA4B" stopOpacity="0.5" />
                            <stop offset="100%" stopColor="#BCCA4B" stopOpacity="0.0" />
                          </linearGradient>
                        </defs>
                        
                        {/* Grid Guides */}
                        <line x1={padding} y1={padding} x2={width - padding} y2={padding} stroke="rgba(255,255,255,0.08)" strokeDasharray="3,3" />
                        <line x1={padding} y1={height/2} x2={width - padding} y2={height/2} stroke="rgba(255,255,255,0.08)" strokeDasharray="3,3" />
                        <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="rgba(255,255,255,0.18)" />

                        {fillPoints && <polygon points={fillPoints} fill="url(#growthGradFill)" />}

                        {depositPoints && (
                          <polyline 
                            fill="none" 
                            stroke="rgba(255,255,255,0.4)" 
                            strokeWidth="2" 
                            strokeDasharray="4,4" 
                            points={depositPoints} 
                          />
                        )}
                        
                        {points && (
                          <polyline 
                            fill="none" 
                            stroke="#BCCA4B" 
                            strokeWidth="3.5" 
                            points={points} 
                          />
                        )}
                      </svg>
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-200 text-xs text-center p-4">
                        Ensure retirement age exceeds current age.
                      </div>
                    )}
                  </div>

                  {/* Legend */}
                  <div className="flex justify-between items-center text-[9px] font-bold text-[#EAF3FA]/90 font-mono mt-1 px-1">
                    <div className="flex items-center gap-1.5">
                      <span className="w-3.5 h-0.5 border-t border-dashed border-white/50 inline-block" />
                      <span>Regular Savings Basis</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="w-3.5 h-1 inline-block bg-[#BCCA4B]" />
                      <span>Guaranteed Compound Level</span>
                    </div>
                  </div>
                </div>

                {/* Action card */}
                <div className="bg-gradient-to-b from-white to-slate-50 border border-slate-200 shadow-[0_4px_12px_rgba(0,0,0,0.08),inset_0_1px_0_rgba(255,255,255,0.95)] rounded-2xl p-4 mt-4 flex flex-col justify-between items-start space-y-2.5">
                  <span className="font-mono text-[9px] font-extrabold text-[#1080C5] uppercase tracking-widest bg-[#1080C5]/10 border border-[#1080C5]/20 px-2.5 py-1 rounded-lg shadow-[inset_0_1px_2px_rgba(16,128,197,0.15)]">
                    Audit Alignment Coordinator
                  </span>
                  <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
                    Have an advisor review this specific projection target against tax-efficient fixed index annuities & Roth strategies.
                  </p>
                  <button
                    onClick={() => {
                      onCaptureLead(
                        'The Retirement Institute Specialism Match', 
                        `Retirement Compound Growth Audit (Target Projection: ${formatCurrency(calculations.futureValue)} at ${retirementAge} yrs)`
                      );
                    }}
                    className="w-full py-2.5 rounded-xl bg-gradient-to-b from-[#1080C5] to-[#0b6aab] hover:from-[#1388d0] hover:to-[#0e79c4] text-white font-sans text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center space-x-1 cursor-pointer shadow-[0_4px_12px_rgba(16,128,197,0.4),inset_0_1px_0_rgba(255,255,255,0.15),inset_0_-1px_0_rgba(0,0,0,0.15)] active:shadow-[inset_0_2px_4px_rgba(0,0,0,0.2)] active:scale-[0.99]"
                  >
                    <span>Request Professional Audit Match</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>

              </div>
            </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
