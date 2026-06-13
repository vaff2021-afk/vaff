/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface VaffLogoProps {
  className?: string;
  showSubtitle?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export default function VaffLogo({ className = '', showSubtitle = true, size = 'md' }: VaffLogoProps) {
  const isLarge = size === 'lg';
  const isSmall = size === 'sm';

  // Sizing mapping for the vaff SVG wordmark
  const svgHeightClass = isSmall ? 'h-6' : isLarge ? 'h-11' : 'h-8.5';
  
  return (
    <div className={`flex items-center space-x-2 select-none ${className}`}>
      {/* Precision Coded SVG Wordmark for "vaff" to match the uploaded logo perfectly */}
      <svg
        viewBox="0 0 80 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${svgHeightClass} w-auto transition-transform duration-300 hover:scale-105`}
      >
        {/* 'v' character path */}
        <path
          d="M 6 11 L 14.5 25 L 23 11"
          stroke="#F97316"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        
        {/* 'a' character circle & stem */}
        <circle
          cx="36"
          cy="18"
          r="6.5"
          stroke="#F97316"
          strokeWidth="4"
        />
        <path
          d="M 42.5 12 L 42.5 25"
          stroke="#F97316"
          strokeWidth="4"
          strokeLinecap="round"
        />
        
        {/* Connected 'f' and 'f' lowercase paths */}
        {/* first 'f' stem and top hook */}
        <path
          d="M 54.5 25 L 54.5 13.5 C 54.5 11 56.5 9.5 59.5 9.5"
          stroke="#F97316"
          strokeWidth="4"
          strokeLinecap="round"
        />
        
        {/* second 'f' stem and top hook */}
        <path
          d="M 67.5 25 L 67.5 13.5 C 67.5 11 69.5 9.5 72.5 9.5"
          stroke="#F97316"
          strokeWidth="4"
          strokeLinecap="round"
        />
        
        {/* Connected continuous horizontal crossbar for both 'ff' */}
        <path
          d="M 50 14.5 L 73.5 14.5"
          stroke="#F97316"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>

      {/* Styled text on the right side representing "VIỆT NAM AFFILIATE" */}
      {showSubtitle && (
        <div className={`flex flex-col justify-center pl-2.5 border-l border-slate-700/80 leading-none ${
          isSmall ? 'h-6' : isLarge ? 'h-11' : 'h-8'
        }`}>
          <span className={`font-sans font-black tracking-[0.25em] text-slate-100 uppercase ${
            isSmall ? 'text-[9px]' : isLarge ? 'text-[13px]' : 'text-[10px]'
          }`}>
            VIỆT NAM
          </span>
          <span className={`font-sans font-bold tracking-[0.2em] text-slate-400 uppercase mt-0.5 ${
            isSmall ? 'text-[8px]' : isLarge ? 'text-[11px]' : 'text-[8.5px]'
          }`}>
            AFFILIATE
          </span>
        </div>
      )}
    </div>
  );
}
