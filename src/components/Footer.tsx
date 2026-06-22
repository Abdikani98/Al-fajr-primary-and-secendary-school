/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ViewType } from '../types';
import { SYSTEM_LOGOS } from '../data';
import { MapPin, Phone, Mail, Globe, Share2, Award, ShieldCheck } from 'lucide-react';

interface FooterProps {
  setView: (view: ViewType) => void;
  currentView: ViewType;
}

export default function Footer({ setView, currentView }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="mainFooter" className="bg-[#e1e3e4] dark:bg-zinc-950 text-zinc-930 dark:text-zinc-100 border-t border-zinc-300 dark:border-zinc-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-5 md:px-12 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Logo and brief summary */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <img 
                alt="Al-Fajr School Logo" 
                className="h-14 w-auto rounded-full bg-white p-0.5 object-cover" 
                src={SYSTEM_LOGOS.crisp} 
                referrerPolicy="no-referrer"
              />
              <div>
                <h4 className="font-display font-black text-xl text-[#073789] dark:text-blue-400 uppercase tracking-tight">
                  Al-Fajr School
                </h4>
                <p className="text-xs text-zinc-500 font-label tracking-wider">
                  PRIMARY & INTERMEDIATE
                </p>
              </div>
            </div>
            <p className="text-[#444651] dark:text-zinc-400 font-sans text-sm leading-relaxed max-w-md">
              Al-Fajr Primary & Intermediate School waa dugsi loogu talagalay inuu soo saaro jiil aqoon iyo anshax leh, una diyaar ah horumarka dalka, annagoo bixinayna waxbarasho heersare ah tan iyo sanadkii 2001.
            </p>
            <div className="flex gap-3 mt-5">
              <div className="flex items-center gap-1.5 bg-blue-50 dark:bg-zinc-800 text-[#073789] dark:text-blue-300 py-1.5 px-3 rounded text-xs font-semibold font-label">
                <ShieldCheck className="w-4 h-4" /> Accredited Institution
              </div>
              <div className="flex items-center gap-1.5 bg-[#ffddb5] text-[#3c1e00] py-1.5 px-3 rounded text-xs font-semibold font-label animate-pulse">
                <Award className="w-4 h-4" /> Founded 2001
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="font-bold text-base text-[#073789] dark:text-blue-300 mb-5 font-display tracking-wide uppercase border-b-2 border-blue-100 dark:border-zinc-800 pb-2 inline-block">
              Links Muhiim ah
            </h4>
            <ul className="space-y-3 text-sm font-label">
              <li>
                <button 
                  onClick={() => setView('home')} 
                  className={`transition-colors text-left py-1 ${currentView === 'home' ? 'text-[#073789] font-bold underline' : 'text-zinc-600 dark:text-zinc-400 hover:text-[#073789]'}`}
                >
                  Home
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setView('about')} 
                  className={`transition-colors text-left py-1 ${currentView === 'about' ? 'text-[#073789] font-bold underline' : 'text-zinc-600 dark:text-zinc-400 hover:text-[#073789]'}`}
                >
                  About Us (Nagala Baro)
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setView('programs')} 
                  className={`transition-colors text-left py-1 ${currentView === 'programs' ? 'text-[#073789] font-bold underline' : 'text-zinc-600 dark:text-zinc-400 hover:text-[#073789]'}`}
                >
                  Academic Programs
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setView('admissions')} 
                  className={`transition-colors text-left py-1 ${currentView === 'admissions' ? 'text-[#073789] font-bold underline' : 'text-zinc-600 dark:text-zinc-400 hover:text-[#073789]'}`}
                >
                  Admissions Enrolment
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setView('contact')} 
                  className={`transition-colors text-left py-1 ${currentView === 'contact' ? 'text-[#073789] font-bold underline' : 'text-zinc-600 dark:text-zinc-400 hover:text-[#073789]'}`}
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="font-bold text-base text-[#073789] dark:text-blue-300 mb-5 font-display tracking-wide uppercase border-b-2 border-blue-100 dark:border-zinc-800 pb-2 inline-block">
              Nala soo Xiriir
            </h4>
            <ul className="space-y-4 text-sm text-[#444651] dark:text-zinc-400 font-sans">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-5 h-5 text-[#073789] dark:text-blue-400 shrink-0 mt-0.5" />
                <span>Muqdisho, Soomaaliya</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-5 h-5 text-[#073789] dark:text-blue-400 shrink-0" />
                <span>+252 61 718 2001</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-5 h-5 text-[#073789] dark:text-blue-400 shrink-0" />
                <a href="mailto:info@al-fajr.edu.so" className="hover:underline hover:text-blue-800">
                  info@al-fajr.edu.so
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Outer bottom copyright details */}
        <div className="border-t border-zinc-300 dark:border-zinc-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-zinc-500 font-sans text-xs md:text-sm">
          <p className="text-center md:text-left">
            © {currentYear} Al-Fajr Primary & Intermediate School. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a 
              href="#share" 
              onClick={(e) => { e.preventDefault(); alert('Tell your friends! Link shared.'); }}
              className="p-2 rounded-full bg-white dark:bg-zinc-850 text-[#073789] dark:text-blue-400 hover:bg-[#073789] hover:text-white dark:hover:bg-blue-400 dark:hover:text-black transition-colors shadow-xs"
              title="Share Portal"
            >
              <Share2 className="w-4 h-4" />
            </a>
            <a 
              href="#website" 
              onClick={(e) => { e.preventDefault(); alert('Al-Fajr portal officially online.'); }}
              className="p-2 rounded-full bg-white dark:bg-zinc-850 text-[#073789] dark:text-blue-400 hover:bg-[#073789] hover:text-white dark:hover:bg-blue-400 dark:hover:text-black transition-colors shadow-xs"
              title="Official Website"
            >
              <Globe className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
