import { Helmet } from 'react-helmet-async';
import React, { useState, useEffect } from 'react';
import { Calculator, TrendingUp, Percent, ShieldCheck, BookOpen, ChevronLeft, ChevronRight, User, GraduationCap, Home, Baby, Activity, Shield, Briefcase, Compass, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';


// --- Retirement Income Calculator ---
const RetirementIncomeCalculator = () => {
  const [currentAge, setCurrentAge] = useState(55);
  const [retirementAge, setRetirementAge] = useState(65);
  const [currentSavings, setCurrentSavings] = useState(250000);
  const [monthlyContribution, setMonthlyContribution] = useState(500);
  const [expectedReturn, setExpectedReturn] = useState(6);

  const yearsToGrow = Math.max(0, retirementAge - currentAge);
  const rate = expectedReturn / 100 / 12;
  const months = yearsToGrow * 12;

  // FV = P(1+r)^n + PMT [ ( (1+r)^n - 1 ) / r ]
  const futureSavings = 
    currentSavings * Math.pow(1 + rate, months) + 
    (rate > 0 ? monthlyContribution * ((Math.pow(1 + rate, months) - 1) / rate) : monthlyContribution * months);

  const estimatedMonthlyIncome = (futureSavings * 0.04) / 12;

  return (
    <div className="space-y-6">
      <Helmet>
        <title>Planning Tools & Calculators | The Retirement Institute</title>
        <meta name="description" content="Interactive calculators for nest egg depletion, RMD estimation, and annuity payout analysis." />
        <link rel="canonical" href="https://theretirementinstitute.org/planning-tools" />
        <script type="application/ld+json">
          {JSON.stringify({"@context":"https://schema.org","@type":"WebPage","name":"Planning Tools & Calculators","description":"Interactive calculators for nest egg depletion, RMD estimation, and annuity payout analysis.","url":"https://theretirementinstitute.org/planning-tools"})}
        </script>
      </Helmet>
      <div className="border-b border-gray-200 pb-4">
        <h2 className="text-2xl font-serif font-black text-slate-900">Retirement Income Calculator</h2>
        <p className="text-sm text-slate-600 mt-1">Estimate your nest egg and potential income using the 4% rule.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-5">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Current Age: {currentAge}</label>
            <input type="range" min="18" max="80" value={currentAge} onChange={(e) => setCurrentAge(Number(e.target.value))} className="w-full accent-brand-blue" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Retirement Age: {retirementAge}</label>
            <input type="range" min="50" max="90" value={retirementAge} onChange={(e) => setRetirementAge(Number(e.target.value))} className="w-full accent-brand-blue" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Current Savings: ${currentSavings.toLocaleString()}</label>
            <input type="range" min="0" max="2000000" step="10000" value={currentSavings} onChange={(e) => setCurrentSavings(Number(e.target.value))} className="w-full accent-brand-blue" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Monthly Contribution: ${monthlyContribution.toLocaleString()}</label>
            <input type="range" min="0" max="5000" step="100" value={monthlyContribution} onChange={(e) => setMonthlyContribution(Number(e.target.value))} className="w-full accent-brand-blue" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Expected Return: {expectedReturn}%</label>
            <input type="range" min="1" max="12" step="1" value={expectedReturn} onChange={(e) => setExpectedReturn(Number(e.target.value))} className="w-full accent-brand-blue" />
          </div>
        </div>
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col justify-center text-center shadow-inner">
          <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-2">Estimated Nest Egg</h3>
          <p className="text-4xl font-black text-brand-blue mb-6">${Math.round(futureSavings).toLocaleString()}</p>
          
          <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-2">Estimated Monthly Income</h3>
          <p className="text-3xl font-bold text-brand-blue">${Math.round(estimatedMonthlyIncome).toLocaleString()}</p>
          <p className="text-xs text-slate-400 mt-4">*Based on a 4% annual withdrawal rate</p>
        </div>
      </div>
    </div>
  );
};

// --- RMD Calculator ---
const RMDCalculator = () => {
  const [age, setAge] = useState(73);
  const [balance, setBalance] = useState(500000);

  // Simplified IRS Uniform Lifetime Table (2022+) estimates for ages 73-90
  const getDistributionPeriod = (currentAge: number) => {
    if (currentAge < 73) return 0;
    const table: { [key: number]: number } = {
      73: 26.5, 74: 25.5, 75: 24.6, 76: 23.7, 77: 22.9, 78: 22.0, 79: 21.1,
      80: 20.2, 81: 19.4, 82: 18.5, 83: 17.7, 84: 16.8, 85: 16.0, 86: 15.2,
      87: 14.4, 88: 13.7, 89: 12.9, 90: 12.2
    };
    return table[currentAge] || 11.4; // 91+ simplified
  };

  const period = getDistributionPeriod(age);
  const rmd = period > 0 ? balance / period : 0;

  return (
    <div className="space-y-6">
      <div className="border-b border-gray-200 pb-4">
        <h2 className="text-2xl font-serif font-black text-slate-900">Required Minimum Distribution (RMD)</h2>
        <p className="text-sm text-slate-600 mt-1">Estimate your required withdrawals from retirement accounts.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Current Age: {age}</label>
            <input type="range" min="60" max="95" value={age} onChange={(e) => setAge(Number(e.target.value))} className="w-full accent-brand-blue" />
            {age < 73 && (
              <div className="flex items-center gap-2 mt-2 bg-blue-50/50 border border-brand-blue/10 p-2.5 rounded-lg">
                <Info className="w-4 h-4 text-brand-blue shrink-0" />
                <p className="text-xs text-slate-655 font-semibold">
                  RMDs typically begin at age 73.
                </p>
              </div>
            )}
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Account Balance: ${balance.toLocaleString()}</label>
            <input type="range" min="10000" max="3000000" step="10000" value={balance} onChange={(e) => setBalance(Number(e.target.value))} className="w-full accent-brand-blue" />
          </div>
        </div>
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col justify-center text-center shadow-inner">
          <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-2">Estimated RMD Amount</h3>
          <p className="text-5xl font-black text-brand-blue mb-2">
            {rmd > 0 ? `$${Math.round(rmd).toLocaleString()}` : '$0'}
          </p>
          {rmd > 0 && (
            <p className="text-sm text-slate-600 font-medium">Distribution Period: <span className="font-bold">{period} years</span></p>
          )}
          <p className="text-xs text-slate-400 mt-4">*Based on the IRS Uniform Lifetime Table</p>
        </div>
      </div>
    </div>
  );
};

// --- Annuity Calculator ---
const AnnuityCalculator = () => {
  const [premium, setPremium] = useState(100000);
  const [currentAge, setCurrentAge] = useState(60);
  const [startAge, setStartAge] = useState(65);

  const deferralYears = Math.max(0, startAge - currentAge);
  
  // Very simplified hypothetical payout logic: base 5% + 0.3% per deferral year
  const payoutRate = 0.05 + (deferralYears * 0.003);
  const annualIncome = premium * payoutRate;
  const monthlyIncome = annualIncome / 12;

  return (
    <div className="space-y-6">
      <div className="border-b border-gray-200 pb-4">
        <h2 className="text-2xl font-serif font-black text-slate-900">Annuity Income Estimator</h2>
        <p className="text-sm text-slate-600 mt-1">See how deferring payments can increase your guaranteed income.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Initial Premium: ${premium.toLocaleString()}</label>
            <input type="range" min="50000" max="1000000" step="10000" value={premium} onChange={(e) => setPremium(Number(e.target.value))} className="w-full accent-brand-blue" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Current Age: {currentAge}</label>
            <input type="range" min="50" max="80" value={currentAge} onChange={(e) => {
              const newAge = Number(e.target.value);
              setCurrentAge(newAge);
              if (newAge > startAge) setStartAge(newAge);
            }} className="w-full accent-brand-blue" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Income Start Age: {startAge}</label>
            <input type="range" min={currentAge} max="85" value={startAge} onChange={(e) => setStartAge(Number(e.target.value))} className="w-full accent-brand-blue" />
          </div>
        </div>
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col justify-center text-center shadow-inner">
          <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-2">Estimated Annual Income</h3>
          <p className="text-4xl font-black text-brand-blue mb-2">${Math.round(annualIncome).toLocaleString()}</p>
          <p className="text-sm text-slate-655 font-medium mb-6">Monthly: <span className="font-bold">${Math.round(monthlyIncome).toLocaleString()}</span></p>
          
          <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-2">Payout Rate</h3>
          <p className="text-2xl font-bold text-brand-blue">{(payoutRate * 100).toFixed(1)}%</p>
          <p className="text-xs text-slate-400 mt-4">*Hypothetical rates for educational purposes only.</p>
        </div>
      </div>
    </div>
  );
};

// --- Medicare Plan Finder ---
const MedicarePlanFinder = () => {
  const [preference, setPreference] = useState<'premiums' | 'out-of-pocket'>('premiums');
  const [travels, setTravels] = useState(false);
  const [needsDental, setNeedsDental] = useState(true);

  // Simple heuristic
  let recommendation = 'Medicare Advantage (Part C)';
  let reason = 'Advantage plans often include dental/vision and have lower monthly premiums.';
  
  if (preference === 'out-of-pocket' || travels) {
    recommendation = 'Medicare Supplement (Medigap) + Part D';
    reason = 'Medigap offers predictable out-of-pocket costs and no network restrictions, ideal for traveling.';
  }

  return (
    <div className="space-y-6">
      <div className="border-b border-gray-200 pb-4">
        <h2 className="text-2xl font-serif font-black text-slate-900">Medicare Plan Finder</h2>
        <p className="text-sm text-slate-600 mt-1">Answer a few questions to see which Medicare path might suit you best.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6 text-left">
          <div className="space-y-2.5">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">What is your primary cost concern?</label>
            <div className="grid grid-cols-1 gap-2">
              <button 
                onClick={() => setPreference('premiums')}
                className={`py-3 px-4 rounded-xl text-xs font-bold border transition-all text-left flex items-center justify-between ${preference === 'premiums' ? 'bg-[#EAF3FA] text-brand-blue border-brand-blue shadow-xs' : 'bg-white text-slate-655 border-slate-200 hover:border-brand-blue/30'}`}
              >
                <span>Lower Monthly Premiums</span>
              </button>
              <button 
                onClick={() => setPreference('out-of-pocket')}
                className={`py-3 px-4 rounded-xl text-xs font-bold border transition-all text-left flex items-center justify-between ${preference === 'out-of-pocket' ? 'bg-[#EAF3FA] text-brand-blue border-brand-blue shadow-xs' : 'bg-white text-slate-655 border-slate-200 hover:border-brand-blue/30'}`}
              >
                <span>Predictable Out-of-Pocket</span>
              </button>
            </div>
          </div>
          
          <div className="space-y-2.5">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Do you travel frequently?</label>
            <div className="grid grid-cols-2 gap-2">
              <button 
                onClick={() => setTravels(true)}
                className={`py-3 px-4 rounded-xl text-xs font-bold border transition-all text-center ${travels ? 'bg-[#EAF3FA] text-brand-blue border-brand-blue shadow-xs' : 'bg-white text-slate-655 border-slate-200 hover:border-brand-blue/30'}`}
              >
                Yes
              </button>
              <button 
                onClick={() => setTravels(false)}
                className={`py-3 px-4 rounded-xl text-xs font-bold border transition-all text-center ${!travels ? 'bg-[#EAF3FA] text-brand-blue border-brand-blue shadow-xs' : 'bg-white text-slate-655 border-slate-200 hover:border-brand-blue/30'}`}
              >
                No
              </button>
            </div>
          </div>

          <div className="space-y-2.5">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Need Dental/Vision?</label>
            <div className="grid grid-cols-2 gap-2">
              <button 
                onClick={() => setNeedsDental(true)}
                className={`py-3 px-4 rounded-xl text-xs font-bold border transition-all text-center ${needsDental ? 'bg-[#EAF3FA] text-brand-blue border-brand-blue shadow-xs' : 'bg-white text-slate-655 border-slate-200 hover:border-brand-blue/30'}`}
              >
                Yes
              </button>
              <button 
                onClick={() => setNeedsDental(false)}
                className={`py-3 px-4 rounded-xl text-xs font-bold border transition-all text-center ${!needsDental ? 'bg-[#EAF3FA] text-brand-blue border-brand-blue shadow-xs' : 'bg-white text-slate-655 border-slate-200 hover:border-brand-blue/30'}`}
              >
                No
              </button>
            </div>
          </div>
        </div>
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col justify-start text-left shadow-inner">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Suggested Path</h3>
          <p className="text-xl font-black text-brand-blue mb-4 leading-tight">{recommendation}</p>
          <div className="bg-white p-4 rounded-xl border border-slate-200 text-left">
            <p className="text-xs text-slate-700 leading-relaxed font-semibold">{reason}</p>
            {needsDental && recommendation.includes('Supplement') && (
              <div className="flex items-start gap-2 mt-3 bg-blue-50 border border-blue-100 p-2.5 rounded-lg">
                <ShieldCheck className="w-3.5 h-3.5 text-brand-blue shrink-0 mt-0.5" />
                <p className="text-[11px] text-slate-600 leading-normal font-semibold">
                  Note: You will need to purchase a separate stand-alone dental/vision policy.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Money for Life Planner ---
const MoneyForLifePlanner = ({ onCaptureLead }: { onCaptureLead?: (brandName: string, topicTitle: string) => void }) => {
  const [step, setStep] = useState(1);
  const [age, setAge] = useState(45);
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [lifeStage, setLifeStage] = useState<string>('Moving Up');
  const [priorities, setPriorities] = useState<string[]>([]);
  const [infoSearch, setInfoSearch] = useState('passively');
  const [experience, setExperience] = useState('short');
  const [riskPerception, setRiskPerception] = useState('uncertainty');
  const [emergencyFund, setEmergencyFund] = useState('3months');

  const lifeStages = [
    { id: 'Getting Started', label: 'Getting Started', desc: 'Starting my career, seeking financial independence' },
    { id: 'Moving Up', label: 'Moving Up', desc: 'Advancing in my career, accumulating assets, starting a family' },
    { id: 'Raising a Family', label: 'Raising a Family', desc: 'Managing household costs, saving for children\'s education' },
    { id: 'Preparing for Retirement', label: 'Preparing for Retirement', desc: 'Maximizing savings, shifting focus to asset preservation' },
    { id: 'Enjoying Retirement', label: 'Enjoying Retirement', desc: 'Preserving capital, organizing distributions, traveling' },
  ];

  const priorityOptions = [
    { id: 'studies', label: 'Further Studies', icon: GraduationCap, desc: 'Invest in educational advancement' },
    { id: 'property', label: 'Owning Property', icon: Home, desc: 'Buy a home or real estate' },
    { id: 'education', label: 'Children\'s Education', icon: Baby, desc: 'Fund tuition and schooling' },
    { id: 'health', label: 'Healthcare Protection', icon: Activity, desc: 'Cover medical costs & critical illness' },
    { id: 'insurance', label: 'Family Security', icon: Shield, desc: 'Protect heirs with life insurance' },
    { id: 'business', label: 'Grow a Business', icon: Briefcase, desc: 'Fund entrepreneurial ventures' },
    { id: 'travel', label: 'Travel & Leisure', icon: Compass, desc: 'Plan vacations and bucket lists' },
    { id: 'wealth', label: 'Wealth Accumulation', icon: TrendingUp, desc: 'Grow capital with high yield assets' },
  ];

  const handlePriorityToggle = (id: string) => {
    if (priorities.includes(id)) {
      setPriorities(priorities.filter(p => p !== id));
    } else {
      if (priorities.length < 3) {
        setPriorities([...priorities, id]);
      }
    }
  };

  const calculateProfile = () => {
    let score = 0;
    score += infoSearch === 'actively' ? 2 : infoSearch === 'passively' ? 1 : 0;
    score += experience === 'long' ? 3 : experience === 'medium' ? 2 : experience === 'short' ? 1 : 0;
    score += riskPerception === 'growth' ? 3 : riskPerception === 'gain' ? 2 : riskPerception === 'uncertainty' ? 1 : 0;
    score += emergencyFund === '6months' ? 3 : emergencyFund === '3months' ? 2 : emergencyFund === '1month' ? 1 : 0;

    if (score <= 3) {
      return {
        title: 'Conservative Preserver',
        description: 'You prioritize capital preservation and safety. Your ideal blueprint features guaranteed-income annuities, fixed income, and robust medical gap insurance.',
        risk: 'Low Risk Tolerance',
      };
    } else if (score <= 7) {
      return {
        title: 'Balanced Growth Planner',
        description: 'You seek a balance between moderate growth and downside security. Your ideal blueprint combines indexed growth products with structured retirement distribution accounts.',
        risk: 'Moderate Risk Tolerance',
      };
    } else {
      return {
        title: 'Proactive Wealth Builder',
        description: 'You focus on long-term accumulation and understand market volatility. Your ideal blueprint blends tax-deferred compounding vehicles with high-growth assets.',
        risk: 'Higher Risk Tolerance',
      };
    }
  };

  const profile = calculateProfile();

  const getRecommendations = () => {
    const recs: string[] = [];
    priorities.forEach(p => {
      if (p === 'studies') recs.push('Allocate a dedicated tax-advantaged account for tuition costs.');
      if (p === 'property') recs.push('Optimize cash reserves to lock in property acquisition without liquidating long-term funds.');
      if (p === 'education') recs.push('Establish a 529 plan or educational trust early to lock in high compounding interest.');
      if (p === 'health') recs.push('Maximize Health Savings Account (HSA) contributions and audit Medicare gap limits.');
      if (p === 'insurance') recs.push('Secure permanent or term life policy coverage to establish a secure estate floor.');
      if (p === 'business') recs.push('Incorporate business asset protection to shield your personal retirement accounts.');
      if (p === 'travel') recs.push('Design a dedicated travel bucket schedule utilizing off-peak senior discounts.');
      if (p === 'wealth') recs.push('Utilize low-fee Roth IRA conversions to minimize drag from taxable distributions.');
    });
    if (recs.length === 0) {
      recs.push('Audit your current budget to establish a 3-to-6 month liquid emergency fund.');
      recs.push('Consult a licensed advisor to establish your basic legacy goals.');
    }
    return recs;
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-gray-200 pb-4">
        <h2 className="text-2xl font-serif font-black text-slate-900">Money for Life Planner</h2>
        <p className="text-sm text-slate-600 mt-1">Design a customized roadmap for retirement readiness, savings, and estate floor planning.</p>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-100 rounded-full h-2 flex overflow-hidden">
        {[1, 2, 3, 4, 5].map((s) => (
          <div
            key={s}
            className={`flex-1 h-full transition-colors duration-300 ${
              s <= step ? 'bg-brand-blue border-r border-white last:border-r-0' : 'bg-slate-200'
            }`}
          />
        ))}
      </div>
      <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">
        <span>Step {step} of 5</span>
        <span>
          {step === 1 && 'Character & Age'}
          {step === 2 && 'Life Stage'}
          {step === 3 && 'Financial Priorities'}
          {step === 4 && 'Investor Behavior'}
          {step === 5 && 'Your Blueprint'}
        </span>
      </div>

      <div>
        <div className="py-4">
          {step === 1 && (
            <div className="space-y-6 animate-fade-in text-left">
              <h3 className="text-base font-bold text-slate-800">First, select your character avatar and age to begin:</h3>
              <div className="grid grid-cols-2 gap-4 max-w-md">
                <button
                  onClick={() => setGender('male')}
                  className={`p-5 rounded-2xl border flex flex-col items-center gap-3 transition-all ${
                    gender === 'male'
                      ? 'border-brand-blue bg-[#EAF3FA] shadow-xs'
                      : 'border-slate-200 bg-white hover:border-brand-blue/40'
                  }`}
                >
                  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-14 w-14 text-brand-blue">
                    <circle cx="32" cy="32" r="30" stroke="currentColor" strokeWidth="2" strokeDasharray="3 3" opacity="0.4"/>
                    <circle cx="32" cy="23" r="9" fill="currentColor"/>
                    <path d="M16 48C16 41.3726 21.3726 36 28 36H36C42.6274 36 48 41.3726 48 48V52H16V48Z" fill="currentColor" opacity="0.85"/>
                    <path d="M32 36L29 42H35L32 36Z" fill="#EAF3FA"/>
                    <path d="M31 42H33V50H31V42Z" fill="#EAF3FA"/>
                  </svg>
                  <span className="font-bold text-sm text-slate-800">Male Planner</span>
                </button>
                <button
                  onClick={() => setGender('female')}
                  className={`p-5 rounded-2xl border flex flex-col items-center gap-3 transition-all ${
                    gender === 'female'
                      ? 'border-brand-blue bg-[#EAF3FA] shadow-xs'
                      : 'border-slate-200 bg-white hover:border-brand-blue/40'
                  }`}
                >
                  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-14 w-14 text-brand-blue">
                    <circle cx="32" cy="32" r="30" stroke="currentColor" strokeWidth="2" strokeDasharray="3 3" opacity="0.4"/>
                    <path d="M22 23C22 16.5 26 13.5 32 13.5C38 13.5 42 16.5 42 23C42 26 41 28 40 30L42 35H22L24 30C23 28 22 26 22 23Z" fill="currentColor" opacity="0.35"/>
                    <circle cx="32" cy="24" r="8" fill="currentColor"/>
                    <path d="M16 48C16 41.3726 21.3726 36 28 36H36C42.6274 36 48 41.3726 48 48V52H16V48Z" fill="currentColor" opacity="0.85"/>
                    <path d="M28 36C28 38.2 30 40 32 40C34 40 36 38.2 36 36" stroke="#EAF3FA" strokeWidth="2"/>
                  </svg>
                  <span className="font-bold text-sm text-slate-800">Female Planner</span>
                </button>
              </div>

              <div className="space-y-2 max-w-xl pt-4">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Current Age: <span className="text-brand-blue font-bold text-sm">{age} years old</span>
                </label>
                <input
                  type="range"
                  min="18"
                  max="80"
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="w-full accent-brand-blue"
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4 animate-fade-in text-left">
              <h3 className="text-base font-bold text-slate-800">Which description best fits your current situation?</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {lifeStages.map((stage) => (
                  <button
                    key={stage.id}
                    onClick={() => setLifeStage(stage.id)}
                    className={`p-4 rounded-xl border text-left transition-all ${
                      lifeStage === stage.id
                        ? 'border-brand-blue bg-brand-blue/5 shadow-xs'
                        : 'border-slate-200 bg-white hover:border-brand-blue/40'
                    }`}
                  >
                    <p className="font-bold text-sm text-slate-900">{stage.label}</p>
                    <p className="text-xs text-slate-500 mt-1">{stage.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4 animate-fade-in text-left">
              <div className="flex justify-between items-center">
                <h3 className="text-base font-bold text-slate-800">What are your top 3 financial priorities?</h3>
                <span className="text-xs font-mono font-bold bg-[#EAF3FA] text-brand-blue px-2.5 py-1 rounded-full">
                  {priorities.length} / 3 Selected
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {priorityOptions.map((opt) => {
                  const selected = priorities.includes(opt.id);
                  const disabled = !selected && priorities.length >= 3;
                  const Icon = opt.icon;
                  return (
                    <button
                      key={opt.id}
                      disabled={disabled}
                      onClick={() => handlePriorityToggle(opt.id)}
                      className={`p-4 rounded-2xl border text-left transition-all flex items-center ${
                        selected
                          ? 'border-brand-blue bg-[#EAF3FA]/50 shadow-xs'
                          : disabled
                          ? 'border-slate-100 bg-slate-50/50 opacity-50 cursor-not-allowed'
                          : 'border-slate-200 bg-white hover:border-brand-blue/40'
                      }`}
                    >
                      <div className="flex items-center gap-4 w-full">
                        <div className="h-12 w-12 rounded-full bg-[#EAF3FA] border border-[#1080C5]/10 flex items-center justify-center shrink-0">
                          <Icon className="h-5 w-5 text-brand-blue" />
                        </div>
                        <div className="space-y-0.5">
                          <p className="font-bold text-sm text-slate-900">{opt.label}</p>
                          <p className="text-xs text-slate-500 leading-normal">{opt.desc}</p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
              {priorities.length < 3 && (
                <div className="flex items-center gap-2 bg-blue-50 border border-blue-100 p-2.5 rounded-lg w-fit">
                  <Info className="w-4 h-4 text-brand-blue shrink-0" />
                  <p className="text-xs text-slate-655 font-semibold">Please select exactly 3 priorities to proceed.</p>
                </div>
              )}
            </div>
          )}

          {step === 4 && (
            <div className="space-y-5 animate-fade-in text-left">
              <h3 className="text-base font-bold text-slate-800">Understand your relationship with money and investing:</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">How active are you in seeking financial info?</label>
                  <select
                    value={infoSearch}
                    onChange={(e) => setInfoSearch(e.target.value)}
                    className="w-full p-2.5 border border-slate-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue"
                  >
                    <option value="none">Not at all active</option>
                    <option value="passively">Passively seek advice</option>
                    <option value="actively">Actively research & monitor</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">How much investment experience do you have?</label>
                  <select
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    className="w-full p-2.5 border border-slate-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue"
                  >
                    <option value="none">None — raw beginner</option>
                    <option value="short">Short term (under 2 years)</option>
                    <option value="medium">Medium term (2 to 5 years)</option>
                    <option value="long">Long term (over 5 years)</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">How do you perceive financial risk?</label>
                  <select
                    value={riskPerception}
                    onChange={(e) => setRiskPerception(e.target.value)}
                    className="w-full p-2.5 border border-slate-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue"
                  >
                    <option value="danger">Danger to be avoided at all costs</option>
                    <option value="uncertainty">Uncertainty with possible loss</option>
                    <option value="gain">Opportunity for positive gain</option>
                    <option value="growth">Essential driver of growth</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Emergency fund coverage:</label>
                  <select
                    value={emergencyFund}
                    onChange={(e) => setEmergencyFund(e.target.value)}
                    className="w-full p-2.5 border border-slate-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue"
                  >
                    <option value="none">No liquid emergency savings</option>
                    <option value="1month">Under 1 month of coverage</option>
                    <option value="3months">3 months of coverage</option>
                    <option value="6months">6 months or more of coverage</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-6 animate-fade-in text-left">
              <div className="bg-[#EAF3FA] border border-[#1080C5]/20 p-5 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <span className="font-mono text-[9px] font-black text-brand-blue uppercase tracking-widest bg-white px-2.5 py-1 rounded shadow-3xs">
                    PLANNER BLUEPRINT GENERATED
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 mt-2 flex items-center gap-2">
                    Investor Profile: {profile.title}
                  </h3>
                  <p className="text-xs text-slate-655 mt-1 max-w-xl leading-relaxed">{profile.description}</p>
                </div>
                <div className="text-left md:text-right shrink-0">
                  <span className="text-[9px] text-slate-400 font-mono uppercase tracking-wider block">Life Stage</span>
                  <span className="font-serif font-black text-sm text-brand-blue block">{lifeStage}</span>
                  <span className="text-[9px] text-slate-400 font-mono uppercase tracking-wider block mt-1">Age Bracket</span>
                  <span className="font-bold text-xs text-slate-800 block">{age} Years Old</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-3 shadow-inner">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Selected Priorities</h4>
                  <ul className="space-y-3">
                    {priorities.map((id) => {
                      const opt = priorityOptions.find(o => o.id === id);
                      if (!opt) return null;
                      const Icon = opt.icon;
                      return (
                        <li key={id} className="flex items-center gap-3 text-sm font-bold text-slate-800">
                          <div className="h-9 w-9 rounded-full bg-[#EAF3FA] border border-[#1080C5]/10 flex items-center justify-center shrink-0">
                            <Icon className="w-4.5 h-4.5 text-brand-blue" />
                          </div>
                          <span>{opt.label}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Recommended Actions</h4>
                  <ul className="space-y-2.5">
                    {getRecommendations().map((rec, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-655 leading-relaxed">
                        <span className="h-2 w-2 rounded-full bg-[#1080C5] shrink-0 mt-1.5" />
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="bg-gradient-to-r from-brand-blue/10 to-brand-blue/5 border border-brand-blue/20 p-5 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="space-y-1">
                  <h4 className="font-bold text-sm text-slate-900">Receive Your Printed Blueprint PDF</h4>
                  <p className="text-xs text-slate-550 leading-relaxed max-w-md">Our licensed coordinators will package this profile with corresponding Medigap & indexed annuity rates to match your priorities.</p>
                </div>
                <button
                  onClick={() => {
                    if (onCaptureLead) {
                      onCaptureLead(
                        'The Retirement Institute Specialism Match',
                        `Money for Life Blueprint Audit (Stage: ${lifeStage}, Profile: ${profile.title}, Age: ${age})`
                      );
                    }
                  }}
                  className="px-5 py-2.5 bg-brand-blue hover:bg-brand-blue/90 text-white font-mono text-[9px] font-black uppercase tracking-wider rounded-xl cursor-pointer transition-colors shadow-sm shrink-0"
                >
                  Request Blueprint Audit
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="flex justify-between items-center border-t border-slate-100 pt-4 mt-4">
          <button
            type="button"
            disabled={step === 1}
            onClick={() => setStep(step - 1)}
            className={`px-4 py-2 border rounded-xl text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
              step === 1
                ? 'border-slate-100 text-slate-300 bg-slate-50 cursor-not-allowed'
                : 'border-slate-200 text-slate-600 bg-white hover:bg-slate-50'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back</span>
          </button>
          
          {step < 5 ? (
            <button
              type="button"
              disabled={step === 3 && priorities.length < 3}
              onClick={() => setStep(step + 1)}
              className={`px-5 py-2.5 rounded-xl text-white font-mono text-[9px] font-black uppercase tracking-wider transition-all flex items-center gap-1 cursor-pointer ${
                step === 3 && priorities.length < 3
                  ? 'bg-slate-300 cursor-not-allowed'
                  : 'bg-brand-blue hover:bg-brand-blue/90 shadow-sm'
              }`}
            >
              <span>Continue</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setStep(1);
                setPriorities([]);
              }}
              className="px-5 py-2.5 bg-brand-blue hover:bg-brand-blue/90 text-white font-mono text-[9px] font-black uppercase tracking-wider rounded-xl cursor-pointer shadow-sm transition-all"
            >
              Start Over
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

// --- Social Security Benefits Calculator ---
const SocialSecurityCalculator = ({ onCaptureLead }: { onCaptureLead?: (brandName: string, topicTitle: string) => void }) => {
  const [step, setStep] = useState(1); // 1 = Inputs, 2 = Results
  
  // User Inputs
  const [dob, setDob] = useState('1965-06-15');
  const [salary, setSalary] = useState(75000);
  const [maritalStatus, setMaritalStatus] = useState<'single' | 'married' | 'divorced'>('single');
  
  // Spouse Inputs
  const [spouseDob, setSpouseDob] = useState('1967-09-20');
  const [spouseSalary, setSpouseSalary] = useState(50000);
  
  // Divorced Inputs
  const [marriageLength, setMarriageLength] = useState<'10plus' | 'under10'>('10plus');
  
  // Claiming Ages (default to calculated FRA)
  const [userClaimingAge, setUserClaimingAge] = useState(67);
  const [spouseClaimingAge, setSpouseClaimingAge] = useState(67);

  // Parse DOB years
  const getBirthYear = (dateStr: string) => {
    const parts = dateStr.split('-');
    if (parts.length === 3) {
      return parseInt(parts[0], 10);
    }
    return 1965; // fallback
  };

  const userBirthYear = getBirthYear(dob);
  const spouseBirthYear = getBirthYear(spouseDob);

  // FRA structures
  const calculateFRA = (birthYear: number) => {
    if (birthYear <= 1954) return { age: 66, months: 0 };
    if (birthYear === 1955) return { age: 66, months: 2 };
    if (birthYear === 1956) return { age: 66, months: 4 };
    if (birthYear === 1957) return { age: 66, months: 6 };
    if (birthYear === 1958) return { age: 66, months: 8 };
    if (birthYear === 1959) return { age: 66, months: 10 };
    return { age: 67, months: 0 }; // 1960 and later
  };

  const userFRAObj = calculateFRA(userBirthYear);
  const spouseFRAObj = calculateFRA(spouseBirthYear);

  const getFRAInYears = (fra: { age: number, months: number }) => fra.age + fra.months / 12;
  const userFRAInYears = getFRAInYears(userFRAObj);
  const spouseFRAInYears = getFRAInYears(spouseFRAObj);

  // Set default claiming ages to FRA on mount or DOB changes
  useEffect(() => {
    setUserClaimingAge(Math.ceil(userFRAInYears));
  }, [dob]);

  useEffect(() => {
    setSpouseClaimingAge(Math.ceil(spouseFRAInYears));
  }, [spouseDob]);

  // Primary Insurance Amount calculations (2026 bend points)
  const calculatePIA = (annualSalary: number) => {
    const maxTaxableEarnings = 184500;
    const s = Math.min(annualSalary, maxTaxableEarnings);
    const aime = s / 12;
    const bend1 = 1286;
    const bend2 = 7749;
    
    let pia = 0;
    if (aime <= bend1) {
      pia = aime * 0.9;
    } else if (aime <= bend2) {
      pia = bend1 * 0.9 + (aime - bend1) * 0.32;
    } else {
      pia = bend1 * 0.9 + (bend2 - bend1) * 0.32 + (aime - bend2) * 0.15;
    }
    return Math.round(pia);
  };

  const userPIA = calculatePIA(salary);
  const spousePIA = calculatePIA(spouseSalary);

  // Retirement Benefit calculation
  const calculateBenefit = (pia: number, claimingAge: number, fraInYears: number) => {
    const monthsDiff = (claimingAge - fraInYears) * 12;
    if (monthsDiff < 0) {
      const monthsEarly = -monthsDiff;
      const first36Reduction = Math.min(monthsEarly, 36) * (5 / 9 / 100);
      const additionalReduction = Math.max(0, monthsEarly - 36) * (5 / 12 / 100);
      const totalReduction = first36Reduction + additionalReduction;
      return Math.max(0, Math.round(pia * (1 - totalReduction)));
    } else if (monthsDiff > 0) {
      const maxMonthsLate = Math.min(monthsDiff, (70 - fraInYears) * 12);
      const totalIncrease = maxMonthsLate * (8 / 12 / 100);
      return Math.round(pia * (1 + totalIncrease));
    }
    return pia;
  };

  // Spousal Benefit calculation
  const calculateSpousal = (spousePIA: number, ownFRAInYears: number, ownClaimingAge: number) => {
    const baseSpousal = spousePIA * 0.5;
    const monthsDiff = (ownClaimingAge - ownFRAInYears) * 12;
    if (monthsDiff < 0) {
      const monthsEarly = -monthsDiff;
      const first36Reduction = Math.min(monthsEarly, 36) * (25 / 36 / 100);
      const additionalReduction = Math.max(0, monthsEarly - 36) * (5 / 12 / 100);
      const totalReduction = first36Reduction + additionalReduction;
      return Math.max(0, Math.round(baseSpousal * (1 - totalReduction)));
    }
    return baseSpousal;
  };

  // User values
  const user62 = calculateBenefit(userPIA, 62, userFRAInYears);
  const userFRAVal = calculateBenefit(userPIA, userFRAInYears, userFRAInYears);
  const user70 = calculateBenefit(userPIA, 70, userFRAInYears);

  // Spouse values
  const spouse62 = calculateBenefit(spousePIA, 62, spouseFRAInYears);
  const spouseFRAVal = calculateBenefit(spousePIA, spouseFRAInYears, spouseFRAInYears);
  const spouse70 = calculateBenefit(spousePIA, 70, spouseFRAInYears);

  // Current selected age calculations
  const currentUserBenefit = calculateBenefit(userPIA, userClaimingAge, userFRAInYears);
  const currentSpouseBenefit = calculateBenefit(spousePIA, spouseClaimingAge, spouseFRAInYears);

  // Max spousal eligibility calculations
  const userSpousalVal = calculateSpousal(spousePIA, userFRAInYears, userClaimingAge);
  const spouseSpousalVal = calculateSpousal(userPIA, spouseFRAInYears, spouseClaimingAge);

  const bestUserBenefit = maritalStatus === 'married' ? Math.max(currentUserBenefit, userSpousalVal) : currentUserBenefit;
  const bestSpouseBenefit = maritalStatus === 'married' ? Math.max(currentSpouseBenefit, spouseSpousalVal) : currentSpouseBenefit;

  const userUsesSpousal = maritalStatus === 'married' && userSpousalVal > currentUserBenefit;
  const spouseUsesSpousal = maritalStatus === 'married' && spouseSpousalVal > currentSpouseBenefit;

  const totalMonthlyCheck = bestUserBenefit + (maritalStatus === 'married' ? bestSpouseBenefit : 0);

  return (
    <div className="space-y-6">
      <div className="border-b border-gray-200 pb-4">
        <h2 className="text-2xl font-serif font-black text-slate-900">Social Security Benefits Calculator</h2>
        <p className="text-sm text-slate-600 mt-1">Estimate your retirement check based on claiming age, salary, and marital status.</p>
      </div>

      {step === 1 ? (
        // Step 1: Input Form
        <div className="space-y-6 animate-fade-in text-left">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* User Info */}
            <div className="space-y-5">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Your Information</h3>
              
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Date of Birth</label>
                <input
                  type="date"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  className="w-full p-3 border border-slate-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue"
                />
                <span className="text-[10px] text-slate-400 mt-1 block">Full Retirement Age for your birth year is {userFRAObj.age} years {userFRAObj.months > 0 ? `and ${userFRAObj.months} months` : ''}.</span>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-xs font-bold text-slate-705 uppercase tracking-wider">Current Annual Salary: ${salary.toLocaleString()}</label>
                  {salary >= 184500 && (
                    <span className="text-[9px] font-mono font-bold bg-[#EAF3FA] text-brand-blue px-2 py-0.5 rounded-full">
                      Capped at 2026 Max Wage Base
                    </span>
                  )}
                </div>
                <input
                  type="range"
                  min="10000"
                  max="200000"
                  step="5000"
                  value={salary}
                  onChange={(e) => setSalary(Number(e.target.value))}
                  className="w-full accent-brand-blue mb-1"
                />
                <input
                  type="number"
                  value={salary}
                  onChange={(e) => setSalary(Number(e.target.value))}
                  className="w-full p-2.5 border border-slate-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue"
                  placeholder="Or enter amount"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-705 uppercase tracking-wider mb-2">Marital Status</label>
                <select
                  value={maritalStatus}
                  onChange={(e) => setMaritalStatus(e.target.value as any)}
                  className="w-full p-3 border border-slate-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue"
                >
                  <option value="single">Single / Never Married / Widowed</option>
                  <option value="married">Married</option>
                  <option value="divorced">Divorced</option>
                </select>
              </div>
            </div>

            {/* Conditional Spouse or Divorced Info */}
            <div className="space-y-5 bg-slate-50 border border-slate-200 rounded-2xl p-5 shadow-inner flex flex-col justify-start">
              {maritalStatus === 'single' && (
                <div className="h-full flex flex-col items-center justify-center text-center p-4">
                  <User className="w-12 h-12 text-slate-300 mb-2" />
                  <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                    Social Security benefits are calculated based on your personal earnings history. No spousal benefits apply.
                  </p>
                </div>
              )}

              {maritalStatus === 'married' && (
                <div className="space-y-4 animate-fade-in text-left w-full">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Spouse's Information</h3>
                  
                  <div>
                    <label className="block text-[11px] font-bold text-slate-705 uppercase tracking-wider mb-2">Spouse Date of Birth</label>
                    <input
                      type="date"
                      value={spouseDob}
                      onChange={(e) => setSpouseDob(e.target.value)}
                      className="w-full p-3 border border-slate-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue"
                    />
                    <span className="text-[10px] text-slate-400 mt-1 block">Spouse FRA is {spouseFRAObj.age} years {spouseFRAObj.months > 0 ? `and ${spouseFRAObj.months} months` : ''}.</span>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="block text-[11px] font-bold text-slate-705 uppercase tracking-wider">Spouse Annual Salary: ${spouseSalary.toLocaleString()}</label>
                      {spouseSalary >= 184500 && (
                        <span className="text-[9px] font-mono font-bold bg-white text-brand-blue px-2 py-0.5 rounded-full border border-brand-blue/20">
                          Capped at Max
                        </span>
                      )}
                    </div>
                    <input
                      type="range"
                      min="10000"
                      max="200000"
                      step="5000"
                      value={spouseSalary}
                      onChange={(e) => setSpouseSalary(Number(e.target.value))}
                      className="w-full accent-brand-blue mb-1"
                    />
                    <input
                      type="number"
                      value={spouseSalary}
                      onChange={(e) => setSpouseSalary(Number(e.target.value))}
                      className="w-full p-2.5 border border-slate-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue"
                      placeholder="Or enter amount"
                    />
                  </div>
                </div>
              )}

              {maritalStatus === 'divorced' && (
                <div className="space-y-4 animate-fade-in text-left w-full">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Divorce Qualification Check</h3>
                  
                  <div>
                    <label className="block text-[11px] font-bold text-slate-705 uppercase tracking-wider mb-2">Length of Marriage</label>
                    <select
                      value={marriageLength}
                      onChange={(e) => setMarriageLength(e.target.value as any)}
                      className="w-full p-3 border border-slate-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue"
                    >
                      <option value="10plus">Married 10 years or more</option>
                      <option value="under10">Married less than 10 years</option>
                    </select>
                  </div>

                  {marriageLength === 'under10' ? (
                    <div className="flex items-start gap-2.5 bg-red-50 border border-red-100 p-3 rounded-xl">
                      <Info className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                      <p className="text-[11px] text-red-700 font-semibold leading-relaxed">
                        If your marriage lasted less than 10 years, you are generally not eligible for benefits based on your ex-spouse's earnings record.
                      </p>
                    </div>
                  ) : (
                    <div className="flex items-start gap-2.5 bg-blue-50 border border-brand-blue/15 p-3 rounded-xl">
                      <ShieldCheck className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                      <p className="text-[11px] text-slate-700 font-semibold leading-relaxed">
                        Since your marriage lasted 10 years or more, you may qualify for benefits on your ex-spouse's record (up to 50% of their FRA benefit) if your own benefit is lower.
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="flex justify-end pt-4 border-t border-slate-100">
            <button
              onClick={() => setStep(2)}
              className="px-6 py-3 bg-brand-blue hover:bg-brand-blue/90 text-white font-mono text-[10px] font-black uppercase tracking-wider rounded-xl cursor-pointer transition-colors shadow-md flex items-center gap-1 active:scale-95"
            >
              <span>Calculate Estimates</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        // Step 2: Calculation Results
        <div className="space-y-6 animate-fade-in text-left">
          
          {/* Top Level Summary Card */}
          <div className="bg-[#EAF3FA] border border-[#1080C5]/20 p-5 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <span className="font-mono text-[9px] font-black text-brand-blue uppercase tracking-widest bg-white px-2.5 py-1 rounded shadow-3xs">
                ESTIMATED MONTHLY RETIREMENT PAYCHECK
              </span>
              <h3 className="text-3xl font-black text-slate-900 mt-2 flex items-center gap-2">
                ${totalMonthlyCheck.toLocaleString()}/mo
              </h3>
              <p className="text-xs text-slate-655 mt-1 max-w-xl leading-relaxed">
                {maritalStatus === 'married' 
                  ? `Combined retirement check with you claiming at age ${userClaimingAge} ($${bestUserBenefit.toLocaleString()}) and your spouse claiming at age ${spouseClaimingAge} ($${bestSpouseBenefit.toLocaleString()}).`
                  : `Your estimated monthly benefit claiming at age ${userClaimingAge}.`}
              </p>
            </div>
            
            <div className="text-left md:text-right shrink-0">
              <span className="text-[9px] text-slate-400 font-mono uppercase tracking-wider block">Full Retirement Age</span>
              <span className="font-serif font-black text-sm text-brand-blue block">Age {userFRAObj.age} {userFRAObj.months > 0 ? `+ ${userFRAObj.months}m` : ''}</span>
              <span className="text-[9px] text-slate-400 font-mono uppercase tracking-wider block mt-1">Marital Filing Status</span>
              <span className="font-bold text-xs text-slate-800 capitalize block">{maritalStatus}</span>
            </div>
          </div>

          {/* Three Key Milestone Card Comparison */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm text-center relative overflow-hidden">
              <span className="text-[9px] font-mono font-bold bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full uppercase tracking-wider block w-fit mx-auto mb-2">
                Early Retirement
              </span>
              <h4 className="text-sm font-bold text-slate-500 uppercase tracking-widest">Claim at Age 62</h4>
              <p className="text-2xl font-black text-brand-blue mt-1">${user62.toLocaleString()}</p>
              <p className="text-[10px] text-red-500 font-semibold mt-2">Permanently Reduced by {Math.round((1 - user62/userFRAVal)*100)}%</p>
            </div>

            <div className="bg-gradient-to-b from-[#EAF3FA]/30 to-white border border-brand-blue/30 rounded-2xl p-5 shadow-sm text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-brand-blue text-white text-[8px] font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-bl-lg">
                100% Benefit
              </div>
              <span className="text-[9px] font-mono font-bold bg-[#EAF3FA] text-brand-blue px-2 py-0.5 rounded-full uppercase tracking-wider block w-fit mx-auto mb-2">
                Standard FRA
              </span>
              <h4 className="text-sm font-bold text-slate-700 uppercase tracking-widest">Claim at FRA ({userFRAObj.age})</h4>
              <p className="text-2xl font-black text-brand-blue mt-1">${userFRAVal.toLocaleString()}</p>
              <p className="text-[10px] text-emerald-600 font-semibold mt-2">Full Primary Benefit Amount</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm text-center relative overflow-hidden">
              <span className="text-[9px] font-mono font-bold bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full uppercase tracking-wider block w-fit mx-auto mb-2">
                Delayed Retirement
              </span>
              <h4 className="text-sm font-bold text-slate-500 uppercase tracking-widest">Claim at Age 70</h4>
              <p className="text-2xl font-black text-brand-blue mt-1">${user70.toLocaleString()}</p>
              <p className="text-[10px] text-emerald-600 font-semibold mt-2">Permanently Increased by {Math.round((user70/userFRAVal - 1)*100)}%</p>
            </div>
          </div>

          {/* Interactive Claiming Sliders */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 md:p-6 space-y-6 shadow-inner">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Adjust Claiming Ages & Explore Strategy</h4>
            
            <div className="space-y-6">
              {/* User Slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Your Claiming Age: <span className="text-brand-blue font-bold text-sm">{userClaimingAge} Years Old</span>
                  </label>
                  <span className="text-xs font-mono font-semibold text-slate-500">
                    Monthly Benefit: <strong className="text-brand-blue text-sm">${bestUserBenefit.toLocaleString()}</strong>
                  </span>
                </div>
                <input
                  type="range"
                  min="62"
                  max="70"
                  step="1"
                  value={userClaimingAge}
                  onChange={(e) => setUserClaimingAge(Number(e.target.value))}
                  className="w-full accent-brand-blue"
                />
                <div className="flex justify-between text-[9px] text-slate-400 font-mono">
                  <span>62 (Min)</span>
                  <span>FRA ({userFRAObj.age})</span>
                  <span>70 (Max)</span>
                </div>
                
                {userUsesSpousal && (
                  <div className="flex items-center gap-2 bg-[#EAF3FA] border border-[#1080C5]/10 p-2.5 rounded-lg w-fit mt-1">
                    <ShieldCheck className="w-4 h-4 text-brand-blue shrink-0" />
                    <p className="text-[11px] text-slate-700 font-semibold">
                      Note: You are receiving the higher **Spousal Benefit** of 50% of your spouse's PIA.
                    </p>
                  </div>
                )}
              </div>

              {/* Spouse Slider */}
              {maritalStatus === 'married' && (
                <div className="space-y-2 pt-4 border-t border-slate-200/60">
                  <div className="flex justify-between items-center">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Spouse's Claiming Age: <span className="text-brand-blue font-bold text-sm">{spouseClaimingAge} Years Old</span>
                    </label>
                    <span className="text-xs font-mono font-semibold text-slate-500">
                      Spouse Benefit: <strong className="text-brand-blue text-sm">${bestSpouseBenefit.toLocaleString()}</strong>
                    </span>
                  </div>
                  <input
                    type="range"
                    min="62"
                    max="70"
                    step="1"
                    value={spouseClaimingAge}
                    onChange={(e) => setSpouseClaimingAge(Number(e.target.value))}
                    className="w-full accent-brand-blue"
                  />
                  <div className="flex justify-between text-[9px] text-slate-400 font-mono">
                    <span>62 (Min)</span>
                    <span>FRA ({spouseFRAObj.age})</span>
                    <span>70 (Max)</span>
                  </div>

                  {spouseUsesSpousal && (
                    <div className="flex items-center gap-2 bg-[#EAF3FA] border border-[#1080C5]/10 p-2.5 rounded-lg w-fit mt-1">
                      <ShieldCheck className="w-4 h-4 text-brand-blue shrink-0" />
                      <p className="text-[11px] text-slate-700 font-semibold">
                        Note: Your spouse is receiving the higher **Spousal Benefit** of 50% of your PIA.
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Marital Advice & Qualification Info */}
          {(maritalStatus === 'married' || (maritalStatus === 'divorced' && marriageLength === '10plus')) && (
            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Advocacy Strategy Guidelines</h4>
              
              {maritalStatus === 'married' && (
                <div className="space-y-2.5 text-xs text-slate-655 leading-relaxed">
                  <p>
                    <strong>Double Filing Optimization:</strong> Under Social Security rules, a spouse can claim spousal benefits which is up to 50% of the other partner's PIA. Since your salaries are ${salary.toLocaleString()} and ${spouseSalary.toLocaleString()}:
                  </p>
                  <ul className="list-disc pl-4 space-y-1">
                    <li>Your personal FRA benefit (PIA) is <strong>${userPIA.toLocaleString()}/mo</strong>.</li>
                    <li>Your spouse's personal FRA benefit (PIA) is <strong>${spousePIA.toLocaleString()}/mo</strong>.</li>
                    {userPIA > spousePIA * 2.2 ? (
                      <li>Because of the income gap, your spouse may qualify for a higher payout of <strong>${(userPIA / 2).toLocaleString()}/mo</strong> at their FRA based on your record.</li>
                    ) : spousePIA > userPIA * 2.2 ? (
                      <li>Because of the income gap, you may qualify for a higher payout of <strong>${(spousePIA / 2).toLocaleString()}/mo</strong> at your FRA based on your spouse's record.</li>
                    ) : (
                      <li>Since your earnings are comparable, you both will likely maximize benefits by claiming on your own records.</li>
                    )}
                  </ul>
                </div>
              )}

              {maritalStatus === 'divorced' && marriageLength === '10plus' && (
                <div className="space-y-2.5 text-xs text-slate-655 leading-relaxed">
                  <p>
                    <strong>Divorced Spouse Claiming Rules:</strong> Because your marriage lasted 10 years or more, you can claim benefits based on your ex-spouse's earnings record even if they have remarried or have not claimed yet, provided:
                  </p>
                  <ul className="list-disc pl-4 space-y-1">
                    <li>You have been divorced for at least 2 consecutive years.</li>
                    <li>You are currently unmarried (remarrying generally voids your eligibility to claim on an ex-spouse's record).</li>
                    <li>The benefit you are entitled to receive on your own record is less than the benefit you would receive based on your ex-spouse's record.</li>
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* Lead Capture and Action Button */}
          <div className="bg-gradient-to-r from-brand-blue/10 to-brand-blue/5 border border-brand-blue/20 p-5 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="space-y-1">
              <h4 className="font-bold text-sm text-slate-900">Request a Complimentary Social Security Audit</h4>
              <p className="text-xs text-slate-550 leading-relaxed max-w-md">Our licensed coordinators will project your exact claiming checkpoints using your official SSA statement records.</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setStep(1)}
                className="px-4 py-2.5 border border-slate-200 hover:bg-slate-50 text-slate-705 font-mono text-[9px] font-black uppercase tracking-wider rounded-xl cursor-pointer transition-colors shadow-3xs shrink-0"
              >
                Edit Details
              </button>
              <button
                onClick={() => {
                  if (onCaptureLead) {
                    onCaptureLead(
                      'The Retirement Institute Specialism Match',
                      `Social Security Plan Audit (Status: ${maritalStatus}, Filing Age: ${userClaimingAge})`
                    );
                  }
                }}
                className="px-5 py-2.5 bg-brand-blue hover:bg-brand-blue/90 text-white font-mono text-[9px] font-black uppercase tracking-wider rounded-xl cursor-pointer transition-colors shadow-sm shrink-0"
              >
                Request Audit Plan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// --- Main Portal Component ---
export default function PlanningToolsPortal({ 
  initialTool,
  onCaptureLead
}: { 
  initialTool?: string | null;
  onCaptureLead?: (brandName: string, topicTitle: string) => void;
}) {
  const [activeTool, setActiveTool] = useState(() => {
    if (initialTool === 'retirement' || initialTool === 'rmd' || initialTool === 'annuity' || initialTool === 'medicare' || initialTool === 'money-for-life' || initialTool === 'social-security') {
      return initialTool;
    }
    return 'retirement';
  });

  useEffect(() => {
    if (initialTool && ['retirement', 'rmd', 'annuity', 'medicare', 'money-for-life', 'social-security'].includes(initialTool)) {
      setActiveTool(initialTool);
    }
  }, [initialTool]);

  const tools = [
    { id: 'retirement', label: 'Retirement Income', icon: <TrendingUp className="w-5 h-5" /> },
    { id: 'rmd', label: 'RMD Calculator', icon: <Calculator className="w-5 h-5" /> },
    { id: 'annuity', label: 'Annuity Estimator', icon: <Percent className="w-5 h-5" /> },
    { id: 'medicare', label: 'Medicare Finder', icon: <ShieldCheck className="w-5 h-5" /> },
    { id: 'money-for-life', label: 'Money for Life Planner', icon: <BookOpen className="w-5 h-5" /> },
    { id: 'social-security', label: 'Social Security', icon: <User className="w-5 h-5" /> },
  ];

  return (
    <div className="w-full relative z-10 animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="text-center lg:text-left mb-8 space-y-2">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-brand-blue bg-brand-blue/10 px-3.5 py-1.5 rounded-full border border-brand-blue/20">
            Interactive Calculators
          </span>
          <h1 className="font-serif font-black text-3xl md:text-4xl text-slate-900 tracking-tight">
            Retirement Planning Tools & Calculators
          </h1>
          <p className="text-slate-500 text-sm max-w-2xl leading-relaxed">
            Empower your retirement with our suite of interactive tools. Estimate required minimum distributions, annuity yields, and compare medicare coverage options.
          </p>
        </div>
        
        <div className="bg-white rounded-3xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] border border-slate-200/60 overflow-hidden flex flex-col lg:flex-row">
          
          {/* Sidebar */}
          <div className="w-full lg:w-72 bg-slate-50 border-r border-slate-200 p-6 flex flex-col shrink-0">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">Select a Tool</h3>
            <div className="flex lg:flex-col gap-2 overflow-x-auto pb-4 lg:pb-0 hide-scrollbar">
              {tools.map((tool) => (
                <button
                  key={tool.id}
                  onClick={() => setActiveTool(tool.id)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm transition-all whitespace-nowrap lg:whitespace-normal shrink-0 ${
                    activeTool === tool.id 
                      ? 'bg-brand-blue text-white shadow-md' 
                      : 'bg-white text-slate-655 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  <span className={activeTool === tool.id ? 'text-white' : 'text-brand-blue'}>
                    {tool.icon}
                  </span>
                  {tool.label}
                </button>
              ))}
            </div>
          </div>

          {/* Main Content Area */}
          <div className="flex-grow p-6 sm:p-10 bg-white min-h-[500px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTool}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="w-full"
              >
                {activeTool === 'retirement' && <RetirementIncomeCalculator />}
                {activeTool === 'rmd' && <RMDCalculator />}
                {activeTool === 'annuity' && <AnnuityCalculator />}
                {activeTool === 'medicare' && <MedicarePlanFinder />}
                {activeTool === 'money-for-life' && <MoneyForLifePlanner onCaptureLead={onCaptureLead} />}
                {activeTool === 'social-security' && <SocialSecurityCalculator onCaptureLead={onCaptureLead} />}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Disclaimer Section */}
        <div className="mt-8 flex items-start gap-3 p-5 bg-slate-50 border border-slate-200/80 rounded-2xl shadow-3xs">
          <Info className="w-4.5 h-4.5 text-slate-400 shrink-0 mt-0.5" />
          <p className="text-xs text-slate-500 leading-relaxed font-medium">
            <strong>Disclaimer:</strong> The interactive calculators and planning tools provided here are designed solely for educational and illustrative purposes. They do not constitute formal financial, investment, tax, or legal advice. The results and projections generated by these tools are hypothetical, based on user-provided estimates and general historical patterns, and are not guaranteed to reflect future performance or specific outcomes. We strongly encourage you to consult with a licensed financial professional, qualified tax advisor, or estate planning attorney before making any decisions based on these projections.
          </p>
        </div>
      </div>
    </div>
  );
}
