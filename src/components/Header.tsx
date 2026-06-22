/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ViewType } from '../types';
import { SYSTEM_LOGOS } from '../data';
import { Menu, X, GraduationCap, School } from 'lucide-react';

interface HeaderProps {
  currentView: ViewType;
  setView: (view: ViewType) => void;
  onEnrolClick: () => void;
}

export default function Header({ currentView, setView, onEnrolClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'programs', label: 'Academic Programs' },
    { id: 'admissions', label: 'Admissions' },
    { id: 'contact', label: 'Contact Us' }
  ] as { id: ViewType; label: string }[];

  const handleNavClick = (viewId: ViewType) => {
    setView(viewId);
    setMobileMenuOpen(false);
  };

  return (
    <header id="topAppNavbar" className="bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-850 shadow-sm sticky top-0 z-50 transition-all duration-300">
      <nav className="flex justify-between items-center w-full px-5 md:px-12 py-3.5 max-w-7xl mx-auto">
        {/* Logo Section */}
        <button 
          onClick={() => setView('home')} 
          className="flex items-center gap-3 focus:outline-none hover:opacity-90 transition-opacity text-left"
        >
          <img 
            alt="Al-Fajr School Logo" 
            className="h-11 w-11 md:h-12 md:w-12 rounded-full object-cover shadow-sm bg-blue-50 p-0.5" 
            src={SYSTEM_LOGOS.crisp}
            referrerPolicy="no-referrer"
          />
          <div>
            <span className="font-display text-lg md:text-xl font-extrabold text-[#073789] dark:text-blue-400 block tracking-tight">
              Al-Fajr School
            </span>
            <span className="text-[10px] md:text-xs font-medium text-zinc-500 tracking-wider uppercase font-label">
              Primary & Intermediate
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-6 xl:gap-8">
          {navItems.map((item) => {
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`py-1.5 px-1 font-label text-sm font-semibold tracking-wide transition-all relative ${
                  isActive
                    ? 'text-[#073789] dark:text-blue-400 font-bold border-b-2 border-[#073789] dark:border-blue-400'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-[#073789] dark:hover:text-blue-300'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* CTA and Access Buttons */}
        <div className="flex items-center gap-3">
          <button 
            type="button"
            onClick={onEnrolClick}
            className="bg-[#fdb242] hover:bg-[#e49c2f] text-[#2a1800] px-5 py-2 rounded-full font-label text-xs sm:text-sm font-bold tracking-wide shadow-md active:scale-95 transition-all flex items-center gap-1.5"
          >
            <GraduationCap className="w-4 h-4" />
            <span className="hidden xs:inline">Enrol Now</span>
            <span className="xs:hidden">Apply</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-zinc-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-inner px-6 py-4 animate-fadeIn">
          <div className="flex flex-col gap-3">
            {navItems.map((item) => {
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`py-3 px-4 rounded-lg font-label text-left font-bold text-sm tracking-wide transition-all ${
                    isActive
                      ? 'bg-blue-50 dark:bg-blue-900/30 text-[#073789] dark:text-blue-300'
                      : 'text-zinc-700 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
