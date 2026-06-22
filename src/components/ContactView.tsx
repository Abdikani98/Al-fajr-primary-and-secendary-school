/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ContactMessage } from '../types';
import { IMAGES } from '../data';
import { MapPin, Phone, Mail, Clock, Send, ShieldCheck, Map, CheckCircle2, Award } from 'lucide-react';

export default function ContactView() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('General Inquiry');
  const [message, setMessage] = useState('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !message) {
      alert('Fadlan buuxi dhamaan meelaha lagama maarmaanka ah.');
      return;
    }

    setIsSubmitting(true);
    
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
      
      // Clear fields
      setFullName('');
      setEmail('');
      setSubject('General Inquiry');
      setMessage('');

      setTimeout(() => {
        setIsSent(false);
      }, 5000);
    }, 1500);
  };

  return (
    <div id="contactViewMain" className="animate-fadeIn">
      {/* Hero Banner header */}
      <section className="relative min-h-[350px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[#073789]/50 z-10" />
          <img 
            className="w-full h-full object-cover" 
            alt="Dawn light on Al-Fajr School Building" 
            src={IMAGES.contactHero}
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-20 w-full max-w-7xl mx-auto px-5 md:px-12 text-left">
          <div className="max-w-2xl">
            <h1 className="text-white font-display text-4xl md:text-5xl font-black text-shadow-sm mb-4">
              Get in Touch
            </h1>
            <p className="text-white/95 text-sm md:text-lg font-sans max-w-lg leading-relaxed">
              Have questions about our curriculum or enrollment? Our dedicated support team is here to help your child start their journey at Al-Fajr School smoothly.
            </p>
          </div>
        </div>
      </section>

      {/* Main Grid: Info Sidebar & Form Content */}
      <section className="py-16 px-5 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Left Form: Send a message */}
          <div className="md:col-span-7 bg-white dark:bg-zinc-900 p-6 md:p-10 rounded-3xl border border-zinc-200 dark:border-zinc-805 shadow-sm">
            <h2 className="font-display font-black text-xl md:text-2xl text-[#073789] dark:text-blue-300 mb-6">
              Send us a Message
            </h2>
            
            <form onSubmit={handleSendMessage} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5 text-left">
                  <label className="font-label text-xs font-semibold text-zinc-650 dark:text-zinc-450" htmlFor="name">
                    Full Name *
                  </label>
                  <input 
                    type="text"
                    id="name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="John Doe"
                    required
                    className="p-3 border border-zinc-300 dark:border-zinc-700 rounded-xl text-xs sm:text-sm bg-white dark:bg-zinc-950 focus:border-[#073789] focus:outline-none transition-all"
                  />
                </div>
                
                <div className="flex flex-col gap-1.5 text-left">
                  <label className="font-label text-xs font-semibold text-zinc-650 dark:text-zinc-450" htmlFor="email">
                    Email Address *
                  </label>
                  <input 
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john@example.com"
                    required
                    className="p-3 border border-zinc-300 dark:border-zinc-700 rounded-xl text-xs sm:text-sm bg-white dark:bg-zinc-950 focus:border-[#073789] focus:outline-none transition-all"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5 text-left">
                <label className="font-label text-xs font-semibold text-zinc-650 dark:text-zinc-450" htmlFor="subject">
                  Subject *
                </label>
                <select
                  id="subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="p-3 border border-zinc-300 dark:border-zinc-700 rounded-xl text-xs sm:text-sm bg-white dark:bg-zinc-950 focus:border-[#073789] focus:outline-none transition-all text-zinc-800 dark:text-zinc-200"
                >
                  <option value="General Inquiry">General Inquiry (Su'aalo Guud)</option>
                  <option value="Admissions">Admissions &amp; Enrolment (Diiwaangelin)</option>
                  <option value="Academic Programs">Academic Programs (Manhajka Waxbarasho)</option>
                  <option value="Career Opportunities">Career &amp; Teaching jobs</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5 text-left">
                <label className="font-label text-xs font-semibold text-zinc-650 dark:text-zinc-450" htmlFor="message">
                  Message *
                </label>
                <textarea 
                  id="message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us how we can help..."
                  required
                  className="p-3 border border-zinc-300 dark:border-zinc-700 rounded-xl text-xs sm:text-sm bg-white dark:bg-zinc-950 focus:border-[#073789] focus:outline-none transition-all resize-none"
                />
              </div>

              {isSent ? (
                <div className="bg-emerald-50 dark:bg-emerald-950/40 p-4 rounded-xl border border-emerald-250 text-emerald-800 dark:text-emerald-300 text-xs sm:text-sm flex items-center gap-2 font-semibold">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>Fariintaada waa la diray oo guul bay ku gaartay maamulka! Waad ku mahadsan tahay nala soo xiriirka.</span>
                </div>
              ) : (
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto bg-[#fdb242] hover:bg-[#e49c2f] text-[#2a1800] px-10 py-3.5 rounded-full font-label text-sm sm:text-base font-bold shadow-md scale-100 active:scale-95 transition-transform flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <span className="animate-pulse">Loading...</span>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-4 h-4 shrink-0" />
                    </>
                  )}
                </button>
              )}
            </form>
          </div>

          {/* Right Information Sidebar block */}
          <div className="md:col-span-5 space-y-6">
            <div className="bg-[#073789] text-white p-6 md:p-8 rounded-3xl shadow-lg relative overflow-hidden text-left">
              <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full blur-2xl font-mono" />
              <h3 className="font-display font-black text-xl mb-6 relative z-10">
                Contact Information
              </h3>
              
              <ul className="space-y-5 relative z-10 text-xs sm:text-sm font-sans">
                <li className="flex items-start gap-3.5">
                  <span className="bg-white/20 p-2 rounded-xl text-white shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="font-label text-xs font-bold text-amber-300 uppercase tracking-widest">Our Address</p>
                    <p className="mt-1 leading-relaxed text-zinc-100">
                      123 Education Boulevard, Ar-Rayyan District, Riyadh 12345, Saudi Arabia / Muqdisho, Soomaaliya
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="bg-white/20 p-2 rounded-xl text-white shrink-0 mt-0.5">
                    <Phone className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="font-label text-xs font-bold text-amber-300 uppercase tracking-widest">Phone Numbers</p>
                    <p className="mt-1 leading-relaxed text-zinc-100">
                      +252 61 718 2001 <br />
                      +252 61 530 2001
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="bg-white/20 p-2 rounded-xl text-white shrink-0 mt-0.5">
                    <Mail className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="font-label text-xs font-bold text-amber-300 uppercase tracking-widest">Email Support</p>
                    <p className="mt-1 leading-relaxed text-zinc-100">
                      info@al-fajr.edu.so <br />
                      admissions@al-fajr.edu.so
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="bg-white/20 p-2 rounded-xl text-white shrink-0 mt-0.5">
                    <Clock className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="font-label text-xs font-bold text-amber-300 uppercase tracking-widest">Office Hours</p>
                    <p className="mt-1 leading-relaxed text-zinc-100">
                      Saturday - Wednesday: 7:30 AM - 1:00 PM
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Stylized high-quality map snapshot container */}
            <div className="bg-zinc-100 dark:bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-200 dark:border-zinc-800 h-[280px] shadow-sm relative group">
              <div className="absolute inset-0 z-0 bg-zinc-200 dark:bg-zinc-950 flex items-center justify-center">
                <div className="text-center p-4">
                  <Map className="w-8 h-8 text-zinc-400 mx-auto mb-2 animate-pulse" />
                  <p className="text-xs text-zinc-500 font-label uppercase tracking-widest">Map Loading...</p>
                </div>
              </div>
              <div 
                className="w-full h-full relative z-10 grayscale hover:grayscale-0 transition-all duration-500 cursor-pointer"
                onClick={() => alert("Muqdisho, Somalia School Campus locator.")}
              >
                <img 
                  className="w-full h-full object-cover" 
                  alt="Stylized map showing Al-Fajr Primary and Intermediate School campus" 
                  src={IMAGES.mapSnapshot}
                  referrerPolicy="no-referrer"
                />
                
                {/* Bouncing pin indicator matching original template exactly */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="bg-[#073789] text-white p-3 rounded-full shadow-2xl animate-bounce border-2 border-white">
                    <MapPin className="w-5 h-5 shrink-0" />
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Accreditation strip requested inside other forms */}
      <section className="bg-zinc-100/50 dark:bg-zinc-950/40 py-8 border-t border-zinc-200 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto px-5 md:px-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 opacity-80">
            <p className="font-label text-xs sm:text-sm font-semibold text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5 justify-center">
              <Award className="w-4 h-4 text-amber-500" /> Proudly Accredited &amp; Affiliated By:
            </p>
            <div className="flex flex-wrap gap-6 sm:gap-10 justify-center items-center text-zinc-400 dark:text-zinc-650 font-bold tracking-tight text-sm">
              <span className="hover:text-zinc-700 dark:hover:text-zinc-350 transition-colors">MOE SOOMAALIYA</span>
              <span className="hover:text-zinc-700 dark:hover:text-zinc-350 transition-colors">COBIS</span>
              <span className="hover:text-zinc-700 dark:hover:text-zinc-350 transition-colors">ORGANIZATION AL FAJR</span>
              <span className="hover:text-zinc-700 dark:hover:text-zinc-350 transition-colors">BRITISH COUNCIL</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
