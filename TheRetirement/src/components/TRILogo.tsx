/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import logoImg from '../assets/images/trei_logo.png';

interface TRILogoProps {
  className?: string;
  variant?: 'light' | 'dark' | 'simple';
  showText?: boolean;
  textSize?: 'sm' | 'md' | 'lg';
}

export default function TRILogo({ className = '', variant = 'light', showText = true, textSize = 'md' }: TRILogoProps) {
  return (
    <div className={`flex items-center justify-center space-x-2 sm:space-x-2.5 ${className}`}>
      {/* Circle Emblem representing the custom gradient swirly globe with TM */}
      <div className="relative shrink-0 select-none flex items-center justify-center">
        <img
          src={logoImg}
          alt="The Retirement Institute (TRI) logo"
          className="h-9 w-auto sm:h-11 shrink-0 select-none object-contain"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Brand wording split by vertical divider */}
      {showText && (
        <div className="flex items-center min-w-0">
          {variant !== 'simple' && (
            <div className={`h-8 w-[1.5px] mr-2 sm:mr-2.5 ${variant === 'dark' ? 'bg-slate-800/60' : 'bg-gray-200'}`} />
          )}
          <div className="leading-tight flex flex-col min-w-0">
            <span 
              className={`font-semibold tracking-tight uppercase select-none truncate ${
                variant === 'dark' ? 'text-white' : 'text-[#1080C5]'
              } ${
                textSize === 'sm' ? 'text-sm' : textSize === 'lg' ? 'text-lg sm:text-xl' : 'text-sm sm:text-base'
              }`}
              style={{ fontFamily: "var(--font-sans), serif" }}
            >
              The Retirement Institute
            </span>
            <span className={`font-mono text-[9px] block tracking-wider uppercase font-bold ${
              variant === 'dark' ? 'text-brand-green' : 'text-gray-400'
            }`}>
              Consumer educational network
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
