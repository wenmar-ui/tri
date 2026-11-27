/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import TRILogo from './TRILogo';
import logoImg from '../assets/images/trei_logo.png';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenConsultation: () => void;
}

export default function Navbar({ activeTab, setActiveTab, onOpenConsultation }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const serviceItems = [
    { id: 'medicare', label: 'Medicare' },
    { id: 'annuities', label: 'Annuities & Income' },
    { id: 'trust', label: 'Trust & Legacy' },
    { id: 'taxes', label: 'Taxes' },
    { id: 'magazine', label: 'Books' },
  ];

  const primaryItems = [
    { id: 'home', label: 'Home' },
    { id: 'articles', label: 'Latest Articles' },
    { id: 'planning-tools', label: 'Planning Tools' },
  ];

  const secondaryItems = [
    { id: 'about', label: 'The Founder' },
    { id: 'mission', label: 'Our Mission' },
  ];

  // News publication style: stark, clean, high contrast
  const isDarkHero = isScrolled || activeTab === 'home';
  
  const navBgClass = isScrolled 
    ? 'bg-[#048BD4]/95 backdrop-blur-md shadow-sm border-b border-white/10' 
    : (activeTab === 'home' ? 'bg-[#048BD4]/40 backdrop-blur-md border-b border-white/10' : 'bg-transparent');

  return (
    <nav 
      id="app-navbar" 
      className={`w-full z-50 ${navBgClass} transition-all duration-300 font-sans`}
      style={{ filter: isScrolled ? 'url(#premium-3d-border-thin)' : 'none' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          
          {/* Search Bar */}
          <div className="flex items-center shrink-0 w-full max-w-[160px] sm:max-w-[240px]">
            <div className="relative w-full">
              <input
                id="navbar-search-input"
                type="text"
                placeholder="Search topics..."
                className={`w-full pl-9 pr-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                  isDarkHero 
                    ? 'bg-white/10 text-white placeholder-white/60 border border-white/20 focus:bg-white/20 focus:border-white/40 focus:outline-none' 
                    : 'bg-slate-100 text-slate-900 placeholder-slate-500 border border-transparent focus:bg-white focus:border-[#048BD4] focus:outline-none focus:ring-1 focus:ring-[#048BD4]'
                }`}
              />
              <Search className={`absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 ${isDarkHero ? 'text-white/60' : 'text-slate-500'}`} />
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            
            {/* Primary Links */}
            <div className="flex space-x-6 items-center">
              {primaryItems.map((item) => (
                <Link
                  key={item.id}
                  to={item.id === 'home' ? '/' : `/${item.id}`}
                  id={`nav-link-${item.id}`}
                  onClick={() => setActiveTab(item.id)}
                  className={`text-sm font-semibold tracking-wide transition-colors ${
                    activeTab === item.id
                      ? (isDarkHero ? 'text-white border-b-2 border-white pb-0.5' : 'text-brand-blue border-b-2 border-brand-blue pb-0.5')
                      : (isDarkHero ? 'text-white/80 hover:text-white' : 'text-gray-600 hover:text-brand-blue')
                  }`}
                >
                  {item.label}
                </Link>
              ))}

              {/* Services Dropdown */}
              <div 
                className="relative group"
                onMouseEnter={() => setIsServicesOpen(true)}
                onMouseLeave={() => setIsServicesOpen(false)}
              >
                <button
                  id="nav-dropdown-trigger"
                  className={`flex items-center gap-1 text-sm font-semibold tracking-wide transition-colors ${
                    serviceItems.some(i => i.id === activeTab)
                      ? (isDarkHero ? 'text-white border-b-2 border-white pb-0.5' : 'text-brand-blue border-b-2 border-brand-blue pb-0.5')
                      : (isDarkHero ? 'text-white/80 hover:text-white pb-0.5' : 'text-gray-600 hover:text-brand-blue pb-0.5')
                  }`}
                >
                  Explore Topics <ChevronDown className="h-4 w-4" />
                </button>
                
                {/* Dropdown Panel */}
                <div className={`absolute top-full left-0 pt-4 w-56 transition-all duration-200 origin-top ${isServicesOpen ? 'opacity-100 scale-100 visible' : 'opacity-0 scale-95 invisible'}`}>
                  <div className="bg-white border border-gray-100 shadow-xl rounded-lg overflow-hidden flex flex-col p-2">
                    {serviceItems.map((item) => (
                      <Link
                        key={item.id}
                        to={item.id === 'home' ? '/' : `/${item.id}`}
                        id={`nav-dropdown-item-${item.id}`}
                        onClick={() => { setActiveTab(item.id); setIsServicesOpen(false); }}
                        className={`block text-left px-4 py-2.5 text-sm font-medium rounded-md transition-colors ${
                          activeTab === item.id 
                            ? 'bg-blue-50 text-brand-blue' 
                            : 'text-gray-700 hover:bg-gray-50 hover:text-brand-blue'
                        }`}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="h-6 w-px bg-gray-300"></div>

            {/* Secondary Links & CTA */}
            <div className="flex items-center space-x-4">
              <div 
                className={`flex items-center space-x-5 px-5 py-2 rounded-full border ${isDarkHero ? 'bg-white border-white shadow-sm' : 'bg-slate-50 border-slate-200'}`}
                style={{ filter: 'url(#premium-3d-border-thin)' }}
              >
                {secondaryItems.map((item) => (
                  <Link
                    key={item.id}
                    to={item.id === 'home' ? '/' : `/${item.id}`}
                    id={`nav-secondary-item-${item.id}`}
                    onClick={() => setActiveTab(item.id)}
                    className="text-xs font-bold uppercase tracking-wider transition-colors text-black hover:text-[#048BD4]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              
              <button
                id="nav-get-guide-btn"
                onClick={onOpenConsultation}
                className={`px-5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-full shadow-md transition-all cursor-pointer ${
                  isScrolled ? 'bg-white text-[#048BD4] hover:bg-gray-100' : 'bg-[#048BD4] hover:bg-[#036a9e] text-white'
                }`}
                style={{ filter: 'url(#premium-3d-border-thin)' }}
              >
                GET FREE GUIDE
              </button>
            </div>
          </div>

          {/* Mobile Toggle */}
          <div className="lg:hidden flex items-center">
            <button
              id="mobile-nav-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 transition-colors ${isDarkHero ? 'text-white hover:text-white/80' : 'text-gray-600 hover:text-brand-blue'}`}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white shadow-lg absolute w-full max-h-[85vh] overflow-y-auto">
          <div className="px-4 py-6 space-y-8">
            
            {/* Primary & Topics */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 border-b border-gray-100 pb-2">Navigation</h3>
              <div className="flex flex-col space-y-1">
                {primaryItems.map((item) => (
                  <Link
                    key={item.id}
                    to={item.id === 'home' ? '/' : `/${item.id}`}
                    id={`mobile-nav-link-${item.id}`}
                    onClick={() => { setActiveTab(item.id); setIsOpen(false); }}
                    className={`block text-left py-2.5 text-base font-semibold ${
                      activeTab === item.id ? 'text-brand-blue' : 'text-gray-800'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 border-b border-gray-100 pb-2">Explore Topics</h3>
              <div className="flex flex-col space-y-1 pl-2 border-l-2 border-gray-100">
                {serviceItems.map((item) => (
                  <Link
                    key={item.id}
                    to={item.id === 'home' ? '/' : `/${item.id}`}
                    id={`mobile-nav-topic-${item.id}`}
                    onClick={() => { setActiveTab(item.id); setIsOpen(false); }}
                    className={`block text-left py-2 text-sm font-medium ${
                      activeTab === item.id ? 'text-brand-blue' : 'text-gray-600'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 border-b border-gray-100 pb-2">About & Contact</h3>
              <div className="flex flex-col space-y-1">
                {secondaryItems.map((item) => (
                  <Link
                    key={item.id}
                    to={item.id === 'home' ? '/' : `/${item.id}`}
                    id={`mobile-nav-secondary-${item.id}`}
                    onClick={() => { setActiveTab(item.id); setIsOpen(false); }}
                    className="block text-left py-2 text-sm text-gray-600"
                  >
                    {item.label}
                  </Link>
                ))}
                <button
                  id="mobile-nav-get-guide-btn"
                  onClick={() => { onOpenConsultation(); setIsOpen(false); }}
                  className="text-left py-2 text-sm font-bold text-brand-blue"
                >
                  GET FREE GUIDE
                </button>
              </div>
            </div>
            
          </div>
        </div>
      )}
    </nav>
  );
}
