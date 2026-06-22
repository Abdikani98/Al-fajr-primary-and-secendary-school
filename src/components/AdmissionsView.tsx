/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { EnrollmentApplication } from '../types';
import { INITIAL_APPLICATIONS } from '../data';
import { 
  GraduationCap, 
  Plus, 
  History, 
  CheckCircle, 
  Clock, 
  FileText, 
  User, 
  Phone, 
  Mail, 
  ShieldAlert, 
  Trash2, 
  ChevronRight, 
  Award,
  Download,
  Search,
  Filter,
  CheckCircle2,
  FileBadge
} from 'lucide-react';

export default function AdmissionsView() {
  const [applications, setApplications] = useState<EnrollmentApplication[]>([]);
  const [activeTab, setActiveTab] = useState<'apply' | 'track'>('apply');
  
  // Form State
  const [studentName, setStudentName] = useState('');
  const [studentAge, setStudentAge] = useState('');
  const [studentGender, setStudentGender] = useState<'wiil' | 'gabar' | 'other'>('wiil');
  const [gradeApplied, setGradeApplied] = useState<EnrollmentApplication['gradeApplied']>('Primary - Grade 1');
  const [parentName, setParentName] = useState('');
  const [parentPhone, setParentPhone] = useState('');
  const [parentEmail, setParentEmail] = useState('');
  const [previousSchool, setPreviousSchool] = useState('');
  
  // Interactive UI State
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [selectedApplication, setSelectedApplication] = useState<EnrollmentApplication | null>(null);
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);

  // Load initial applications on mount
  useEffect(() => {
    const saved = localStorage.getItem('alfajr_enrollments');
    if (saved) {
      try {
        setApplications(JSON.parse(saved));
      } catch (e) {
        setApplications(INITIAL_APPLICATIONS as EnrollmentApplication[]);
      }
    } else {
      setApplications(INITIAL_APPLICATIONS as EnrollmentApplication[]);
      localStorage.setItem('alfajr_enrollments', JSON.stringify(INITIAL_APPLICATIONS));
    }
  }, []);

  const handleCreateApplication = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName || !parentName || !parentPhone || !parentEmail) {
      alert('Fadlan buuxi dhamaan meelaha lagama maarmaanka ah.');
      return;
    }

    const newApp: EnrollmentApplication = {
      id: `APP-${Math.floor(1000 + Math.random() * 9000)}`,
      studentName,
      studentAge: Number(studentAge) || 6,
      studentGender,
      gradeApplied,
      parentName,
      parentPhone,
      parentEmail,
      previousSchool: previousSchool || 'None',
      submittedAt: new Date().toISOString(),
      status: 'Pending Review',
      applicationNotes: 'Application received and automatically queued for registry verification.'
    };

    const updated = [newApp, ...applications];
    setApplications(updated);
    localStorage.setItem('alfajr_enrollments', JSON.stringify(updated));

    // Clear form
    setStudentName('');
    setStudentAge('');
    setStudentGender('wiil');
    setGradeApplied('Primary - Grade 1');
    setParentName('');
    setParentPhone('');
    setParentEmail('');
    setPreviousSchool('');
    
    // UI response
    setCurrentStep(1);
    setSuccessMessage(`Foomka diiwaangelinta ee arday ${newApp.studentName} waa la diray! Nambarkaaga codsiga waa ${newApp.id}.`);
    setActiveTab('track');
    setSelectedApplication(newApp);

    // Auto clear notification
    setTimeout(() => {
      setSuccessMessage(null);
    }, 10000);
  };

  const handleDeleteApplication = (id: string) => {
    if (confirm('Ma hubtaa inaad rabto inaad tirtirto codsigan diiwaangelinta?')) {
      const updated = applications.filter(app => app.id !== id);
      setApplications(updated);
      localStorage.setItem('alfajr_enrollments', JSON.stringify(updated));
      if (selectedApplication?.id === id) {
        setSelectedApplication(null);
      }
    }
  };

  const filteredApps = applications.filter(app => {
    const matchesSearch = 
      app.studentName.toLowerCase().includes(searchQuery.toLowerCase()) || 
      app.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.parentName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStatus === 'All' || app.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="max-w-7xl mx-auto px-5 md:px-12 py-12">
      {/* Page Heading */}
      <div className="text-center mb-12">
        <span className="text-[#073789] dark:text-blue-400 font-extrabold tracking-widest uppercase font-label text-xs px-3 py-1 bg-amber-100 text-amber-900 rounded-full">
          Diiwaangelinta Iskuulka
        </span>
        <h1 className="font-display text-3xl md:text-5xl font-black text-zinc-900 dark:text-zinc-50 mt-3 tracking-tight">
          Admissions &amp; Enrolment
        </h1>
        <p className="text-zinc-500 max-w-xl mx-auto mt-2 text-sm md:text-base font-sans">
          Ku soo biiri qoyskayaga Al-Fajr! Fadlan u buuxi foomka si sax ah si ilmahaagu uu u helo fursad waxbarasho oo casri ah.
        </p>
      </div>

      {/* Action Selector Menu bar tabs */}
      <div className="flex justify-center border-b border-zinc-200 dark:border-zinc-850 mb-12">
        <div className="flex gap-8">
          <button
            onClick={() => setActiveTab('apply')}
            className={`py-4 px-2 font-label text-sm font-bold tracking-wide relative transition-all ${
              activeTab === 'apply'
                ? 'text-[#073789] dark:text-blue-400 border-b-2 border-[#073789] dark:border-blue-400'
                : 'text-zinc-500 hover:text-[#073789] dark:hover:text-blue-300'
            }`}
          >
            <span className="flex items-center gap-2">
              <Plus className="w-4 h-4" /> 1. Buuxi Foomka Cusub
            </span>
          </button>
          <button
            onClick={() => setActiveTab('track')}
            className={`py-4 px-2 font-label text-sm font-bold tracking-wide relative transition-all ${
              activeTab === 'track'
                ? 'text-[#073789] dark:text-blue-400 border-b-2 border-[#073789] dark:border-blue-400'
                : 'text-zinc-500 hover:text-[#073789] dark:hover:text-blue-300'
            }`}
          >
            <span className="flex items-center gap-2">
              <History className="w-4 h-4" /> 2. Lasosoco Codsiyadaada ({applications.length})
            </span>
          </button>
        </div>
      </div>

      {/* Success Banner */}
      {successMessage && (
        <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 text-emerald-800 dark:text-emerald-300 p-5 rounded-2xl mb-8 flex items-start gap-3 animate-fadeIn">
          <CheckCircle className="w-6 h-6 shrink-0 mt-0.5" />
          <div className="flex-1">
            <h4 className="font-bold text-sm md:text-base font-display">Codsiga waa lamber-gareeyey si guul ah!</h4>
            <p className="text-xs md:text-sm mt-1">{successMessage}</p>
          </div>
          <button 
            onClick={() => setSuccessMessage(null)}
            className="text-emerald-600 hover:text-emerald-900 font-extrabold text-xs"
          >
            Clear
          </button>
        </div>
      )}

      {activeTab === 'apply' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          {/* Left instructions block */}
          <div className="lg:col-span-4 bg-zinc-50 dark:bg-zinc-900 p-6 md:p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800">
            <h3 className="font-display font-black text-lg text-zinc-900 dark:text-zinc-100 mb-4">
              Hagaha Diiwaangelinta
            </h3>
            
            <div className="space-y-6 text-xs sm:text-sm text-zinc-650 dark:text-zinc-400 font-sans">
              <div className="flex gap-3">
                <span className="w-6 h-6 bg-[#073789] text-white flex items-center justify-center font-bold rounded-full shrink-0">1</span>
                <div>
                  <h4 className="font-bold text-zinc-900 dark:text-zinc-105">Macluumaadka Ardayga</h4>
                  <p className="text-zinc-500 text-xs mt-0.5">Buuxi magaca, da'da, grade-ka uu ardaygu u codsanayo.</p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="w-6 h-6 bg-[#073789] text-white flex items-center justify-center font-bold rounded-full shrink-0">2</span>
                <div>
                  <h4 className="font-bold text-zinc-900 dark:text-zinc-105">Xiriirka Waalidka</h4>
                  <p className="text-zinc-500 text-xs mt-0.5">Lambarada taleefanka iyo emailka laguugu soo dirayo go'aanka.</p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="w-6 h-6 bg-[#073789] text-white flex items-center justify-center font-bold rounded-full shrink-0">3</span>
                <div>
                  <h4 className="font-bold text-zinc-900 dark:text-zinc-105">Qiimaynta & Wareysiga</h4>
                  <p className="text-zinc-505 text-xs mt-0.5">Kulanka qiimaynta heerka ardayga oo lagu qabanayo xarunta iskuulka.</p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-zinc-200 dark:border-zinc-800 bg-[#dae2ff] dark:bg-blue-950/40 p-4 rounded-xl">
              <div className="flex items-center gap-2 text-blue-900 dark:text-blue-300 font-bold text-xs uppercase tracking-wider font-label">
                <ShieldAlert className="w-4 h-4 text-blue-800 shrink-0" />
                <span>Admission Deadlines</span>
              </div>
              <p className="text-zinc-700 dark:text-zinc-400 text-xs font-sans leading-relaxed mt-2">
                Diiwaangelintu waxay furantahay inta ka horreysa <strong>August 1, 2026</strong>. Boosasku waa kooban yihiin, fadlan soo gudbi codsigaaga goor hore.
              </p>
            </div>
          </div>

          {/* Form container */}
          <div className="lg:col-span-8 bg-white dark:bg-zinc-900 p-6 md:p-10 rounded-3xl border border-zinc-200 dark:border-zinc-805 shadow-xs">
            {/* Step Breadcrumbs header */}
            <div className="flex justify-between items-center mb-8 bg-zinc-50 dark:bg-zinc-850 p-4 rounded-xl">
              <span className={`text-xs font-bold font-label ${currentStep === 1 ? 'text-[#073789] underline' : 'text-zinc-400'}`}>
                1. Macluumaadka Ardayga
              </span>
              <ChevronRight className="w-4 h-4 text-zinc-300" />
              <span className={`text-xs font-bold font-label ${currentStep === 2 ? 'text-[#073789] underline' : 'text-zinc-400'}`}>
                2. Xiriirka Waalidka
              </span>
              <ChevronRight className="w-4 h-4 text-zinc-300" />
              <span className={`text-xs font-bold font-label ${currentStep === 3 ? 'text-[#073789] underline' : 'text-zinc-400'}`}>
                3. Dib-u-eegis & Gudbin
              </span>
            </div>

            <form onSubmit={handleCreateApplication} className="space-y-6">
              {currentStep === 1 && (
                <div className="space-y-5 animate-fadeIn">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5 text-left">
                      <label className="font-label text-xs sm:text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                        Magaca oo Dhammaystiran (Student Full Name) *
                      </label>
                      <input 
                        type="text"
                        value={studentName}
                        onChange={(e) => setStudentName(e.target.value)}
                        placeholder="Tusaale: Anas Bashir Mohamed"
                        className="p-3 border border-zinc-300 dark:border-zinc-700 rounded-lg text-sm bg-white dark:bg-zinc-950 focus:border-[#073789] focus:outline-none"
                        required
                      />
                    </div>

                    <div className="flex flex-col gap-1.5 text-left">
                      <label className="font-label text-xs sm:text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                        Da'da Ardayga (Student Age) *
                      </label>
                      <input 
                        type="number"
                        min="5"
                        max="17"
                        value={studentAge}
                        onChange={(e) => setStudentAge(e.target.value)}
                        placeholder="Tusaale: 7"
                        className="p-3 border border-zinc-300 dark:border-zinc-700 rounded-lg text-sm bg-white dark:bg-zinc-950 focus:border-[#073789] focus:outline-none"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5 text-left">
                      <label className="font-label text-xs sm:text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                        Jinsiga (Gender) *
                      </label>
                      <div className="flex gap-4 mt-2">
                        <label className="flex items-center gap-2 font-sans text-sm text-zinc-700 dark:text-zinc-300">
                          <input 
                            type="radio" 
                            name="gender" 
                            checked={studentGender === 'wiil'} 
                            onChange={() => setStudentGender('wiil')}
                            className="text-[#073789]"
                          />
                          Wiil (Boy)
                        </label>
                        <label className="flex items-center gap-2 font-sans text-sm text-zinc-700 dark:text-zinc-300">
                          <input 
                            type="radio" 
                            name="gender" 
                            checked={studentGender === 'gabar'} 
                            onChange={() => setStudentGender('gabar')}
                            className="text-[#073789]"
                          />
                          Gabar (Girl)
                        </label>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5 text-left">
                      <label className="font-label text-xs sm:text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                        Heerka Waxbarasho (Grade Applied) *
                      </label>
                      <select
                        value={gradeApplied}
                        onChange={(e) => setGradeApplied(e.target.value as EnrollmentApplication['gradeApplied'])}
                        className="p-3 border border-zinc-300 dark:border-zinc-700 rounded-lg text-sm bg-white dark:bg-zinc-950 focus:border-[#073789] focus:outline-none text-zinc-800 dark:text-zinc-100"
                        required
                      >
                        <option value="Primary - Grade 1">Grade 1 (Primary)</option>
                        <option value="Primary - Grade 2">Grade 2 (Primary)</option>
                        <option value="Primary - Grade 3">Grade 3 (Primary)</option>
                        <option value="Primary - Grade 4">Grade 4 (Primary)</option>
                        <option value="Primary - Grade 5">Grade 5 (Primary)</option>
                        <option value="Primary - Grade 6">Grade 6 (Primary)</option>
                        <option value="Intermediate - Grade 7">Grade 7 (Intermediate)</option>
                        <option value="Intermediate - Grade 8">Grade 8 (Intermediate)</option>
                        <option value="Intermediate - Grade 9">Grade 9 (Intermediate)</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5 text-left">
                    <label className="font-label text-xs sm:text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                      Iskuulki Hore (Previous School attended)
                    </label>
                    <input 
                      type="text"
                      value={previousSchool}
                      onChange={(e) => setPreviousSchool(e.target.value)}
                      placeholder="Magaca xaruntii hore (Tusaale: Al-Sabax Elementary)"
                      className="p-3 border border-zinc-300 dark:border-zinc-700 rounded-lg text-sm bg-white dark:bg-zinc-950 focus:border-[#073789] focus:outline-none"
                    />
                  </div>

                  <div className="pt-4 flex justify-end">
                    <button
                      type="button"
                      onClick={() => {
                        if (!studentName || !studentAge) {
                          alert('Fadlan buuxi magaca ardayga iyo da’diisa ka hor inta aadan u gudbin talaabada xigta.');
                          return;
                        }
                        setCurrentStep(2);
                      }}
                      className="bg-[#073789] hover:bg-blue-800 text-white font-bold text-xs sm:text-sm py-3 px-6 rounded-xl flex items-center gap-1 transition-all"
                    >
                      U Gudub Talaabada 2-aad <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="space-y-5 animate-fadeIn">
                  <div className="flex flex-col gap-1.5 text-left">
                    <label className="font-label text-xs sm:text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                      Magaca Waalidka / Mas'uulka (Guardian Full Name) *
                    </label>
                    <input 
                      type="text"
                      value={parentName}
                      onChange={(e) => setParentName(e.target.value)}
                      placeholder="Tusaale: Bashir Mohamed Ahmed"
                      className="p-3 border border-zinc-300 dark:border-zinc-700 rounded-lg text-sm bg-white dark:bg-zinc-950 focus:border-[#073789] focus:outline-none"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5 text-left">
                      <label className="font-label text-xs sm:text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                        Nambarka Taleefanka (Phone Number) *
                      </label>
                      <input 
                        type="tel"
                        value={parentPhone}
                        onChange={(e) => setParentPhone(e.target.value)}
                        placeholder="Tusaale: +252 61 556677"
                        className="p-3 border border-zinc-300 dark:border-zinc-700 rounded-lg text-sm bg-white dark:bg-zinc-950 focus:border-[#073789] focus:outline-none"
                        required
                      />
                    </div>

                    <div className="flex flex-col gap-1.5 text-left">
                      <label className="font-label text-xs sm:text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                        E-mail Address *
                      </label>
                      <input 
                        type="email"
                        value={parentEmail}
                        onChange={(e) => setParentEmail(e.target.value)}
                        placeholder="Tusaale: parent@gmail.com"
                        className="p-3 border border-zinc-300 dark:border-zinc-700 rounded-lg text-sm bg-white dark:bg-zinc-950 focus:border-[#073789] focus:outline-none"
                        required
                      />
                    </div>
                  </div>

                  <div className="pt-4 flex justify-between">
                    <button
                      type="button"
                      onClick={() => setCurrentStep(1)}
                      className="border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-bold text-xs sm:text-sm py-3 px-6 rounded-xl transition-all"
                    >
                      Ku Noqo Talaabada Hore
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (!parentName || !parentPhone || !parentEmail) {
                          alert('Fadlan buuxi macluumaadka xiriirka waalidka si aan u fureyno talaabada xigta.');
                          return;
                        }
                        setCurrentStep(3);
                      }}
                      className="bg-[#073789] hover:bg-blue-800 text-white font-bold text-xs sm:text-sm py-3 px-6 rounded-xl flex items-center gap-1 transition-all"
                    >
                      Dib-u-eegista Codsiga <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="space-y-5 animate-fadeIn">
                  <div className="bg-zinc-50 dark:bg-zinc-950 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-4 text-left">
                    <h4 className="font-display font-bold text-sm text-[#073789] dark:text-blue-300 uppercase tracking-widest border-b border-zinc-150 dark:border-zinc-800 pb-2">
                      Warbixinta Guud ee Codsiga
                    </h4>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-sans text-xs sm:text-sm">
                      <div>
                        <span className="text-zinc-400 block">Ardayga:</span>
                        <span className="font-bold text-zinc-800 dark:text-zinc-100">{studentName} ({studentGender === 'wiil' ? 'Wiil' : 'Gabar'})</span>
                      </div>
                      <div>
                        <span className="text-zinc-400 block">Da’da & Grade:</span>
                        <span className="font-bold text-zinc-800 dark:text-zinc-100">{studentAge} Jiro | {gradeApplied}</span>
                      </div>
                      <div>
                        <span className="text-zinc-400 block">Waalidka:</span>
                        <span className="font-bold text-zinc-800 dark:text-zinc-100">{parentName}</span>
                      </div>
                      <div>
                        <span className="text-zinc-400 block">Taleefanka:</span>
                        <span className="font-bold text-zinc-800 dark:text-zinc-100">{parentPhone}</span>
                      </div>
                      <div className="sm:col-span-2">
                        <span className="text-zinc-400 block">Previous School Address:</span>
                        <span className="font-medium text-zinc-800 dark:text-zinc-100">{previousSchool || 'None'}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-50 dark:bg-zinc-850 p-4 rounded-xl text-xs text-blue-900 dark:text-blue-350 leading-relaxed font-sans flex items-start gap-2.5 text-left">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <p>
                      Codsigiina waxaa si otomaatig ah loogu go'aamin doonaa warbixinta maamulka dugsiga, waxaanu idinla soo xiriiri doonaa 3 maalmood gudahood si aan u idin siino kulanka tijaabada iyo heshiiska.
                    </p>
                  </div>

                  <div className="pt-4 flex justify-between">
                    <button
                      type="button"
                      onClick={() => setCurrentStep(2)}
                      className="border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-bold text-xs sm:text-sm py-3 px-6 rounded-xl transition-all"
                    >
                      Gadaal u laabo
                    </button>
                    <button
                      type="submit"
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm py-3.5 px-8 rounded-xl shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      Soo Gudbi Codsiga <GraduationCap className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16 animate-fadeIn">
          {/* List of existing requests */}
          <div className="lg:col-span-7 bg-white dark:bg-zinc-900 p-6 md:p-8 rounded-3xl border border-zinc-200 dark:border-zinc-805 shadow-sm">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-6 border-b border-zinc-150 dark:border-zinc-800 pb-4">
              <h3 className="font-display font-bold text-lg text-zinc-900 dark:text-zinc-50 block">
                Codsiyadaada Diwaangashan
              </h3>
              
              {/* Filter statuses */}
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="p-1.5 border border-zinc-350 dark:border-zinc-750 bg-white dark:bg-zinc-950 rounded-lg text-xs font-semibold focus:outline-none"
              >
                <option value="All">All statuses</option>
                <option value="Approved">Approved</option>
                <option value="Pending Review">Pending Review</option>
              </select>
            </div>

            {/* Simple Search bar */}
            <div className="relative mb-6">
              <Search className="w-4 h-4 text-zinc-400 absolute top-3.5 left-4.5" />
              <input 
                type="text"
                placeholder="Ku raadi magac ama nambar codsi..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full p-2.5 pl-11 border border-zinc-250 dark:border-zinc-750 rounded-xl text-xs sm:text-sm bg-white dark:bg-zinc-950 focus:outline-[#073789]"
              />
            </div>

            {/* Render applications list */}
            {filteredApps.length === 0 ? (
              <div className="text-center py-12 p-8 bg-zinc-50 dark:bg-zinc-950 rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-850">
                <ShieldAlert className="w-10 h-10 text-zinc-300 mx-auto mb-3" />
                <p className="text-zinc-500 font-sans text-xs md:text-sm">
                  Calaamad nambar laysma heli karto ama ma jiro codsiyo la helay.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredApps.map((app) => (
                  <button
                    key={app.id}
                    onClick={() => setSelectedApplication(app)}
                    className={`w-full p-4 rounded-2xl border transition-all text-left flex justify-between items-center gap-3 ${
                      selectedApplication?.id === app.id
                        ? 'border-[#073789] bg-blue-50/40 dark:bg-zinc-850'
                        : 'border-zinc-200 hover:border-[#073789]/50 bg-white dark:bg-zinc-900'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-extrabold text-[#073789] dark:text-blue-400">
                          {app.id}
                        </span>
                        <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-md ${
                          app.status === 'Approved'
                            ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                            : 'bg-amber-50 text-amber-800 border border-amber-200'
                        }`}>
                          {app.status}
                        </span>
                      </div>
                      <h4 className="font-display font-extrabold text-sm text-zinc-900 dark:text-zinc-50 mt-1.5">
                        {app.studentName}
                      </h4>
                      <p className="text-xs text-zinc-500 font-sans">
                        Grade: {app.gradeApplied} | Applied by {app.parentName}
                      </p>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteApplication(app.id);
                        }}
                        className="p-2 text-rose-500 hover:text-rose-700 hover:bg-rose-50 dark:hover:bg-rose-950 rounded-lg transition-colors"
                        title="Cancel Application"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <ChevronRight className="w-5 h-5 text-zinc-400" />
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Detailed application review drawer side */}
          <div className="lg:col-span-5">
            {selectedApplication ? (
              <div className="bg-[#073789] text-white p-6 md:p-8 rounded-3xl shadow-xl space-y-6 text-left relative overflow-hidden animate-fadeIn">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl" />
                
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-xs bg-white/15 px-3 py-1 rounded-md mb-2 inline-block font-mono tracking-wider font-bold">
                      ID: {selectedApplication.id}
                    </span>
                    <h3 className="font-display font-black text-xl md:text-2xl leading-snug">
                      {selectedApplication.studentName}
                    </h3>
                  </div>
                  <span className={`text-xs font-black uppercase px-3 py-1 rounded-full ${
                    selectedApplication.status === 'Approved' ? 'bg-emerald-500 text-white' : 'bg-[#fdb242] text-zinc-950'
                  }`}>
                    {selectedApplication.status}
                  </span>
                </div>

                <div className="border-t border-white/10 pt-4 space-y-4 font-sans text-xs sm:text-sm">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <span className="text-blue-200 block text-xs">Da’da:</span>
                      <span className="font-semibold text-white">{selectedApplication.studentAge} Years old</span>
                    </div>
                    <div>
                      <span className="text-blue-200 block text-xs">Jinsiga:</span>
                      <span className="font-semibold text-white uppercase">{selectedApplication.studentGender}</span>
                    </div>
                  </div>

                  <div>
                    <span className="text-blue-200 block text-xs">Heerka Codsiga:</span>
                    <span className="font-semibold text-white inline-flex items-center gap-1">
                      <GraduationCap className="w-4 h-4" /> {selectedApplication.gradeApplied}
                    </span>
                  </div>

                  <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-white/10">
                    <span className="text-xs font-bold font-label text-amber-300 uppercase tracking-widest block">
                      Waalidka Info:
                    </span>
                    <p className="flex items-center gap-1.5 text-xs">
                      <User className="w-3.5 h-3.5 shrink-0 text-amber-200" /> {selectedApplication.parentName}
                    </p>
                    <p className="flex items-center gap-1.5 text-xs">
                      <Phone className="w-3.5 h-3.5 shrink-0 text-amber-200" /> {selectedApplication.parentPhone}
                    </p>
                    <p className="flex items-center gap-1.5 text-xs">
                      <Mail className="w-3.5 h-3.5 shrink-0 text-amber-200" /> {selectedApplication.parentEmail}
                    </p>
                  </div>

                  <div className="bg-black/20 p-4 rounded-xl text-xs space-y-1 text-zinc-200 border border-white/5">
                    <span className="font-bold text-amber-400 block font-label uppercase text-[10px]">Registry Logs:</span>
                    <p>{selectedApplication.applicationNotes || 'No notes currently archived.'}</p>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-4 flex gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      alert(`Codsigan cod-bixinta (${selectedApplication.id}) waxaa loo go’aamin doonaa mid toos ah. Print out processed!`);
                    }}
                    className="flex-1 bg-white/15 hover:bg-white/20 text-white text-xs font-bold py-2.5 rounded-lg flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Download className="w-4 h-4" /> Print Form
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedApplication(null)}
                    className="flex-1 bg-zinc-950/40 hover:bg-zinc-950/70 text-white text-xs font-bold py-2.5 rounded-lg transition-colors cursor-pointer"
                  >
                    Close Review
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-zinc-50 dark:bg-zinc-905 p-8 rounded-3xl border border-zinc-250 dark:border-zinc-800 text-center py-20">
                <FileBadge className="w-12 h-12 text-[#073789] dark:text-blue-400 mx-auto mb-4 animate-bounce" />
                <h4 className="font-display font-bold text-sm text-zinc-700 dark:text-zinc-300">
                  Select Application to Review
                </h4>
                <p className="text-zinc-400 text-xs mt-1.5 font-sans max-w-xs mx-auto">
                  Guji codsi kasta oo ku yaal liiska bidixda si aad u aragto warbixintooda rasmiga ah ama aad u daabacdo foomkooda.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
