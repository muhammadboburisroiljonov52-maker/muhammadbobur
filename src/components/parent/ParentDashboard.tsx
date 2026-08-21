import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Zap,
  Shield,
  Clock,
  Smartphone,
  Sparkles,
  Gamepad2,
  BookOpen,
  Lock,
  Unlock,
  AlertTriangle,
  ChevronRight,
  TrendingUp,
  BrainCircuit,
  ShieldCheck,
  Plus,
} from 'lucide-react';

export const ParentDashboard: React.FC<{ onNavigate: (tab: string) => void }> = ({ onNavigate }) => {
  const {
    parentProfile,
    openUpgradeModal,
    childrenList,
    activeChild,
    setActiveChild,
    gamingRules,
    currentRuleEvaluation,
    setChildMode,
    simulateStudyTimeAdd,
  } = useApp();

  const appUsage = [
    { name: 'PUBG Mobile', category: 'O‘yin', minutes: 28, isGaming: true, icon: '🎮' },
    { name: 'Brawl Stars', category: 'O‘yin', minutes: 20, isGaming: true, icon: '👾' },
    { name: 'Yosh Avlod (Ta’lim)', category: 'Ta’lim & AI', minutes: 55, isGaming: false, icon: '🚀' },
    { name: 'Duolingo English', category: 'Til o‘rganish', minutes: 30, isGaming: false, icon: '🦉' },
    { name: 'YouTube (Foydali)', category: 'Media', minutes: 25, isGaming: false, icon: '📺' },
  ];

  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto">
      {/* Header & Multi-Child Switcher with Frosted Glass */}
      <div className="p-6 rounded-3xl bg-[#0f172a]/70 backdrop-blur-xl border border-slate-800/80 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-black text-white">Ota-Ona Nazorat Markazi</h1>
            <span className="px-3 py-0.5 rounded-full bg-blue-500/15 text-blue-300 text-xs font-bold border border-blue-500/30">
              Xavfsiz Oila
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Farzandlaringizning raqamli salomatligi, o‘yin chegaralari va ta’lim natijalarini boshqaring
          </p>
        </div>

        {/* Child Selector Pills */}
        <div className="flex items-center gap-2 bg-slate-800/60 p-1.5 rounded-2xl border border-slate-700/60 backdrop-blur-md">
          {childrenList.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveChild(c)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                activeChild.id === c.id
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/25 border border-blue-400/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <span>{c.avatar}</span>
              <span>{c.name}</span>
              <span className="text-[10px] opacity-80">({c.age} yosh)</span>
            </button>
          ))}
        </div>
      </div>

      {/* Child Live Status Bar */}
      <div className="p-6 rounded-3xl bg-[#0f172a]/60 backdrop-blur-xl border border-slate-800/80 shadow-2xl grid grid-cols-1 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-slate-800/50 backdrop-blur-md border border-slate-700/60 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center border border-amber-500/20">
            <Gamepad2 className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs text-slate-400 block font-medium">Bugungi O‘yin Vaqti</span>
            <span className="text-xl font-black text-white">
              {activeChild.todayStats.gamingMinutes}m / {gamingRules.dailyGamingLimitMinutes}m
            </span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-800/50 backdrop-blur-md border border-slate-700/60 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center border border-cyan-500/20">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs text-slate-400 block font-medium">Ta’lim va Foydali Dars</span>
            <span className="text-xl font-black text-cyan-400">
              {activeChild.todayStats.learningMinutes} daqiqa
            </span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-800/50 backdrop-blur-md border border-slate-700/60 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center border border-blue-500/20">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs text-slate-400 block font-medium">Umumiy Ekran Vaqti</span>
            <span className="text-xl font-black text-white">
              {(activeChild.todayStats.screenTimeMinutes / 60).toFixed(1)} soat
            </span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-800/50 backdrop-blur-md border border-slate-700/60 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center border border-purple-500/20">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs text-slate-400 block font-medium">Holat & Rejim</span>
            <span className="text-xs font-black text-cyan-400 block mt-0.5">
              {activeChild.activeMode === 'STUDY_MODE'
                ? 'Dars Rejimi Faol 📚'
                : activeChild.activeMode === 'SLEEP_MODE'
                ? 'Uyqu Rejimi 🌙'
                : 'Oddiy Xavfsiz Rejim'}
            </span>
          </div>
        </div>
      </div>

      
      {/* -------------------- */}
      {/* MY SUBSCRIPTION MINI-DASHBOARD */}
      {/* -------------------- */}
      <div className="p-6 rounded-3xl bg-slate-900/60 backdrop-blur-xl border border-slate-800 shadow-2xl flex flex-col md:flex-row items-stretch gap-6">
        <div className="flex-1 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-white text-lg flex items-center gap-2">
              <Zap className="w-5 h-5 text-cyan-400" /> 
              My Subscription
            </h3>
            <span className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 font-black text-xs rounded-full tracking-widest uppercase">
              {parentProfile?.subscription?.plan?.replace('_', ' ') || 'FREE'}
            </span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-slate-950/50 p-3 rounded-2xl border border-slate-800/80">
               <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mb-1">Children</div>
               <div className="text-lg text-white font-black">{parentProfile?.subscription?.usage?.children || 0} <span className="text-slate-600 text-sm">/ {parentProfile?.subscription?.limits?.children || 0}</span></div>
            </div>
            <div className="bg-slate-950/50 p-3 rounded-2xl border border-slate-800/80">
               <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mb-1">Devices</div>
               <div className="text-lg text-white font-black">{parentProfile?.subscription?.usage?.devices || 0} <span className="text-slate-600 text-sm">/ {parentProfile?.subscription?.limits?.devices || 0}</span></div>
            </div>
            <div className="bg-slate-950/50 p-3 rounded-2xl border border-slate-800/80">
               <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mb-1">AI Insights</div>
               <div className="text-lg text-white font-black">{parentProfile?.subscription?.usage?.aiInsights || 0} <span className="text-slate-600 text-sm">/ {parentProfile?.subscription?.limits?.aiInsights || 0}</span></div>
            </div>
            <div className="bg-slate-950/50 p-3 rounded-2xl border border-slate-800/80">
               <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mb-1">Reports</div>
               <div className="text-lg text-white font-black">{parentProfile?.subscription?.usage?.familyReports || 0} <span className="text-slate-600 text-sm">/ {parentProfile?.subscription?.limits?.familyReports === 'UNLIMITED' ? '∞' : parentProfile?.subscription?.limits?.familyReports || 0}</span></div>
            </div>
          </div>
        </div>
        <div className="w-full md:w-64 bg-gradient-to-br from-blue-900/30 to-purple-900/30 rounded-2xl border border-blue-500/20 p-5 flex flex-col justify-center">
          <div className="text-sm text-slate-300 font-medium mb-3">
            Tarifingizni yangilang va ko'proq imkoniyatlarga ega bo'ling.
          </div>
          <button 
            onClick={() => onNavigate('subscription')}
            className="w-full py-2.5 rounded-xl bg-white text-slate-900 font-bold text-sm hover:bg-slate-200 transition"
          >
            Upgrade Plan
          </button>
        </div>
      </div>

      {/* Quick Action Commands for Parents */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-blue-950/40 via-[#0f172a]/70 to-[#0f172a]/70 backdrop-blur-xl border border-blue-500/30 flex flex-col md:flex-row items-center justify-between gap-4 shadow-2xl">
        <div className="flex items-center gap-3">
          <Shield className="w-8 h-8 text-blue-400 shrink-0" />
          <div>
            <h3 className="font-extrabold text-white text-sm">Tezkor Ota-Ona Buyruqlari</h3>
            <p className="text-xs text-slate-400">Farzand qurilmasiga bir tegishda qoida yoki rejim yuboring</p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {activeChild.activeMode !== 'STUDY_MODE' ? (
            <button
              onClick={() => setChildMode('STUDY_MODE')}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs transition flex items-center gap-1.5 shadow-md shadow-blue-500/20"
            >
              <BookOpen className="w-4 h-4" />
              <span>Dars Rejimini Yoqish</span>
            </button>
          ) : (
            <button
              onClick={() => setChildMode('NORMAL')}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs border border-slate-700 transition"
            >
              Dars Rejimidan Chiqish
            </button>
          )}

          {activeChild.activeMode !== 'SLEEP_MODE' ? (
            <button
              onClick={() => setChildMode('SLEEP_MODE')}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-xs transition shadow-md shadow-indigo-500/20"
            >
              Uyqu Rejimi (Tungi blok)
            </button>
          ) : (
            <button
              onClick={() => setChildMode('NORMAL')}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs border border-slate-700 transition"
            >
              Uyqu Rejimidan Chiqish
            </button>
          )}

          <button
            onClick={() => simulateStudyTimeAdd(15)}
            className="px-3.5 py-2 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border border-cyan-500/30 font-bold text-xs transition flex items-center gap-1 backdrop-blur-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>+15m Rag‘bat Bonus</span>
          </button>
        </div>
      </div>

      {/* Grid: App Usage Breakdown & Navigation Shortcuts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* App Usage List */}
        <div className="lg:col-span-2 p-6 rounded-3xl bg-[#0f172a]/60 backdrop-blur-xl border border-slate-800/80 space-y-4 shadow-2xl">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
            <h3 className="font-extrabold text-white text-base">Ilovalar bo‘yicha vaqt taqsimoti</h3>
            <span className="text-xs text-slate-400">Bugungi hisobot</span>
          </div>

          <div className="space-y-3">
            {appUsage.map((app, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-2xl bg-slate-800/40 backdrop-blur-md border border-slate-700/60 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl p-1.5 rounded-xl bg-slate-900/80">{app.icon}</span>
                  <div>
                    <h4 className="text-xs font-bold text-white">{app.name}</h4>
                    <span className="text-[11px] text-slate-400">{app.category}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span
                    className={`text-xs font-bold ${
                      app.isGaming ? 'text-amber-400' : 'text-cyan-400'
                    }`}
                  >
                    {app.minutes} daqiqa
                  </span>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                      app.isGaming
                        ? 'bg-amber-500/10 text-amber-300 border border-amber-500/20'
                        : 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/20'
                    }`}
                  >
                    {app.isGaming ? 'Chegaralangan' : 'Foydali'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Feature Navigation Cards */}
        <div className="space-y-4">
          {/* Rules Engine */}
          <div
            onClick={() => onNavigate('rules')}
            className="p-5 rounded-2xl bg-[#0f172a]/60 hover:bg-[#1e293b]/60 backdrop-blur-md border border-slate-800/80 hover:border-blue-500/50 cursor-pointer transition shadow-xl group"
          >
            <div className="flex items-center justify-between">
              <span className="font-extrabold text-white text-sm group-hover:text-blue-400 transition">
                O‘yin Qoidalari & Limitlar (45m/55m/60m)
              </span>
              <ChevronRight className="w-4 h-4 text-slate-500 group-hover:translate-x-1 transition" />
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Ogohlantirish daqiqalari, kunlik chegaralar va ilovalarni sozlash.
            </p>
          </div>

          {/* AI Insights */}
          <div
            
            onClick={() => {
              if (parentProfile?.subscription?.plan !== 'PRO_MAX') {
                openUpgradeModal('AI Ota-Ona Tahlili (Insights)');
              } else {
                onNavigate('insights');
              }
            }}

            className="p-5 rounded-2xl bg-[#0f172a]/60 hover:bg-[#1e293b]/60 backdrop-blur-md border border-slate-800/80 hover:border-cyan-500/50 cursor-pointer transition shadow-xl group"
          >
            <div className="flex items-center justify-between">
              <span className="font-extrabold text-white text-sm group-hover:text-cyan-400 transition">
                AI Ota-Ona Tahlili (Insights)
              </span>
              
              {parentProfile?.subscription?.plan !== 'PRO_MAX' ? (
                <Lock className="w-4 h-4 text-slate-500" />
              ) : (
                <ChevronRight className="w-4 h-4 text-slate-500 group-hover:translate-x-1 transition" />
              )}

            </div>
            <p className="text-xs text-slate-400 mt-1">
              Gemini AI tomonidan tayyorlangan haftalik rivojlanish va psixologik tavsiyalar.
            </p>
          </div>

          {/* Device Pairing */}
          <div
            onClick={() => onNavigate('devices')}
            className="p-5 rounded-2xl bg-[#0f172a]/60 hover:bg-[#1e293b]/60 backdrop-blur-md border border-slate-800/80 hover:border-cyan-500/50 cursor-pointer transition shadow-xl group"
          >
            <div className="flex items-center justify-between">
              <span className="font-extrabold text-white text-sm group-hover:text-cyan-400 transition">
                Qurilmalarni Ulash (QR & PIN)
              </span>
              <ChevronRight className="w-4 h-4 text-slate-500 group-hover:translate-x-1 transition" />
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Android va iOS ilovalari orqali xavfsiz bog‘lanish mexanizmi.
            </p>
          </div>

          {/* Safety Center */}
          <div
            onClick={() => onNavigate('safety')}
            className="p-5 rounded-2xl bg-[#0f172a]/60 hover:bg-[#1e293b]/60 backdrop-blur-md border border-slate-800/80 hover:border-rose-500/50 cursor-pointer transition shadow-xl group"
          >
            <div className="flex items-center justify-between">
              <span className="font-extrabold text-white text-sm group-hover:text-rose-400 transition">
                Xavfsizlik & SOS Markazi
              </span>
              <ChevronRight className="w-4 h-4 text-slate-500 group-hover:translate-x-1 transition" />
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Kiberbullingdan himoya, favqulodda xabar va kontent filtrlari.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
