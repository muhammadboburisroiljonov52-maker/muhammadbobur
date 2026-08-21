import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';
import { useLanguage } from '../../contexts/LanguageContext';
import {
  Gamepad2,
  Shield,
  BrainCircuit,
  Sparkles,
  BookOpen,
  Rocket,
  Eye,
  CheckCircle2,
  TrendingUp,
  ArrowRight,
  Smartphone,
  Flame,
  Award,
  Zap,
  Clock,
  Play,
} from 'lucide-react';

export const LandingPage: React.FC<{ onSelectRole: (role: UserRole) => void }> = ({ onSelectRole }) => {
  const { t } = useLanguage();
  const [gamingHoursPerDay, setGamingHoursPerDay] = useState(3);

  // Investment calculation
  const yearlyHours = gamingHoursPerDay * 365;
  const pythonSkills = Math.min(100, Math.round((yearlyHours / 300) * 100));
  const englishWords = Math.round(yearlyHours * 6);
  const potentialEarningsUzs = (yearlyHours * 45000).toLocaleString('uz-UZ');

  return (
    <div className="space-y-16 animate-fade-in pb-12">
      {/* 1. HERO SECTION */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border border-slate-800 p-8 sm:p-12 text-center shadow-2xl">
        {/* Background glow elements */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 right-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/15 text-emerald-300 text-xs font-black border border-emerald-500/30">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span>YOSH AVLOD v15.0 • MILLIY RAQAMLI TA’LIM EKOTIZIMI</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight">
            {t('landing.title.main')}{' '}
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
              {t('landing.title.highlight')}
            </span>{' '}
            {t('landing.title.end')}
          </h1>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl mx-auto">
            {t('landing.subtitle')}
          </p>

          {/* Quick Experience Launcher CTA */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-3 text-xs font-extrabold">
            <button
              onClick={() => onSelectRole('CHILD')}
              className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 shadow-xl shadow-emerald-500/25 transition transform active:scale-95 flex items-center gap-2"
            >
              <Gamepad2 className="w-4 h-4" />
              <span>{t('landing.btn.child')}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => onSelectRole('PARENT')}
              className="px-6 py-3.5 rounded-2xl bg-slate-800 hover:bg-slate-750 text-white border border-slate-700 transition flex items-center gap-2"
            >
              <Shield className="w-4 h-4 text-blue-400" />
              <span>{t('landing.btn.parent')}</span>
            </button>

            <button
              onClick={() => onSelectRole('ADMIN')}
              className="px-6 py-3.5 rounded-2xl bg-slate-850 hover:bg-slate-800 text-slate-300 border border-slate-750 transition flex items-center gap-2"
            >
              <BrainCircuit className="w-4 h-4 text-purple-400" />
              <span>{t('landing.btn.admin')}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. INTERACTIVE TIME INVESTMENT CALCULATOR */}
      <div className="p-8 sm:p-10 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl space-y-6 max-w-4xl mx-auto">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
            📊 INTERAKTIV KALKULYATOR
          </span>
          <h2 className="text-2xl font-black text-white">
            Kuniga {gamingHoursPerDay} soat o‘yin o‘rniga nimalarga erishish mumkin?
          </h2>
          <p className="text-xs text-slate-400">
            Slayderni suring va 1 yillik vaqt investitsiyasi natijasini ko‘ring
          </p>
        </div>

        <div className="max-w-md mx-auto space-y-2">
          <div className="flex justify-between text-xs font-bold text-slate-300">
            <span>Kunlik o‘yin vaqti:</span>
            <span className="text-emerald-400 text-sm font-black">{gamingHoursPerDay} soat / kuniga</span>
          </div>
          <input
            type="range"
            min={1}
            max={8}
            step={0.5}
            value={gamingHoursPerDay}
            onChange={(e) => setGamingHoursPerDay(Number(e.target.value))}
            className="w-full accent-emerald-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
          />
          <div className="flex justify-between text-[10px] text-slate-500 font-bold">
            <span>1 soat</span>
            <span>4 soat</span>
            <span>8 soat</span>
          </div>
        </div>

        {/* Results Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 text-center text-xs">
          <div className="p-5 rounded-2xl bg-slate-850 border border-slate-800 space-y-1">
            <span className="text-slate-400 block">1 YILDA TEJALADIGAN VAQT:</span>
            <span className="text-2xl font-black text-emerald-400">{yearlyHours} soat</span>
            <span className="text-[11px] text-slate-500 block">(= {Math.round(yearlyHours / 24)} to‘liq kun)</span>
          </div>

          <div className="p-5 rounded-2xl bg-slate-850 border border-slate-800 space-y-1">
            <span className="text-slate-400 block">O‘ZLASHTIRILADIGAN KO‘NIKMALAR:</span>
            <span className="text-2xl font-black text-cyan-400">Python + {englishWords} so‘z</span>
            <span className="text-[11px] text-slate-500 block">Ingliz tili B2 darajasi</span>
          </div>

          <div className="p-5 rounded-2xl bg-slate-850 border border-slate-800 space-y-1">
            <span className="text-slate-400 block">KELAJAK INVESTITSIYA QIYMATI:</span>
            <span className="text-xl font-black text-amber-400">~{potentialEarningsUzs} UZS</span>
            <span className="text-[11px] text-slate-500 block">Frilans va IT bozorida</span>
          </div>
        </div>
      </div>

      {/* 3. THREE MAIN EXPERIENCES SHOWCASE */}
      <div className="space-y-6 max-w-6xl mx-auto">
        <div className="text-center space-y-1">
          <h2 className="text-3xl font-black text-white">Uchta Asosiy Tajriba (3 Experiences)</h2>
          <p className="text-xs text-slate-400">Har bir foydalanuvchi toifasi uchun maxsus optimallashgan interfeys</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Experience 1: Child App */}
          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 transition space-y-5 shadow-xl flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                <Gamepad2 className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-black uppercase text-emerald-400 tracking-wider">1-TAJRIBA</span>
                <h3 className="text-xl font-black text-white">BOLA ILOVASI (Child)</h3>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  Gamifikatsiya, darajalar, streaklar, 12 ta fan dasturi, Bilimdon AI Mentor, Startap Lab va 20-20-20 ko‘z taymeri.
                </p>
              </div>

              <ul className="space-y-2 text-xs text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>45m / 55m / 60m o‘yin nazorati</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>AI Mentor (Gemini 3.7 Flash)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Ko‘nikmalar daraxti (Skill Tree)</span>
                </li>
              </ul>
            </div>

            <button
              onClick={() => onSelectRole('CHILD')}
              className="w-full py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs transition shadow-lg shadow-emerald-500/20"
            >
              Bola Ilovasini Ishga Tushirish 🚀
            </button>
          </div>

          {/* Experience 2: Parent Dashboard */}
          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-blue-500/50 transition space-y-5 shadow-xl flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-black uppercase text-blue-400 tracking-wider">2-TAJRIBA</span>
                <h3 className="text-xl font-black text-white">OTA-ONA KABINETI</h3>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  Farzandlar nazorati, o‘yin limitlari dvigateli, haftalik AI psixologik tahlili, QR/PIN orqali qurilmalarni ulash.
                </p>
              </div>

              <ul className="space-y-2 text-xs text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>Multi-farzand tanlovi & Dars rejimi</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>AI Ota-Ona Tahliliy Insights</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>Kiberbulling va SOS xavfsizlik markazi</span>
                </li>
              </ul>
            </div>

            <button
              onClick={() => onSelectRole('PARENT')}
              className="w-full py-3 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-black text-xs transition shadow-lg shadow-blue-600/20"
            >
              Ota-Ona Kabinetini Ishga Tushirish 🛡️
            </button>
          </div>

          {/* Experience 3: Admin Panel */}
          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-purple-500/50 transition space-y-5 shadow-xl flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
                <BrainCircuit className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-black uppercase text-purple-400 tracking-wider">3-TAJRIBA</span>
                <h3 className="text-xl font-black text-white">ADMIN PANEL</h3>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  Milliy platforma monitoringi, respublika hududlari statistikasi, foydalanuvchilar moderatsiyasi va o‘quv dasturi.
                </p>
              </div>

              <ul className="space-y-2 text-xs text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
                  <span>Tejalgan soatlar telemetriyasi</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
                  <span>Darslar va fanlar boshqaruvi</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
                  <span>Tizim xavfsizlik audit jurnali</span>
                </li>
              </ul>
            </div>

            <button
              onClick={() => onSelectRole('ADMIN')}
              className="w-full py-3 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white font-black text-xs transition shadow-lg shadow-purple-600/20"
            >
              Admin Panelni Ishga Tushirish ⚙️
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
