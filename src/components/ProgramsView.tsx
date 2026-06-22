/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ViewType } from '../types';
import { BookOpen, GraduationCap, Calendar, CheckSquare, Sparkles, Languages, Compass, Calculator, Library, Code } from 'lucide-react';
import { IMAGES } from '../data';

interface ProgramsViewProps {
  onEnrolClick: () => void;
}

export default function ProgramsView({ onEnrolClick }: ProgramsViewProps) {
  const [activeTab, setActiveTab] = useState<'primary' | 'intermediate'>('primary');

  const primarySubjects = [
    { title: 'Tarbiyad Islaami ah', desc: 'Barashada aasaaska diinta, Qur’aanka & Ducooyinka', icon: Library, color: 'text-emerald-600 bg-emerald-50' },
    { title: 'Somali Language', desc: 'Akhriska, higgaadda iyo hodantinnimo afka hooyo', icon: Languages, color: 'text-rose-600 bg-rose-50' },
    { title: 'English & English Literacy', desc: 'Phonics, vocabulary, and early reading comprehension', icon: Languages, color: 'text-blue-600 bg-blue-50' },
    { title: 'Arabic Language', desc: 'Barashada higgaadda Carabiga & wada-sheekaysiga fudud', icon: Languages, color: 'text-teal-600 bg-teal-50' },
    { title: 'Mathematics', desc: 'Numbers, basic operations, shapes, and measurements', icon: Calculator, color: 'text-amber-600 bg-amber-50' },
    { title: 'Environmental Science', desc: 'Fahamka deegaanka ku xeeran, xayawaanka iyo dhirta', icon: Compass, color: 'text-sky-600 bg-sky-50' }
  ];

  const intermediateSubjects = [
    { title: 'Advanced Islamic Studies', desc: 'Barashada Fiqhiga, Xadiithka, iyo Taariikhda Islaamka', icon: Library, color: 'text-emerald-700 bg-emerald-100/60' },
    { title: 'Mathematics & Pre-Algebra', desc: 'Equations, advanced fractions, decimals, and logic', icon: Calculator, color: 'text-amber-700 bg-amber-100/60' },
    { title: 'Biology & Physical Science', desc: 'Laboratory-based physics, chemistry, and human biology', icon: Compass, color: 'text-sky-700 bg-sky-100/60' },
    { title: 'Computer Science (IT)', desc: 'Coding logic, web fundamentals, and computer operations', icon: Code, color: 'text-indigo-700 bg-indigo-100/60' },
    { title: 'Social Studies & Somali History', desc: 'Somali Geography, regional histography, and civics', icon: Library, color: 'text-rose-700 bg-rose-100/60' },
    { title: 'English Literature', desc: 'Grammar mechanics, creative essay wiring, and debate skills', icon: Languages, color: 'text-blue-700 bg-blue-100/60' }
  ];

  return (
    <div id="programsViewLayout" className="animate-fadeIn max-w-7xl mx-auto px-5 md:px-12 py-12">
      {/* View Header */}
      <div className="text-center mb-12">
        <span className="text-[#073789] dark:text-blue-400 font-extrabold tracking-widest uppercase font-label text-xs px-3 py-1 bg-blue-50 dark:bg-blue-900/20 rounded-full">
          Heerarka Waxbarasho
        </span>
        <h1 className="font-display text-3xl md:text-5xl font-black text-zinc-900 dark:text-zinc-50 mt-3">
          Our Academic Programs
        </h1>
        <p className="text-zinc-500 max-w-xl mx-auto mt-2 text-sm md:text-base font-sans">
          Waxaan bixinaa manhaj isku-dhafan oo u diyaarinaya ardayda tacliin heersare ah oo caalami ah iyo anshax toosan.
        </p>
      </div>

      {/* Program Selector Tabs */}
      <div className="flex justify-center mb-12">
        <div className="bg-zinc-100 dark:bg-zinc-900 p-1.5 rounded-2xl inline-flex gap-2">
          <button
            onClick={() => setActiveTab('primary')}
            className={`px-6 py-3 rounded-xl font-label text-sm font-bold tracking-wide transition-all ${
              activeTab === 'primary'
                ? 'bg-[#073789] text-white shadow-md'
                : 'text-zinc-650 dark:text-zinc-450 hover:bg-zinc-200 dark:hover:bg-zinc-800'
            }`}
          >
            Waxbarashada Hoose (Primary Grades 1-6)
          </button>
          <button
            onClick={() => setActiveTab('intermediate')}
            className={`px-6 py-3 rounded-xl font-label text-sm font-bold tracking-wide transition-all ${
              activeTab === 'intermediate'
                ? 'bg-[#073789] text-white shadow-md'
                : 'text-zinc-650 dark:text-zinc-450 hover:bg-zinc-200 dark:hover:bg-zinc-800'
            }`}
          >
            Dugsiga Dhexe (Intermediate Grades 7-9)
          </button>
        </div>
      </div>

      {/* Program Details Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
        {/* Left Side: Overview info */}
        <div className="lg:col-span-5 order-2 lg:order-1 bg-white dark:bg-zinc-900 p-6 md:p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
          <div className="inline-flex items-center gap-1.5 bg-[#ffddb5] text-[#2a1800] px-3 py-1 rounded-full text-xs font-black font-label mb-5">
            <Sparkles className="w-3.5 h-3.5" /> Highlights of this phase
          </div>
          
          {activeTab === 'primary' ? (
            <div>
              <h2 className="font-display text-2xl font-black text-[#073789] dark:text-blue-300 mb-4">
                Primary Education Overview
              </h2>
              <p className="text-zinc-650 dark:text-zinc-400 font-sans text-sm md:text-base leading-relaxed mb-6">
                Heerkan waxbarasho wuxuu dhisayaa aasaaska ilmuhu u baahan yahay. Waxaan xoogga saaraynaa akhriska, qoraalka, iyo fahamka fudud asagoo ilmuhu ku helaya jawi farxad iyo ammaan leh.
              </p>
              
              <div className="space-y-4">
                <div className="flex gap-3">
                  <CheckSquare className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm text-zinc-900 dark:text-zinc-100">Jawi Baashaal iyo Naxariis leh</h4>
                    <p className="text-xs text-zinc-500">Macallimiintu waxay ku barayaan carruurta si dabeecad suuban leh.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <CheckSquare className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm text-zinc-900 dark:text-zinc-100">Ahmiyadda Luuqadda Hooyo</h4>
                    <p className="text-xs text-zinc-500">Arday kasta wuxuu marka hore baranayaa qoraalka saxda ah ee af soomaaliga.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <CheckSquare className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm text-zinc-900 dark:text-zinc-100">Qur'aanka iyo Tarbiyadda</h4>
                    <p className="text-xs text-zinc-500">Casharo maalinle ah oo ku qotoma xifdinta Qur’aanka iyo barashada ducooyinka.</p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div>
              <h2 className="font-display text-2xl font-black text-[#073789] dark:text-blue-300 mb-4">
                Intermediate Education Overview
              </h2>
              <p className="text-zinc-650 dark:text-zinc-400 font-sans text-sm md:text-base leading-relaxed mb-6">
                Dugsiga dhexe ee Al-Fajr waa meel dhalinyarada loogu diyaariyo heerarka sare ee mustaqbalkooda. Waxaan ku baraynaa fikirka madaxa banaan, xalinta mushkiladaha adag ee xisaabta iyo sayniska.
              </p>

              <div className="space-y-4">
                <div className="flex gap-3">
                  <CheckSquare className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm text-zinc-900 dark:text-zinc-100">Casharo Lab-ku-salaysan</h4>
                    <p className="text-xs text-zinc-500">Sayniska ma ahan kaliya akhris ee ardaydu waxay qabtaan tijaabooyin toos ah.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <CheckSquare className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm text-zinc-900 dark:text-zinc-100">Barashada IT iyo Teknoolajiyada</h4>
                    <p className="text-xs text-zinc-500">Aasaaska barashada kombuyuutarada iyo sida internetka looga faa'ideysto.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <CheckSquare className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm text-zinc-900 dark:text-zinc-100">Tartamada Doodaha iyo Bulshada</h4>
                    <p className="text-xs text-zinc-500">Dhisidda kalsoonida dhalinyarada si ay uga dhex muuqdaan shacabka.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="border-t border-zinc-150 dark:border-zinc-800 pt-6 mt-8">
            <button
              onClick={onEnrolClick}
              className="w-full bg-[#073789] hover:bg-blue-800 text-white rounded-xl py-3 font-label text-sm font-bold transition-all shadow-sm flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <GraduationCap className="w-4 h-4" /> Enrol My Child in This Phase
            </button>
          </div>
        </div>

        {/* Right Side: Subjects grid */}
        <div className="lg:col-span-7 order-1 lg:order-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {(activeTab === 'primary' ? primarySubjects : intermediateSubjects).map((subj, idx) => {
              const Icon = subj.icon;
              return (
                <div 
                  key={idx} 
                  className="bg-white dark:bg-zinc-900 p-5 rounded-2xl border border-zinc-200 dark:border-zinc-805 hover:border-blue-400 dark:hover:border-zinc-600 transition-all flex items-start gap-4 shadow-xs hover:shadow-xs group"
                >
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform ${subj.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-zinc-900 dark:text-zinc-100 text-sm md:text-base font-display">
                      {subj.title}
                    </h4>
                    <p className="text-zinc-500 dark:text-zinc-400 text-xs font-sans mt-1 leading-relaxed">
                      {subj.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-yellow-50 dark:bg-zinc-900 rounded-2xl p-6 border border-amber-200/50 dark:border-zinc-800 mt-6 flex flex-col sm:flex-row gap-5 items-center">
            <span className="p-3 rounded-full bg-amber-100 text-amber-700 shrink-0">
              <Calendar className="w-6 h-6 animate-pulse" />
            </span>
            <div>
              <h4 className="font-bold text-amber-900 dark:text-amber-300 text-sm font-display uppercase tracking-wider">Schedule & Duration</h4>
              <p className="text-xs sm:text-sm text-zinc-650 dark:text-zinc-400 font-sans leading-relaxed mt-1">
                Sanad dugsiyeedku wuxuu ka bilaawdaa bisha <strong>August</strong> wuxuuna ku dhamaadaa bisha <strong>June</strong> ee sanad kasta. Darsi-wadiddu waxay maalin kasta socotaa <strong>7:30 AM ilaa 12:45 PM</strong> laga bilaabo Sabti ilaa Arbaco.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Extracurricular details banner with beautiful metrics */}
      <section className="bg-gradient-to-r from-blue-50/70 to-indigo-50/70 dark:from-zinc-900 dark:to-zinc-850 rounded-3xl p-8 border border-blue-100 dark:border-zinc-800">
        <div className="flex flex-col lg:flex-row gap-8 items-center justify-between">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-1.5 bg-blue-100 dark:bg-blue-900/35 text-[#073789] dark:text-blue-300 px-3 py-1 rounded-full text-xs font-bold font-label mb-3">
              Activities Outside Classes
            </div>
            <h3 className="font-display text-2xl font-black text-zinc-900 dark:text-zinc-50 mb-3">
              Hawlaha Dheeraadka ah ee Iskuulka
            </h3>
            <p className="text-zinc-650 dark:text-zinc-400 font-sans text-sm leading-relaxed">
              Dhismaha qofnimada ardayga kuma koobna fasalka gudihiisa oo kaliya. Sidaa darteed, Dugsiga Al-Fajr wuxuu qabanqaabiyaa kulamo isboorti, dalxiis aqoon-koror ah, tartamo cilmiyeed, munaasabado diini ah, iyo qaar kaloo badan oo kor u qaadaya tayada ardayga.
            </p>
          </div>

          <div className="grid grid-cols-2 xs:grid-cols-3 gap-4 w-full lg:w-auto">
            <div className="bg-white dark:bg-zinc-900 p-4 rounded-xl text-center border border-zinc-100 dark:border-zinc-800">
              <span className="text-[#073789] font-black text-3xl font-display">12+</span>
              <p className="text-zinc-400 text-xs mt-1">Isboorti & Tartamo</p>
            </div>
            <div className="bg-white dark:bg-zinc-900 p-4 rounded-xl text-center border border-zinc-100 dark:border-zinc-800">
              <span className="text-[#073789] font-black text-3xl font-display">5+</span>
              <p className="text-zinc-400 text-xs mt-1">Dhar/Farshaxan</p>
            </div>
            <div className="bg-white dark:bg-zinc-900 p-4 rounded-xl text-center border border-zinc-100 dark:border-zinc-800 col-span-2 xs:col-span-1">
              <span className="text-[#073789] font-black text-3xl font-display">100%</span>
              <p className="text-zinc-400 text-xs mt-1">Participation</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
