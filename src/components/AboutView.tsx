/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ViewType } from '../types';
import { TEAM_MEMBERS, SCHOOL_VALUES, IMAGES } from '../data';
import { Eye, Target, Sparkles, GraduationCap, ArrowRight, ShieldCheck, HeartPulse, Cpu } from 'lucide-react';

interface AboutViewProps {
  setView: (view: ViewType) => void;
  onEnrolClick: () => void;
}

export default function AboutView({ setView, onEnrolClick }: AboutViewProps) {
  return (
    <div id="aboutViewContainer" className="animate-fadeIn">
      {/* About Us Hero Banner */}
      <section className="relative min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[#073789]/60 backdrop-blur-xs z-10" />
          <img 
            className="w-full h-full object-cover transition-transform duration-[10s] hover:scale-105" 
            alt="About Al-Fajr School Campus" 
            src={IMAGES.aboutHero}
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-20 text-center px-5 max-w-4xl mx-auto">
          <span className="bg-sky-100/25 dark:bg-zinc-800 text-white border border-white/20 px-4 py-1.5 rounded-full font-label text-xs font-semibold mb-4 inline-block uppercase tracking-wider">
            Ku soo dhowaada
          </span>
          <h1 className="text-white font-display text-4xl md:text-5xl lg:text-6xl font-black mb-4 tracking-tight leading-tight">
            Nagala Baro Al-Fajr School
          </h1>
          <p className="text-white/95 font-sans text-sm md:text-lg max-w-2xl mx-auto leading-relaxed">
            Halkaan ka baro taariikhdeena qotoda dheer, hadafkeena bulshada iyo sida aan u dhisno mustaqbalka carruurta Soomaaliyeed tan iyo sanadkii aasaaska ee 2001.
          </p>
        </div>
      </section>

      {/* School History section with retro/modern photo collage */}
      <section className="py-20 px-5 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Historical text description */}
          <div className="lg:col-span-6 relative">
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-amber-100 dark:bg-amber-950/20 rounded-full blur-3xl" />
            <div className="relative z-10 border-l-4 border-[#073789] pl-6 py-2">
              <span className="text-[#073789] dark:text-blue-400 text-xs font-bold font-label uppercase tracking-widest block mb-2">
                Hilinka Guusha
              </span>
              <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-extrabold text-zinc-900 dark:text-zinc-50 mb-6">
                Taariikhda Dugsiga
              </h2>
              <div className="space-y-4 text-zinc-650 dark:text-zinc-400 font-sans text-sm md:text-base leading-relaxed">
                <p>
                  <strong>Dugsiga Al-Fajr Primary & Intermediate School</strong> waxaa la aasaasay sanadkii masiixiga ee <strong>2001</strong>, iyadoo dhiiri-gelinta iyo ujeedada koowaad ay tahay bixinta waxbarasho tayo sare leh oo ku qotonta akhlaaqda Islaamka iyo aqoonta casriga ah ee aduunka.
                </p>
                <p>
                  In ka badan labaatan sano, waxaan u soo adeegnay kumanaan arday oo soomaaliyeed kuwaas oo maanta qaarkood yihiin xirfadlayaal, aqoonyahanno ka shaqeeya gudaha iyo dibadda dalka.
                </p>
                <p className="italic bg-zinc-100 dark:bg-zinc-900/50 p-4 rounded-xl text-zinc-650 dark:text-zinc-300 font-medium">
                  "Safarkeenna wuxuu ku bilowday dhisme yar iyo qolal kooban oo xaddidan, laakiin dadaalka iyo taageerada waalidka awgeed, maanta waxaan nahay mid ka mid ah dugsiyada ugu horreeya ee ugu casrisan magaalada Muqdisho."
                </p>
              </div>
            </div>
          </div>

          {/* Collage Images matching Al-Fajr school layout on About Us screen */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="space-y-4 pt-12">
              <div className="group overflow-hidden rounded-2xl shadow-md border border-zinc-200 dark:border-zinc-805 bg-zinc-100">
                <img 
                  className="w-full h-44 object-cover transform duration-500 group-hover:scale-105" 
                  src={IMAGES.historyOldBuilding} 
                  alt="Al-Fajr School establishment in 2001" 
                  referrerPolicy="no-referrer"
                />
                <div className="p-3 bg-white dark:bg-zinc-800">
                  <span className="text-[10px] font-bold text-zinc-500 font-label uppercase">Xarunta Hore (2001)</span>
                </div>
              </div>
              <div className="group overflow-hidden rounded-2xl shadow-md border border-zinc-200 dark:border-zinc-805 bg-zinc-100">
                <img 
                  className="w-full h-56 object-cover transform duration-500 group-hover:scale-105" 
                  src={IMAGES.historyComputerLab} 
                  alt="Al-Fajr Computer Lab facilities" 
                  referrerPolicy="no-referrer"
                />
                <div className="p-3 bg-white dark:bg-zinc-800 flex items-center gap-1.5 text-zinc-750 dark:text-zinc-200">
                  <Cpu className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                  <span className="text-[10px] font-bold font-label uppercase">Shaybaarka Kombiyuutarada</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="group overflow-hidden rounded-2xl shadow-md border border-zinc-200 dark:border-zinc-805 bg-zinc-100">
                <img 
                  className="w-full h-56 object-cover transform duration-500 group-hover:scale-105" 
                  src={IMAGES.historyGraduation} 
                  alt="Al-Fajr graduation ceremonies" 
                  referrerPolicy="no-referrer"
                />
                <div className="p-3 bg-white dark:bg-zinc-800 flex items-center gap-1.5 text-zinc-750 dark:text-zinc-200">
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  <span className="text-[10px] font-bold font-label uppercase">Qalanjabinta Dufcadaha</span>
                </div>
              </div>
              <div className="group overflow-hidden rounded-2xl shadow-md border border-zinc-200 dark:border-zinc-805 bg-zinc-100">
                <img 
                  className="w-full h-44 object-cover transform duration-500 group-hover:scale-105" 
                  src={IMAGES.historyCampusAerial} 
                  alt="Campus Aerial views Al-Fajr" 
                  referrerPolicy="no-referrer"
                />
                <div className="p-3 bg-white dark:bg-zinc-800">
                  <span className="text-[10px] font-bold text-zinc-500 font-label uppercase">Xarunta Maanta (Dhismaha Cusub)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision, Mission cards and Values statement */}
      <section className="bg-zinc-50 dark:bg-zinc-900/40 py-20 border-y border-zinc-200/50 dark:border-zinc-800/60">
        <div className="max-w-7xl mx-auto px-5 md:px-12">
          <div className="text-center mb-12">
            <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-extrabold text-[#073789] dark:text-blue-300">
              Aragtida &amp; Hadafka
            </h2>
            <p className="text-zinc-500 dark:text-zinc-400 font-sans text-sm md:text-base mt-2">
              Aasaaska iyo mabaadi'da aan ku dhisno jiilka cusub ee berrito hoggaamin doona.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Vision Card */}
            <div className="bg-white dark:bg-zinc-900 p-8 rounded-2xl border border-zinc-200/80 dark:border-zinc-800 shadow-sm flex flex-col gap-5 hover:shadow-md transition-all">
              <div className="w-12 h-12 bg-[#073789] text-white rounded-xl flex items-center justify-center shadow-sm shrink-0">
                <Eye className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-[#073789] dark:text-blue-300 mb-3 animate-pulse">
                  Aragtideena (Vision)
                </h3>
                <p className="text-zinc-650 dark:text-zinc-400 font-sans text-sm md:text-base leading-relaxed">
                  Inaan noqono xarun waxbarasho oo casri ah oo hormuud dhab ah ka ah gobolka, isla markaana soo saarta arday leh aqoon sare iyo anshax wanaagsan si ay u hoggaamiyaan horumarka bulshada Soomaaliyeed mustaqbalka dhow iyo kan fog.
                </p>
              </div>
            </div>

            {/* Mission Card */}
            <div className="bg-white dark:bg-zinc-900 p-8 rounded-2xl border-t-4 border-[#fdb242] border-x border-b border-zinc-200/80 dark:border-zinc-800 shadow-sm flex flex-col gap-5 hover:shadow-md transition-all">
              <div className="w-12 h-12 bg-[#fdb242] text-[#2a1800] rounded-xl flex items-center justify-center shadow-sm shrink-0">
                <Target className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-[#073789] dark:text-blue-300 mb-3">
                  Hadafkeena (Mission)
                </h3>
                <p className="text-zinc-650 dark:text-zinc-400 font-sans text-sm md:text-base leading-relaxed">
                  Inaan bixino deegaan waxbarasho oo ammaan ah, dhiirigelin leh, isla markaana ku qalabaysan ardayda xirfadaha iyo aqoonta qarnigan 21-aad iyadoo si gaar ah loo ilaalinayo qiyamka suuban ee diinteena Islaamka, dhaqanka iyo anshaxa wanaagsan.
                </p>
              </div>
            </div>
          </div>

          {/* Core values bento cards below */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
            {SCHOOL_VALUES.map((val) => (
              <div 
                key={val.id} 
                className="bg-white dark:bg-zinc-900 p-6 rounded-2xl text-center border border-zinc-200/70 dark:border-zinc-800 hover:border-[#073789] dark:hover:border-blue-400 transition-all duration-300 group shadow-xs"
              >
                <div className="text-2xl font-bold text-[#073789] dark:text-blue-400 mb-2 font-display bg-blue-50 dark:bg-zinc-850 py-1.5 px-3 rounded-lg inline-block group-hover:scale-105 transition-transform">
                  {val.title}
                </div>
                <p className="text-zinc-500 dark:text-zinc-400 text-xs font-sans leading-relaxed mt-2 line-clamp-3">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* School Leadership Team matching screenshot headshots exactly */}
      <section className="py-20 px-5 md:px-12 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-[#073789] dark:text-blue-400 font-extrabold tracking-widest uppercase font-label text-xs px-3 py-1 bg-blue-50 dark:bg-blue-900/20 rounded-full">
            Maamulka Sare
          </span>
          <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-extrabold text-zinc-900 dark:text-zinc-50 mt-3 tracking-tight">
            Maamulka Dugsiga
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 font-sans text-sm md:text-base mt-2 max-w-lg mx-auto">
            Hoggaamiyayaasha u go'ay guusha ardaydeena iyo horumarka joogtada ah ee dugsiga.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {TEAM_MEMBERS.map((member) => (
            <div 
              key={member.name} 
              className="flex flex-col items-center text-center p-6 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 hover:shadow-lg transition-all duration-300 group"
            >
              <div className="w-32 h-32 rounded-full overflow-hidden mb-5 ring-4 ring-[#dae2ff] dark:ring-blue-950/50 group-hover:ring-[#073789] dark:group-hover:ring-blue-400 transition-all shadow-md shrink-0">
                <img 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                  src={member.image} 
                  alt={member.name} 
                  referrerPolicy="no-referrer"
                />
              </div>
              <h3 className="font-display text-lg font-black text-[#073789] dark:text-blue-300">
                {member.name}
              </h3>
              <p className="text-amber-600 dark:text-[#ffb956] font-label text-xs sm:text-sm font-semibold mb-3">
                {member.role}
              </p>
              <p className="text-zinc-650 dark:text-zinc-450 text-xs sm:text-sm font-sans px-3">
                {member.experience}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* About View Bottom CTA */}
      <section className="bg-[#073789] text-white py-16 px-5 border-t border-zinc-200 dark:border-zinc-800">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display text-2xl md:text-3.5xl font-extrabold mb-4">
            Ma doonaysaa inuu ilmahaagu ka mid noqdo qoyska Al-Fajr?
          </h2>
          <p className="mb-8 opacity-90 font-sans text-sm md:text-base max-w-lg mx-auto">
            Diiwaangelinta sanad dugsiyeedka cusub waa furan tahay. Booskaagu ha ku dhaafin ee is-diiwaangeli hadda!
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button 
              onClick={onEnrolClick}
              className="bg-[#fdb242] hover:bg-yellow-500 text-zinc-950 px-8 py-3.5 rounded-full font-label text-sm font-black transition-all shadow-md cursor-pointer"
            >
              Isdiiwaangeli Hadda
            </button>
            <button 
              onClick={() => setView('contact')}
              className="border border-white/50 hover:bg-white/10 px-8 py-3.5 rounded-full font-label text-sm font-bold transition-all cursor-pointer"
            >
              Nala Soo Xiriir
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
