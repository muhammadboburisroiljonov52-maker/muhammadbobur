import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Code,
  Mic,
  Swords,
  Gamepad2,
  BookOpen,
  Monitor,
  Activity,
  Sparkles,
  Flame,
  BrainCircuit,
  Rocket,
  Eye,
  CheckCircle2,
  ChevronRight,
  TrendingUp,
  Award,
  Zap,
} from 'lucide-react';

export const ChildDashboard: React.FC<{ onNavigate: (tab: string) => void }> = ({ onNavigate }) => {
  const { activeChild, gamingRules, dailyMissions, completeMission, currentRuleEvaluation } = useApp();

  const xpPercent = Math.min(100, Math.round((activeChild.currentXP / activeChild.nextLevelXP) * 100));
  const gamingPercent = Math.min(100, Math.round((activeChild.todayStats.gamingMinutes / gamingRules.dailyGamingLimitMinutes) * 100));

  return (
    <div className="space-y-6 animate-fade-in">
      {/* 1. Welcome & Level Bar Hero Card with Frosted Glass */}
      <div className="relative overflow-hidden rounded-3xl bg-[#0f172a]/70 backdrop-blur-xl border border-slate-800/80 p-6 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-cyan-400 to-blue-600 p-0.5 shadow-lg shadow-cyan-500/20 flex items-center justify-center shrink-0 text-3xl">
              <div className="w-full h-full bg-slate-950/80 backdrop-blur-sm rounded-[14px] flex items-center justify-center">
                {activeChild.avatar}
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-black text-white">Salom, {activeChild.name}! 👋</h1>
                <span className="px-3 py-0.5 rounded-full bg-blue-500/15 text-cyan-300 text-xs font-bold border border-blue-500/30">
                  {activeChild.currentLevel}-Daraja: {activeChild.levelTitle}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                “O‘yinga ketadigan vaqtni — kelajakka investitsiyaga aylantir” 🚀
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-slate-800/60 backdrop-blur-md border border-slate-700/60 text-amber-300 text-xs font-black shadow-inner">
              <Flame className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span>{activeChild.streakDays} KUNLIK STREAK 🔥</span>
            </div>

            <button
              onClick={() => onNavigate('mentor')}
              className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs font-black shadow-lg shadow-cyan-500/25 transition transform active:scale-95 border border-cyan-400/30"
            >
              <BrainCircuit className="w-4 h-4" />
              <span>AI Mentor</span>
            </button>
          </div>
        </div>

        {/* XP Progress Bar */}
        <div className="mt-6 pt-5 border-t border-slate-800/80">
          <div className="flex items-center justify-between text-xs font-semibold mb-2">
            <span className="text-slate-300 flex items-center gap-1.5 font-bold">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              Tajriba ochkosi (XP): {activeChild.currentXP} / {activeChild.nextLevelXP} XP
            </span>
            <span className="text-cyan-400 font-black">{xpPercent}% ({activeChild.nextLevelXP - activeChild.currentXP} XP qoldi)</span>
          </div>
          <div className="w-full h-3 rounded-full bg-slate-900/80 overflow-hidden p-0.5 border border-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 transition-all duration-500 shadow-sm"
              style={{ width: `${xpPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* 2. Today's 4 Metric Dials */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Gaming Time Card */}
        <div className={`p-5 rounded-2xl border backdrop-blur-md transition-all ${
          currentRuleEvaluation.status === 'RESTRICTED'
            ? 'bg-rose-950/30 border-rose-500/40 text-rose-200 shadow-lg shadow-rose-950/20'
            : currentRuleEvaluation.status === 'FINAL_WARNING'
            ? 'bg-amber-950/30 border-amber-500/40 text-amber-200 shadow-lg shadow-amber-950/20'
            : 'bg-[#1e293b]/40 border-slate-800/80 text-slate-200'
        }`}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-slate-400 uppercase tracking-tight">O‘YIN VAQTI (BUGUN)</span>
            <Gamepad2 className={`w-5 h-5 ${
              currentRuleEvaluation.status === 'RESTRICTED' ? 'text-rose-400' : 'text-amber-400'
            }`} />
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-black text-white">{activeChild.todayStats.gamingMinutes}</span>
            <span className="text-xs text-slate-400">/ {gamingRules.dailyGamingLimitMinutes} daq</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-slate-900 overflow-hidden mt-3">
            <div
              className={`h-full rounded-full transition-all ${
                gamingPercent > 90 ? 'bg-rose-500' : gamingPercent > 70 ? 'bg-amber-400' : 'bg-cyan-400'
              }`}
              style={{ width: `${gamingPercent}%` }}
            />
          </div>
        </div>

        {/* Learning Time Card */}
        <div className="p-5 rounded-2xl bg-gradient-to-br from-indigo-600/15 to-purple-600/15 backdrop-blur-md border border-indigo-500/30 text-slate-200 shadow-lg shadow-indigo-950/20">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-indigo-200 uppercase tracking-tight">O‘QISH & RIVOJLANISH</span>
            <BookOpen className="w-5 h-5 text-indigo-400" />
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-black text-white">{activeChild.todayStats.learningMinutes}</span>
            <span className="text-xs text-indigo-300">daqiqa</span>
          </div>
          <p className="text-[11px] text-indigo-300 mt-3 font-bold flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" /> +{Math.round(activeChild.todayStats.learningMinutes * 2.5)} XP olindi
          </p>
        </div>

        {/* Total Screen Time */}
        <div className="p-5 rounded-2xl bg-[#1e293b]/40 backdrop-blur-md border border-slate-800/80 text-slate-200">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-slate-400 uppercase tracking-tight">UMUMIY EKRAN</span>
            <Monitor className="w-5 h-5 text-blue-400" />
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-black text-white">{activeChild.todayStats.screenTimeMinutes}</span>
            <span className="text-xs text-slate-400">daqiqa ({(activeChild.todayStats.screenTimeMinutes / 60).toFixed(1)} soat)</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-3 font-medium">2 ta ulangan qurilma</p>
        </div>

        {/* Physical Activity */}
        <div className="p-5 rounded-2xl bg-[#1e293b]/40 backdrop-blur-md border border-slate-800/80 text-slate-200">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-slate-400 uppercase tracking-tight">JISMONIY FAOLIK</span>
            <Activity className="w-5 h-5 text-rose-400" />
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-black text-rose-400">{activeChild.todayStats.activityMinutes}</span>
            <span className="text-xs text-slate-400">daqiqa</span>
          </div>
          <p className="text-[11px] text-emerald-400 mt-3 font-bold">Norma: 30 daqiqa (Bajarildi ✅)</p>
        </div>
      </div>

      {/* 3. Core Feature Shortcuts Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* AI Face & Eye Wellness */}
        <div
          onClick={() => onNavigate('face_eye_wellness')}
          className="group p-5 rounded-2xl bg-[#0f172a]/60 hover:bg-[#1e293b]/60 backdrop-blur-md border border-cyan-500/30 hover:border-cyan-400 cursor-pointer transition shadow-xl relative overflow-hidden"
        >
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-3 group-hover:scale-110 transition">
            <Eye className="w-5 h-5" />
          </div>
          <h3 className="font-extrabold text-white text-base group-hover:text-cyan-400 transition">
            Face & Eye AI 👁️
          </h3>
          <p className="text-xs text-slate-400 mt-1 leading-relaxed">
            Ko‘z salomatligi, masofa va 20-20-20 qoidasi tahlili.
          </p>
          <div className="mt-4 flex items-center text-xs font-bold text-cyan-400 gap-1">
            <span>Tahlilni ochish</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition" />
          </div>
        </div>

        {/* Python Playground */}
        <div
          onClick={() => onNavigate('python_ide')}
          className="group p-5 rounded-2xl bg-[#0f172a]/60 hover:bg-[#1e293b]/60 backdrop-blur-md border border-slate-800/80 hover:border-emerald-500/50 cursor-pointer transition shadow-xl relative overflow-hidden"
        >
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-3 group-hover:scale-110 transition">
            <Code className="w-5 h-5" />
          </div>
          <h3 className="font-extrabold text-white text-base group-hover:text-emerald-400 transition">
            Python Playground 🐍
          </h3>
          <p className="text-xs text-slate-400 mt-1 leading-relaxed">
            Brauzerda Python kod yozish, live runner va AI Code Reviewer.
          </p>
          <div className="mt-4 flex items-center text-xs font-bold text-emerald-400 gap-1">
            <span>Kodni boshlash</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition" />
          </div>
        </div>

        {/* AI Voice Tutor */}
        <div
          onClick={() => onNavigate('voice_tutor')}
          className="group p-5 rounded-2xl bg-[#0f172a]/60 hover:bg-[#1e293b]/60 backdrop-blur-md border border-slate-800/80 hover:border-purple-500/50 cursor-pointer transition shadow-xl relative overflow-hidden"
        >
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 mb-3 group-hover:scale-110 transition">
            <Mic className="w-5 h-5" />
          </div>
          <h3 className="font-extrabold text-white text-base group-hover:text-purple-400 transition">
            AI Voice Tutor 🎙
          </h3>
          <p className="text-xs text-slate-400 mt-1 leading-relaxed">
            Ovozli muloqot va tillar bo‘yicha jonli ovozli savol-javoblar.
          </p>
          <div className="mt-4 flex items-center text-xs font-bold text-purple-400 gap-1">
            <span>Gapirish</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition" />
          </div>
        </div>

        {/* Family Battles */}
        <div
          onClick={() => onNavigate('family_battles')}
          className="group p-5 rounded-2xl bg-[#0f172a]/60 hover:bg-[#1e293b]/60 backdrop-blur-md border border-slate-800/80 hover:border-rose-500/50 cursor-pointer transition shadow-xl relative overflow-hidden"
        >
          <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400 mb-3 group-hover:scale-110 transition">
            <Swords className="w-5 h-5" />
          </div>
          <h3 className="font-extrabold text-white text-base group-hover:text-rose-400 transition">
            Family Battles ⚔️
          </h3>
          <p className="text-xs text-slate-400 mt-1 leading-relaxed">
            Ota-ona va farzand o‘rtasida bilim bellashuvi va quiz arena.
          </p>
          <div className="mt-4 flex items-center text-xs font-bold text-rose-400 gap-1">
            <span>Duelni boshlash</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition" />
          </div>
        </div>

        {/* Certificates */}
        <div
          onClick={() => onNavigate('certificates')}
          className="group p-5 rounded-2xl bg-[#0f172a]/60 hover:bg-[#1e293b]/60 backdrop-blur-md border border-slate-800/80 hover:border-amber-500/50 cursor-pointer transition shadow-xl relative overflow-hidden"
        >
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-3 group-hover:scale-110 transition">
            <Award className="w-5 h-5" />
          </div>
          <h3 className="font-extrabold text-white text-base group-hover:text-amber-400 transition">
            Rasmiy Sertifikatlar 🏆
          </h3>
          <p className="text-xs text-slate-400 mt-1 leading-relaxed">
            Tamomlangan kurslar uchun QR-kodli rasmiy sertifikatlarni yuklab oling.
          </p>
          <div className="mt-4 flex items-center text-xs font-bold text-amber-400 gap-1">
            <span>Sertifikatlarni ko‘rish</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition" />
          </div>
        </div>
      </div>

      {/* 4. Daily Missions Section */}
      <div className="p-6 rounded-3xl bg-[#0f172a]/60 backdrop-blur-xl border border-slate-800/80 shadow-2xl">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-black text-white">Bugungi Vazifalar (Daily Missions)</h2>
            <p className="text-xs text-slate-400">Har bir vazifani bajarib XP va darajalarni oshiring</p>
          </div>
          <button
            onClick={() => onNavigate('gamification')}
            className="text-xs text-cyan-400 font-bold hover:underline flex items-center gap-1"
          >
            Barcha missiyalar va Yutuqlar <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="space-y-3">
          {dailyMissions.slice(0, 3).map((m) => (
            <div
              key={m.id}
              className={`p-3.5 rounded-2xl border backdrop-blur-md transition flex items-center justify-between gap-3 ${
                m.completed
                  ? 'bg-emerald-950/20 border-emerald-500/30 text-slate-300'
                  : 'bg-slate-850/50 border-slate-800 text-slate-200'
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                    m.completed ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {m.completed ? <CheckCircle2 className="w-5 h-5" /> : <Zap className="w-5 h-5 text-cyan-400" />}
                </div>
                <div>
                  <h4 className={`text-xs font-bold ${m.completed ? 'line-through text-slate-400' : 'text-white'}`}>
                    {m.title}
                  </h4>
                  <p className="text-[11px] text-slate-400">{m.description}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <span className="text-xs font-extrabold text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-lg border border-cyan-500/20">
                  +{m.xpReward} XP
                </span>
                {!m.completed ? (
                  <button
                    onClick={() => completeMission(m.id)}
                    className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-extrabold text-xs transition shadow-md shadow-cyan-500/20"
                  >
                    Bajarildi ✅
                  </button>
                ) : (
                  <span className="text-[11px] font-bold text-emerald-400">Qabul qilindi</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
