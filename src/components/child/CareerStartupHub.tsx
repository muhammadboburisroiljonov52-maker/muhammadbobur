import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { CAREER_ROADMAPS } from '../../data/mockData';
import { CareerItem, StartupIdea } from '../../types';
import { aiService, StartupIdeaResponse } from '../../services/geminiService';
import {
  Rocket,
  Compass,
  FileText,
  Sparkles,
  Lightbulb,
  Building2,
  DollarSign,
  TrendingUp,
  GraduationCap,
  Layers,
  ArrowRight,
  CheckCircle2,
  Plus,
} from 'lucide-react';

export const CareerStartupHub: React.FC = () => {
  const { activeChild, addXP } = useApp();

  const [activeTab, setActiveTab] = useState<'career' | 'startup' | 'cv'>('startup');
  const [selectedCareer, setSelectedCareer] = useState<CareerItem>(CAREER_ROADMAPS[0]);

  // Startup Lab AI Generator
  const [startupInterest, setStartupInterest] = useState('Ta’lim va Sun’iy Intellekt');
  const [problemArea, setProblemArea] = useState('O‘quvchilar o‘yin o‘rniga bilim olishini qiziqarli qilish');
  const [generating, setGenerating] = useState(false);
  const [generatedStartup, setGeneratedStartup] = useState<StartupIdeaResponse['startup'] | null>(null);

  // CV Builder state
  const [cvSkills, setCvSkills] = useState<string[]>(['Python (Boshlang‘ich)', 'HTML/CSS', 'Ingliz tili (B2)', 'Robototexnika']);
  const [newSkillInput, setNewSkillInput] = useState('');
  const [cvProjects, setCvProjects] = useState<string[]>([
    'Yosh Avlod AI Mentor suhbat boti prototipi',
    'Maktab kutubxonasi uchun kitob qidiruv veb-sahifasi',
  ]);
  const [newProjectInput, setNewProjectInput] = useState('');

  const handleGenerateStartup = async () => {
    setGenerating(true);
    try {
      const res = await aiService.generateStartupIdea(startupInterest, problemArea, activeChild.age);
      setGeneratedStartup(res.startup);
      addXP(100, 'Startup Labda yangi startap g‘oyasini shakllantirish');
    } catch (e) {
      console.error(e);
    } finally {
      setGenerating(false);
    }
  };

  const handleAddSkill = () => {
    if (!newSkillInput.trim()) return;
    setCvSkills([...cvSkills, newSkillInput.trim()]);
    setNewSkillInput('');
    addXP(15, 'CV ko‘nikmasini yangilash');
  };

  const handleAddProject = () => {
    if (!newProjectInput.trim()) return;
    setCvProjects([...cvProjects, newProjectInput.trim()]);
    setNewProjectInput('');
    addXP(25, 'Portfolio loyihasini qo‘shish');
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-purple-500 via-indigo-500 to-cyan-500 p-0.5 shadow-lg shadow-purple-500/20 flex items-center justify-center">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
              <Rocket className="w-7 h-7 text-purple-400" />
            </div>
          </div>
          <div>
            <h1 className="text-2xl font-black text-white">Startap Laboratoriyasi & Karyera</h1>
            <p className="text-xs text-slate-400 mt-1">
              O‘z biznesingizni quring, kelajak kasblarini kashf eting va kuchli portfolio yarating!
            </p>
          </div>
        </div>

        {/* Tab switch */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-800/80 rounded-2xl border border-slate-700/80 text-xs font-bold">
          <button
            onClick={() => setActiveTab('startup')}
            className={`px-4 py-2 rounded-xl transition ${
              activeTab === 'startup'
                ? 'bg-purple-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Startap Lab (AI Generator)
          </button>
          <button
            onClick={() => setActiveTab('career')}
            className={`px-4 py-2 rounded-xl transition ${
              activeTab === 'career'
                ? 'bg-purple-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Karyera Xaritasi
          </button>
          <button
            onClick={() => setActiveTab('cv')}
            className={`px-4 py-2 rounded-xl transition ${
              activeTab === 'cv'
                ? 'bg-purple-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Yoshlar CV & Portfolio
          </button>
        </div>
      </div>

      {/* 1. STARTUP LAB (AI GENERATOR & CANVAS) */}
      {activeTab === 'startup' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Generator Form */}
          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
              <Sparkles className="w-5 h-5 text-purple-400" />
              <h3 className="font-extrabold text-white text-base">AI Startap Generator</h3>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 font-semibold mb-1">
                  Qiziqishingiz / Yo‘nalishingiz:
                </label>
                <input
                  type="text"
                  value={startupInterest}
                  onChange={(e) => setStartupInterest(e.target.value)}
                  placeholder="Masalan: Ekologiya, AI, Maktab ta’limi, Sport"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-850 border border-slate-750 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1">
                  Qaysi muammoni hal qilmoqchisiz?
                </label>
                <textarea
                  rows={3}
                  value={problemArea}
                  onChange={(e) => setProblemArea(e.target.value)}
                  placeholder="O‘quvchilar vaqtini to‘g‘ri boshqarish..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-850 border border-slate-750 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 resize-none"
                />
              </div>

              <button
                disabled={generating}
                onClick={handleGenerateStartup}
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-400 hover:to-indigo-400 text-slate-950 font-black transition flex items-center justify-center gap-2 shadow-lg shadow-purple-500/20"
              >
                <Sparkles className="w-4 h-4" />
                <span>{generating ? 'AI Loyiha tuzmoqda...' : 'G‘oyani Yaratish (+100 XP)'}</span>
              </button>
            </div>

            {/* Youth Hackathon Announcement */}
            <div className="mt-4 p-4 rounded-2xl bg-gradient-to-br from-indigo-950/60 to-purple-950/60 border border-indigo-500/30 text-xs">
              <span className="font-extrabold text-indigo-300 flex items-center gap-1.5 mb-1">
                🏆 Yoshlar IT Hackathon 2026
              </span>
              <p className="text-slate-400 text-[11px] leading-relaxed">
                Startap g‘oyangiz bilan ishtirok eting va 50,000,000 UZS grant yutib oling!
              </p>
            </div>
          </div>

          {/* Generated Result & Pitch Canvas */}
          <div className="lg:col-span-2 p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-5">
            {generatedStartup ? (
              <div className="space-y-4 animate-fade-in">
                <div className="pb-3 border-b border-slate-800 flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
                      AI TAVSIYASI
                    </span>
                    <h2 className="text-xl font-black text-white mt-1">{generatedStartup.title}</h2>
                    <p className="text-xs text-purple-300 font-semibold">{generatedStartup.tagline}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="p-4 rounded-2xl bg-slate-850 border border-slate-800">
                    <span className="font-bold text-rose-400 block mb-1">Muammo:</span>
                    <p className="text-slate-300 leading-relaxed">{generatedStartup.problem}</p>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-850 border border-slate-800">
                    <span className="font-bold text-emerald-400 block mb-1">Bizning Yechim:</span>
                    <p className="text-slate-300 leading-relaxed">{generatedStartup.solution}</p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-850 border border-slate-800 text-xs space-y-2">
                  <span className="font-bold text-amber-400 block">MVP Bosqichlari (Birinchi qadamlar):</span>
                  <ul className="space-y-1.5">
                    {generatedStartup.mvpSteps?.map((step, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {generatedStartup.pitchDeckOutline && (
                  <div className="p-4 rounded-2xl bg-slate-850 border border-slate-800 text-xs space-y-2">
                    <span className="font-bold text-cyan-400 block">Taqdimot Strukturasi (Pitch Deck):</span>
                    <div className="flex flex-wrap gap-2">
                      {generatedStartup.pitchDeckOutline.map((slide, i) => (
                        <span key={i} className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-750 text-slate-300 text-[11px]">
                          {slide}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center py-12 text-slate-500">
                <Lightbulb className="w-12 h-12 text-purple-400/50 mb-3 animate-pulse" />
                <h3 className="font-bold text-white text-sm">Hozircha g‘oya yaratilmadi</h3>
                <p className="text-xs max-w-sm mt-1">
                  Chap paneldagi formani to‘ldiring va "G‘oyani Yaratish" tugmasini bosing!
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 2. CAREER EXPLORER */}
      {activeTab === 'career' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Career List */}
          <div className="space-y-3">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Kelajak Kasblari
            </span>
            {CAREER_ROADMAPS.map((car) => (
              <div
                key={car.id}
                onClick={() => setSelectedCareer(car)}
                className={`p-4 rounded-2xl border cursor-pointer transition ${
                  selectedCareer.id === car.id
                    ? 'bg-purple-500/10 border-purple-500/50 text-purple-200'
                    : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-850'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black">{car.title}</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-800 text-emerald-400">
                    {car.demandLevel}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 mt-1">{car.industry}</p>
                <div className="mt-2 text-[11px] font-semibold text-emerald-400">
                  {car.averageSalaryUzs}
                </div>
              </div>
            ))}
          </div>

          {/* Career Roadmap Viewer */}
          <div className="lg:col-span-2 p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-5">
            <div className="flex items-start justify-between pb-4 border-b border-slate-800">
              <div>
                <h2 className="text-xl font-black text-white">{selectedCareer.title}</h2>
                <p className="text-xs text-slate-400 mt-1">{selectedCareer.description}</p>
              </div>
              <div className="px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold">
                {selectedCareer.averageSalaryUzs}
              </div>
            </div>

            {/* Key skills pills */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-300">Kerakli Asosiy Ko‘nikmalar:</span>
              <div className="flex flex-wrap gap-1.5">
                {selectedCareer.keySkills.map((sk, i) => (
                  <span key={i} className="px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-xs text-slate-200 font-medium">
                    {sk}
                  </span>
                ))}
              </div>
            </div>

            {/* Step Roadmap */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-300">Rivojlanish Yo‘l Xaritasi:</span>
              <div className="space-y-2">
                {selectedCareer.roadmapSteps.map((step, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-slate-850 border border-slate-800 text-xs text-slate-300 flex items-center gap-3">
                    <span className="w-5 h-5 rounded-full bg-purple-500/20 text-purple-300 text-[10px] font-bold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended Universities */}
            <div className="p-4 rounded-2xl bg-slate-850 border border-slate-800 text-xs">
              <span className="font-bold text-purple-300 block mb-2">Tavsiya Etiladigan Universitetlar:</span>
              <div className="flex flex-wrap gap-2">
                {selectedCareer.topUniversities.map((uni, i) => (
                  <span key={i} className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-750 text-slate-200">
                    <GraduationCap className="w-3.5 h-3.5 text-purple-400" />
                    <span>{uni}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. YOUTHS CV / PORTFOLIO BUILDER */}
      {activeTab === 'cv' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* CV Editor */}
          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
            <h3 className="font-extrabold text-white text-base">Rezyume & Portfolio Ma’lumotlari</h3>

            <div className="space-y-3 text-xs">
              {/* Add Skill */}
              <div>
                <label className="block text-slate-400 font-semibold mb-1">Ko‘nikmalar (Skills):</label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={newSkillInput}
                    onChange={(e) => setNewSkillInput(e.target.value)}
                    placeholder="Masalan: JavaScript, Robototexnika"
                    className="flex-1 px-3 py-2 rounded-xl bg-slate-850 border border-slate-750 text-white"
                  />
                  <button
                    onClick={handleAddSkill}
                    className="px-3 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {cvSkills.map((s, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 text-xs">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Add Project */}
              <div className="pt-3 border-t border-slate-800">
                <label className="block text-slate-400 font-semibold mb-1">Amaliy Loyihalar (Projects):</label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={newProjectInput}
                    onChange={(e) => setNewProjectInput(e.target.value)}
                    placeholder="Loyiha nomi va nima qilganingiz..."
                    className="flex-1 px-3 py-2 rounded-xl bg-slate-850 border border-slate-750 text-white"
                  />
                  <button
                    onClick={handleAddProject}
                    className="px-3 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <ul className="space-y-1.5">
                  {cvProjects.map((p, i) => (
                    <li key={i} className="p-2.5 rounded-xl bg-slate-850 border border-slate-800 text-slate-300 text-[11px] flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Live CV Preview Card */}
          <div className="p-6 rounded-3xl bg-slate-950 border-2 border-purple-500/40 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest">
                YOSH AVLOD PORTFOLIO SERTIFIKATI
              </span>
              <span className="text-xs font-bold text-emerald-400">Daraja: {activeChild.currentLevel}</span>
            </div>

            <div>
              <h2 className="text-xl font-black text-white">{activeChild.name}</h2>
              <p className="text-xs text-purple-300 font-semibold">{activeChild.levelTitle}</p>
            </div>

            <div className="text-xs text-slate-300 space-y-3">
              <div>
                <span className="font-bold text-slate-400 block text-[11px]">BILIM VA KO‘NIKMALAR:</span>
                <p className="mt-1">{cvSkills.join(', ')}</p>
              </div>

              <div>
                <span className="font-bold text-slate-400 block text-[11px]">AMALGA OSHIRILGAN LOYIHALAR:</span>
                <ul className="list-disc pl-4 mt-1 space-y-1 text-slate-300">
                  {cvProjects.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              </div>

              <div>
                <span className="font-bold text-slate-400 block text-[11px]">PLATFORMA REYTINQI:</span>
                <p className="mt-1 text-emerald-400 font-bold">
                  {activeChild.currentXP} XP • {activeChild.streakDays} kunlik streak • 100% O‘yin Nazorati
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
