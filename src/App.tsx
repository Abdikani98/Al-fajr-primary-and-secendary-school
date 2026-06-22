/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ViewType } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import AboutView from './components/AboutView';
import ProgramsView from './components/ProgramsView';
import AdmissionsView from './components/AdmissionsView';
import ContactView from './components/ContactView';
import { Sparkles, Sun, Moon, Volume2, VolumeX } from 'lucide-react';

export default function App() {
  const [view, setView] = useState<ViewType>('home');
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [alertOpen, setAlertOpen] = useState<boolean>(true);

  // Load theme preference on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('alfajr_theme');
    if (savedTheme === 'dark') {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      setDarkMode(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  // Handle manual theme switching
  const toggleDarkMode = () => {
    const nextDark = !darkMode;
    setDarkMode(nextDark);
    if (nextDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('alfajr_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('alfajr_theme', 'light');
    }
  };

  const handleEnrolNow = () => {
    setView('admissions');
    // Scroll window smoothly to the header
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${darkMode ? 'dark bg-zinc-950 text-zinc-100' : 'bg-[#f8f9fa] text-[#191c1d]'}`}>
      
      {/* Dynamic top broadcast ticker banner for Al-Fajr events */}
      {alertOpen && (
        <div className="bg-[#073789] dark:bg-blue-950 text-white text-xs py-2 px-4 flex justify-between items-center z-[60] relative border-b border-white/10">
          <div className="flex items-center gap-2 mx-auto overflow-hidden">
            <span className="animate-pulse inline-block h-2 w-2 rounded-full bg-[#fdb242]" />
            <span className="font-semibold font-label tracking-wide uppercase">Diiwaangelinta Sanad-Dugsiyeedka 2026/2027 waa furantahay xilligan!</span>
            <span className="hidden sm:inline text-white/70">| Booqo xafiiska admissions si aad u bilowdo codsigaaga hab-toos ah.</span>
          </div>
          <button 
            onClick={() => setAlertOpen(false)}
            className="text-white/60 hover:text-white font-bold p-1 hover:bg-white/10 rounded"
            title="Xir ogaysiiska"
          >
            ×
          </button>
        </div>
      )}

      {/* Main Header navigation */}
      <Header 
        currentView={view} 
        setView={setView} 
        onEnrolClick={handleEnrolNow} 
      />

      {/* Primary interactive layout */}
      <main className="flex-1">
        {view === 'home' && (
          <HomeView 
            setView={setView} 
            onEnrolClick={handleEnrolNow} 
          />
        )}
        {view === 'about' && (
          <AboutView 
            setView={setView} 
            onEnrolClick={handleEnrolNow} 
          />
        )}
        {view === 'programs' && (
          <ProgramsView 
            onEnrolClick={handleEnrolNow} 
          />
        )}
        {view === 'admissions' && (
          <AdmissionsView />
        )}
        {view === 'contact' && (
          <ContactView />
        )}
      </main>

      {/* Floating Theme Switcher Option */}
      <div className="fixed bottom-6 right-6 z-[80] flex flex-col gap-2">
        <button
          onClick={toggleDarkMode}
          className="p-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105 active:scale-95"
          title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {darkMode ? <Sun className="w-5 h-5 text-yellow-500" /> : <Moon className="w-5 h-5 text-indigo-900" />}
        </button>
      </div>

      {/* Footnote matching screens */}
      <Footer 
        setView={setView} 
        currentView={view} 
      />
    </div>
  );
}
