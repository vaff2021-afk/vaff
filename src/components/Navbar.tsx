/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Menu, X, Users, Building, ArrowUpRight, Award } from 'lucide-react';
import VaffLogo from './VaffLogo';

interface NavbarProps {
  onScrollToSection: (sectionId: string) => void;
  activeSection: string;
}

export default function Navbar({ onScrollToSection, activeSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'introduction', label: 'VAFF là gì?' },
    { id: 'how-it-works', label: 'Sơ đồ vận hành' },
    { id: 'contact', label: 'Đăng ký tư vấn' },
  ];

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-slate-950/80 backdrop-blur-md border-b border-white/5 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div 
            onClick={() => onScrollToSection('hero')}
            className="cursor-pointer group select-none"
          >
            <VaffLogo size="md" />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onScrollToSection(item.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeSection === item.id
                    ? 'text-cyan-400 bg-white/5'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Call to Actions */}
          <div className="hidden md:flex items-center space-x-3">
            <button
              onClick={() => onScrollToSection('contact')}
              className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold border border-white/10 text-slate-300 hover:text-white hover:bg-white/5 transition-all"
            >
              <Building className="w-3.5 h-3.5 text-cyan-400" />
              <span>Doanh Nghiệp</span>
            </button>
            <button
              onClick={() => onScrollToSection('contact')}
              className="flex items-center space-x-1.5 px-4 py-1.5 rounded-lg text-xs font-extrabold bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 shadow-md shadow-amber-500/20 transition-all hover:scale-[1.02]"
            >
              <Users className="w-3.5 h-3.5 text-slate-950" />
              <span>Đăng Ký CTV</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-slate-950" />
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-slate-950/95 backdrop-blur-xl border-b border-white/10 animate-fade-in">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onScrollToSection(item.id);
                  setIsOpen(false);
                }}
                className={`block w-full text-left px-4 py-3 rounded-lg text-base font-semibold transition-all ${
                  activeSection === item.id
                    ? 'text-cyan-400 bg-white/5'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-4 pb-2 border-t border-white/10 px-4 flex flex-col space-y-2.5">
              <button
                onClick={() => {
                  onScrollToSection('contact');
                  setIsOpen(false);
                }}
                className="flex items-center justify-center space-x-2 w-full py-2.5 rounded-lg text-sm font-semibold border border-white/10 text-slate-300 hover:bg-white/5"
              >
                <Building className="w-4 h-4 text-cyan-400" />
                <span>Doanh Nghiệp Đăng Ký</span>
              </button>
              <button
                onClick={() => {
                  onScrollToSection('contact');
                  setIsOpen(false);
                }}
                className="flex items-center justify-center space-x-2 w-full py-2.5 rounded-lg text-sm font-extrabold bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 shadow-md shadow-amber-500/20"
              >
                <Users className="w-4 h-4 text-slate-950" />
                <span>Đăng Ký Cộng Tác Viên</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-950" />
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
