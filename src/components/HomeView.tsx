/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ViewType, NewsItem } from '../types';
import { NEWS_ITEMS, IMAGES } from '../data';
import { 
  ArrowRight, 
  School, 
  CheckCircle, 
  Activity, 
  Palette, 
  Brain, 
  BookOpen, 
  Sparkles, 
  GraduationCap, 
  ChevronRight, 
  Calendar,
  Eye,
  TrendingUp,
  X
} from 'lucide-react';

interface HomeViewProps {
  setView: (view: ViewType) => void;
  onEnrolClick: () => void;
}

export default function HomeView({ setView, onEnrolClick }: HomeViewProps) {
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);

  return (
    <div className="animate-fadeIn">
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div 
            className="w-full h-full bg-cover bg-center transition-transform duration-[15s] hover:scale-105" 
            style={{ backgroundImage: `url('${IMAGES.frontBuildingHero}')` }}
          />
          {/* Gradient Overlay according to brand Guidelines but with standard accessibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#073789]/85 via-[#073789]/60 to-transparent" />
        </div>
        
        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 md:px-12">
          <div className="max-w-2xl text-left bg-[#073789]/20 backdrop-blur-xs p-6 md:p-8 rounded-2xl border border-white/10">
            <div className="inline-flex items-center gap-2 bg-[#fdb242] text-[#2a1800] px-3.5 py-1.5 rounded-full font-label text-xs font-bold mb-4 uppercase tracking-wider animate-bounce">
              <Sparkles className="w-3.5 h-3.5" /> Diiwaangelinta Hadda waa Furan Tahay
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight tracking-tight">
              Ku soo dhawaada <br />
              <span className="text-[#fdb242]">Dugsiga Al-Fajr</span>
            </h1>
            <p className="font-sans text-base md:text-lg text-white/90 mb-8 leading-relaxed max-w-xl">
              Halkaan waa hoyga aqoonta iyo barbaarinta toosan. Waxaan u taagannahay mustaqbal ifaya oo u bilaawda carruurtaada, anagoo dhiseyna anshaxooda iyo garaadkooda tan iyo 2001.
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={onEnrolClick}
                className="bg-[#fdb242] hover:bg-yellow-500 text-zinc-950 px-8 py-3.5 rounded-xl font-label text-sm font-black shadow-lg scale-100 hover:scale-[1.02] active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
              >
                Is-diiwaangeli Hadda <ArrowRight className="w-4 h-4" />
              </button>
              <button 
                onClick={() => setView('about')}
                className="bg-white/15 backdrop-blur-md border border-white/30 text-white px-8 py-3.5 rounded-xl font-label text-sm font-bold hover:bg-white/25 transition-all text-center cursor-pointer"
              >
                Inbadan ka ogow
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Grid layout "Maxaan Qabannaa?" */}
      <section className="py-20 px-5 md:px-12 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-[#073789] dark:text-blue-400 font-extrabold tracking-widest uppercase font-label text-xs px-3 py-1 bg-blue-50 dark:bg-blue-900/20 rounded-full">
            Waxbarashadeena
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-black text-zinc-900 dark:text-zinc-50 mt-3 tracking-tight">
            Maxaan Qabannaa?
          </h2>
          <p className="text-sm md:text-base text-zinc-500 max-w-lg mx-auto mt-2 font-sans">
            Dugsiga Al-Fajr wuxuu bixiyaa qorshe waxbarasho oo dhammaystiran, isku-dhafan oo loogu talagalay ardayga hoose iyo dhexe.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Primary Education Bento Box */}
          <div className="lg:col-span-8 group relative overflow-hidden rounded-2xl bg-zinc-50 dark:bg-zinc-900/50 p-6 md:p-8 border border-zinc-200 dark:border-zinc-800 hover:shadow-xl transition-all duration-300">
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="flex-1">
                <div className="bg-blue-100 dark:bg-blue-900/30 text-[#073789] dark:text-blue-300 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                  <BookOpen className="w-6 h-6" />
                </div>
                <h3 className="font-display text-xl md:text-2xl font-bold mb-3 text-zinc-900 dark:text-zinc-50">
                  Waxbarashada Hoose (Primary)
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400 font-sans text-sm md:text-base mb-6 leading-relaxed">
                  Waxaan bixinaa manhaj dhammaystiran oo kobciya maskaxda iyo akhlaaqda ardayga, annagoo xoogga saarayna luuqadaha (Somali, Arabic, English), xisaabta, sayniska, iyo tarbiyadda Islaamka oo saldhig u ah mustaqbalka.
                </p>
                <button
                  onClick={() => setView('programs')}
                  className="text-[#073789] dark:text-blue-400 font-bold text-sm flex items-center gap-1.5 hover:gap-3 transition-all focus:outline-none"
                >
                  Faahfaahin dheeraad ah <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Hotlink Image */}
              <div className="w-full md:w-72 h-52 rounded-xl overflow-hidden shrink-0 shadow-md">
                <img 
                  className="w-full h-full object-cover transition-transform duration-550 group-hover:scale-105" 
                  alt="Primary School Classroom in Al-Fajr" 
                  src={IMAGES.primaryChildrenClass}
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>

          {/* Intermediate Education Bento Box */}
          <div className="lg:col-span-4 bg-zinc-100 dark:bg-zinc-900 rounded-2xl p-6 md:p-8 border border-zinc-200 dark:border-zinc-800 hover:bg-[#073789] hover:text-white dark:hover:bg-blue-950 transition-all duration-300 group flex flex-col justify-between">
            <div>
              <div className="bg-[#fdb242] text-[#2a1800] w-12 h-12 rounded-xl flex items-center justify-center mb-6 shadow-sm">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h3 className="font-display text-xl md:text-2xl font-bold mb-3 group-hover:text-white">
                Dhexe (Intermediate)
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 group-hover:text-white/80 font-sans text-sm leading-relaxed mb-6">
                U diyaarinta ardayda heerarka sare ee waxbarashada iyadoo la siinayo aqoon cilmiyeed qoto dheer iyo xirfado noo sahlaya tartan caalami ah.
              </p>
            </div>
            <ul className="space-y-2.5 font-label text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 group-hover:text-white/95">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#fdb242] group-hover:text-yellow-300" />
                <span>Sayniska & Tiknoolajiyadda casriga</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#fdb242] group-hover:text-yellow-300" />
                <span>Luuqadaha & Suugaanta qaniga ah</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#fdb242] group-hover:text-yellow-300" />
                <span>Maadooyinka Bulshada & falsafada</span>
              </li>
            </ul>
          </div>

          {/* Religious Studies Bento Box */}
          <div className="lg:col-span-4 bg-[#7ad0ff]/15 dark:bg-[#004c69]/20 rounded-2xl p-6 md:p-8 border border-zinc-200 dark:border-zinc-800 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold tracking-widest font-label uppercase text-sky-800 dark:text-sky-300 bg-sky-200/55 dark:bg-sky-900/35 px-3 py-1 rounded-full mb-4 inline-block">
                Tarbiyo Toosan
              </span>
              <h3 className="font-display text-lg md:text-xl font-bold text-sky-950 dark:text-sky-200 mb-3">
                Tarbiyada & Akhlaaqda
              </h3>
              <p className="text-sky-900/85 dark:text-zinc-300 font-sans text-xs md:text-sm leading-relaxed">
                Waa laf-dhabarta iskuulkeena. Waxaan dhisnaa qofnimada iyo hab-dhaqanka ardayga anagoo raacayna habka sunnada iyo barbaarinta diinta Islaamka si ay u noqdaan kuwa anshax leh.
              </p>
            </div>
            <div className="border-t border-sky-200/50 dark:border-sky-800/40 pt-4 mt-6 flex justify-between items-center">
              <span className="text-xs font-semibold text-sky-950 dark:text-sky-300">Quran memorization & Duas</span>
              <span className="text-xs bg-sky-600 text-white rounded-full px-2 py-0.5">100% Core</span>
            </div>
          </div>

          {/* Extracurricular activities Bento Box */}
          <div className="lg:col-span-8 bg-zinc-50 dark:bg-zinc-900/50 rounded-2xl p-6 md:p-8 border border-zinc-200 dark:border-zinc-800 flex flex-col md:flex-row gap-6 items-center justify-between">
            <div className="flex-1">
              <span className="text-xs font-bold tracking-widest font-label uppercase text-[#835400] dark:text-[#ffb956] bg-amber-100 dark:bg-amber-950/40 px-3 py-1 rounded-full mb-3 inline-block">
                Koritaanka Guud
              </span>
              <h3 className="font-display text-xl md:text-2xl font-bold mb-3 text-zinc-900 dark:text-zinc-50">
                Ciyaaraha & Hal-abuurka
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 font-sans text-sm leading-relaxed max-w-xl">
                Waxaan dhiirigelinaa hibada iyo hal-abuurka ardayda annagoo u habaynayna tartamo ciyaareed oo isboorti, mashaariic farshaxan, iyo loolan dhanka maskaxda iyo su'aalo is-waydaarsi ah.
              </p>
            </div>

            <div className="flex gap-3 xs:gap-4 shrink-0 mt-4 md:mt-0">
              <div className="bg-white dark:bg-zinc-800 p-4 rounded-full shadow-sm flex flex-col items-center hover:scale-110 hover:shadow-md transition-all text-emerald-600 dark:text-emerald-400">
                <Activity className="w-6 h-6 mb-1" />
                <span className="text-[10px] uppercase font-bold tracking-wider">Kubadda</span>
              </div>
              <div className="bg-white dark:bg-zinc-800 p-4 rounded-full shadow-sm flex flex-col items-center hover:scale-110 hover:shadow-md transition-all text-amber-500">
                <Palette className="w-6 h-6 mb-1" />
                <span className="text-[10px] uppercase font-bold tracking-wider">Farshaxan</span>
              </div>
              <div className="bg-white dark:bg-zinc-800 p-4 rounded-full shadow-sm flex flex-col items-center hover:scale-110 hover:shadow-md transition-all text-indigo-600 dark:text-indigo-400">
                <Brain className="w-6 h-6 mb-1" />
                <span className="text-[10px] uppercase font-bold tracking-wider">Garaadka</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest News & Events Sections */}
      <section className="py-20 bg-white dark:bg-zinc-900/20 border-y border-zinc-100 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto px-5 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
            <div>
              <span className="text-[#073789] dark:text-blue-400 font-extrabold tracking-widest uppercase font-label text-xs px-3 py-1 bg-blue-50 dark:bg-blue-900/30 rounded-full">
                Dhaqdhaqaaqa Iskuulka
              </span>
              <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-black text-zinc-900 dark:text-zinc-50 mt-3 tracking-tight">
                Wararkii Ugu Dambeeyay
              </h2>
            </div>
            <button 
              onClick={() => alert("All school newsletters are sent directly to primary parents' emails. More updates coming soon!")}
              className="group text-sm font-bold text-[#073789] dark:text-blue-400 flex items-center gap-1 hover:underline cursor-pointer"
            >
              Eeg dhamaan warka <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {NEWS_ITEMS.map((item, index) => (
              <div 
                key={item.id} 
                className="bg-zinc-50 dark:bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full"
              >
                <div className="h-48 relative overflow-hidden group">
                  <img 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                    alt={item.title} 
                    src={item.image}
                    referrerPolicy="no-referrer"
                  />
                  {item.tag && (
                    <div className="absolute top-4 left-4 bg-[#073789] text-white text-[10px] font-black px-2.5 py-1 rounded-md tracking-wider">
                      {item.tag}
                    </div>
                  )}
                  {index === 0 && (
                    <div className="absolute top-4 right-4 bg-emerald-600 text-white p-1 rounded-full shadow-md">
                      <TrendingUp className="w-4 h-4" />
                    </div>
                  )}
                </div>
                <div className="p-6 flex flex-col justify-between flex-1">
                  <div>
                    <span className="text-zinc-400 font-label text-xs flex items-center gap-1.5 mb-2">
                      <Calendar className="w-3.5 h-3.5" /> {item.date}
                    </span>
                    <h3 className="font-display text-lg font-bold text-zinc-900 dark:text-zinc-100 mb-3 hover:text-[#073789] line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="text-zinc-600 dark:text-zinc-400 font-sans text-xs md:text-sm line-clamp-3 mb-6 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <button 
                    onClick={() => setSelectedNews(item)}
                    className="text-[#073789] dark:text-blue-400 font-extrabold text-xs flex items-center gap-1 hover:underline cursor-pointer py-1 self-start"
                  >
                    Akhri warka <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Educational Campaign Call to action section */}
      <section className="py-20 px-5 md:px-12 max-w-7xl mx-auto">
        <div className="relative bg-[#073789] text-white rounded-3xl p-8 md:p-14 text-center overflow-hidden shadow-2xl">
          {/* Saffron and cyan glowing circular ornaments */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#fdb242]/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-sky-300/15 rounded-full blur-3xl" />

          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-black mb-6 leading-tight">
              Ma diyaarsan tahay inaad nagu soo biirto?
            </h2>
            <p className="font-sans text-base md:text-lg mb-10 opacity-90 leading-relaxed max-w-2xl mx-auto">
              Sii ilmahaaga fursad qaali ah oo ay ku helaan waxbarasho tayo sare leh oo isugu jirta mida aduunka casriga ah iyo tan aakhiro. Is-diiwaangelintii sanad dugsiyeedka cusub hadda waa furan yahay.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button 
                onClick={onEnrolClick}
                className="bg-[#fdb242] hover:bg-yellow-500 text-zinc-950 px-10 py-4 rounded-xl font-label text-base font-black shadow-lg scale-100 hover:scale-[1.03] active:scale-95 transition-all text-center flex items-center justify-center gap-2 cursor-pointer"
              >
                Hadda Is-diiwaangeli <GraduationCap className="w-5 h-5" />
              </button>
              <button 
                onClick={() => setView('contact')}
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white px-10 py-4 rounded-xl font-label text-base font-bold transition-all text-center cursor-pointer"
              >
                Nala soo xiriir
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Reading News Modal article */}
      {selectedNews && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-zinc-200 dark:border-zinc-800">
            <div className="relative h-64">
              <img 
                src={selectedNews.image} 
                alt={selectedNews.title} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <button 
                onClick={() => setSelectedNews(null)}
                className="absolute top-4 right-4 bg-black/50 hover:bg-black/80 text-white p-2 rounded-full transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-amber-400 font-label text-xs uppercase font-extrabold tracking-wider bg-black/40 px-2.5 py-1 rounded-md mb-2 inline-block">
                  {selectedNews.tag || "Al-Fajr News"}
                </span>
                <h3 className="text-white font-display text-xl md:text-2xl font-black">
                  {selectedNews.title}
                </h3>
              </div>
            </div>

            <div className="p-6 md:p-8 overflow-y-auto flex-1">
              <p className="text-zinc-400 font-label text-xs mb-4 flex items-center gap-1.5 border-b border-zinc-100 dark:border-zinc-800 pb-3">
                <Calendar className="w-4 h-4" /> Qoraalka la daabacay: {selectedNews.date}
              </p>
              <div className="text-zinc-700 dark:text-zinc-300 font-sans text-sm md:text-base leading-relaxed space-y-4">
                <p className="font-semibold text-[#073789] dark:text-blue-300">
                  {selectedNews.description}
                </p>
                <p>
                  {selectedNews.content}
                </p>
                <p className="text-xs text-zinc-500 font-semibold italic border-t border-zinc-105 dark:border-zinc-800/70 pt-4">
                  Xarunta Wararka & Isgaarsiinta - Dugsiga Al-Fajr Primary & Intermediate School.
                </p>
              </div>
            </div>

            <div className="p-4 bg-zinc-50 dark:bg-zinc-900 border-t border-zinc-100 dark:border-zinc-800 flex justify-end">
              <button 
                onClick={() => setSelectedNews(null)}
                className="bg-[#073789] hover:bg-blue-800 text-white text-xs font-bold px-5 py-2.5 rounded-lg font-label"
              >
                Xir Qoraalka
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
