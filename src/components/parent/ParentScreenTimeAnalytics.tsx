import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { screenTimeApi } from '../../services/api/screenTimeApi';
import { wellbeingApi, WellbeingAnalysis } from '../../services/api/wellbeingApi';
import {
  Clock,
  Gamepad2,
  BookOpen,
  Activity,
  TrendingUp,
  Sparkles,
  Calendar,
  ShieldCheck,
  Award,
  Zap,
  Share2,
  Tv,
  Globe,
  MessageCircle,
  Moon,
  ChevronRight,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle2,
  Info,
} from 'lucide-react';
import { formatMinutes } from '../../utils/formatters';

export const ParentScreenTimeAnalytics: React.FC = () => {
  const { activeChild } = useApp();
  const [timeRange, setTimeRange] = useState<'today' | 'yesterday' | 'week' | 'month'>('week');
  const [wellbeingData, setWellbeingData] = useState<WellbeingAnalysis | null>(null);

  useEffect(() => {
    loadWellbeing();
  }, [activeChild.id]);

  const loadWellbeing = async () => {
    const res = await wellbeingApi.getWellbeingAnalysis(activeChild.id);
    if (res.success && res.data) {
      setWellbeingData(res.data);
    }
  };

  // Mock data tailored to selected time range
  const currentStats = {
    today: {
      screenTotal: 135,
      gaming: 48,
      education: 85,
      social: 15,
      video: 32,
      browser: 18,
      productivePct: 63,
      topApp: 'Yosh Avlod (Ta’lim & AI)',
      peakGamingHour: '17:30 - 18:18',
      peakProductiveHour: '10:00 - 11:30',
      bedtimeScreenMinutes: 12,
      gamingDiffVsPrev: -15,
      eduDiffVsPrev: +22,
    },
    yesterday: {
      screenTotal: 140,
      gaming: 55,
      education: 75,
      social: 20,
      video: 35,
      browser: 15,
      productivePct: 58,
      topApp: 'Duolingo English',
      peakGamingHour: '18:00 - 18:55',
      peakProductiveHour: '15:00 - 16:30',
      bedtimeScreenMinutes: 18,
      gamingDiffVsPrev: -5,
      eduDiffVsPrev: +10,
    },
    week: {
      screenTotal: 960,
      gaming: 330,
      education: 580,
      social: 95,
      video: 180,
      browser: 110,
      productivePct: 65,
      topApp: 'Yosh Avlod (Ta’lim & AI)',
      peakGamingHour: '17:00 - 18:00',
      peakProductiveHour: '10:00 - 12:00',
      bedtimeScreenMinutes: 14,
      gamingDiffVsPrev: -18,
      eduDiffVsPrev: +28,
    },
    month: {
      screenTotal: 4120,
      gaming: 1420,
      education: 2480,
      social: 390,
      video: 750,
      browser: 460,
      productivePct: 64,
      topApp: 'Yosh Avlod (Ta’lim & AI)',
      peakGamingHour: '17:00 - 18:00',
      peakProductiveHour: '10:30 - 12:30',
      bedtimeScreenMinutes: 15,
      gamingDiffVsPrev: -12,
      eduDiffVsPrev: +35,
    },
  }[timeRange];

  const categories = [
    { name: 'Ta’lim & AI Darslar', minutes: currentStats.education, color: 'bg-cyan-500', text: 'text-cyan-400', icon: BookOpen },
    { name: 'O‘yinlar (Games)', minutes: currentStats.gaming, color: 'bg-amber-500', text: 'text-amber-400', icon: Gamepad2 },
    { name: 'Video & Media', minutes: currentStats.video, color: 'bg-rose-500', text: 'text-rose-400', icon: Tv },
    { name: 'Ijtimoiy Tarmoq', minutes: currentStats.social, color: 'bg-purple-500', text: 'text-purple-400', icon: Share2 },
    { name: 'Brauzer & Qidiruv', minutes: currentStats.browser, color: 'bg-blue-500', text: 'text-blue-400', icon: Globe },
  ];

  const totalMins = Math.max(1, categories.reduce((a, b) => a + b.minutes, 0));

  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto">
      {/* Header & Range Selector */}
      <div className="p-6 rounded-3xl bg-[#0f172a]/70 backdrop-blur-xl border border-slate-800/80 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-black text-white">Ekran Vaqti & Raqamli Salomatlik Tahlillari</h1>
            <span className="px-2.5 py-0.5 rounded-full bg-blue-500/15 text-blue-300 text-xs font-bold border border-blue-500/30">
              {activeChild.name}
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Haqiqiy vaqt taqsimoti, ta’lim samaradorligi va 0–100 Digital Wellbeing Score hisoboti
          </p>
        </div>

        {/* Range Buttons */}
        <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-slate-800/60 border border-slate-700/60 backdrop-blur-md">
          <button
            onClick={() => setTimeRange('today')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              timeRange === 'today'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Bugun
          </button>
          <button
            onClick={() => setTimeRange('yesterday')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              timeRange === 'yesterday'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Kecha
          </button>
          <button
            onClick={() => setTimeRange('week')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              timeRange === 'week'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Shu Hafta
          </button>
          <button
            onClick={() => setTimeRange('month')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              timeRange === 'month'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Shu Oy
          </button>
        </div>
      </div>

      {/* Top 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Wellbeing Score Card */}
        <div className="p-5 rounded-3xl bg-[#0f172a]/60 backdrop-blur-xl border border-slate-800/80 shadow-2xl flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-medium block">Digital Wellbeing</span>
            <div className="flex items-baseline gap-1.5 mt-1">
              <span className="text-2xl font-black text-emerald-400">
                {wellbeingData?.overallScore || 92}
              </span>
              <span className="text-xs text-slate-500 font-bold">/ 100 A+</span>
            </div>
            <span className="text-[10px] text-emerald-400/80 font-bold block mt-1">
              {wellbeingData?.verdict || 'A’lo darajadagi muvozanat'}
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
            <Award className="w-6 h-6" />
          </div>
        </div>

        {/* Total Screen Time */}
        <div className="p-5 rounded-3xl bg-[#0f172a]/60 backdrop-blur-xl border border-slate-800/80 shadow-2xl flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-medium block">Umumiy Ekran Vaqti</span>
            <div className="flex items-baseline gap-1.5 mt-1">
              <span className="text-2xl font-black text-white">
                {formatMinutes(currentStats.screenTotal)}
              </span>
            </div>
            <span className="text-[10px] text-slate-400 font-bold block mt-1">
              Samarali vaqt ulushi: {currentStats.productivePct}%
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center">
            <Clock className="w-6 h-6" />
          </div>
        </div>

        {/* Gaming Time */}
        <div className="p-5 rounded-3xl bg-[#0f172a]/60 backdrop-blur-xl border border-slate-800/80 shadow-2xl flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-medium block">O‘yinlarga Ketgan Vaqt</span>
            <div className="flex items-baseline gap-1.5 mt-1">
              <span className="text-2xl font-black text-amber-400">
                {formatMinutes(currentStats.gaming)}
              </span>
            </div>
            <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1 mt-1">
              <ArrowDownRight className="w-3 h-3" />
              <span>{Math.abs(currentStats.gamingDiffVsPrev)}% o‘yin kamaydi</span>
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center">
            <Gamepad2 className="w-6 h-6" />
          </div>
        </div>

        {/* Learning Time */}
        <div className="p-5 rounded-3xl bg-[#0f172a]/60 backdrop-blur-xl border border-slate-800/80 shadow-2xl flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-medium block">Foydali Ta’lim & IT</span>
            <div className="flex items-baseline gap-1.5 mt-1">
              <span className="text-2xl font-black text-cyan-400">
                {formatMinutes(currentStats.education)}
              </span>
            </div>
            <span className="text-[10px] text-cyan-400 font-bold flex items-center gap-1 mt-1">
              <ArrowUpRight className="w-3 h-3" />
              <span>+{currentStats.eduDiffVsPrev}% ta’lim oshdi</span>
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center">
            <BookOpen className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Category Breakdown Progress Bar */}
      <div className="p-6 rounded-3xl bg-[#0f172a]/70 backdrop-blur-xl border border-slate-800/80 shadow-2xl space-y-4">
        <h3 className="text-base font-black text-white">Kategoriyalar Bo‘yicha Vaqt Taqsimoti</h3>

        {/* Multi-segment progress bar */}
        <div className="h-4 w-full bg-slate-900 rounded-full overflow-hidden flex">
          {categories.map((c) => {
            const pct = (c.minutes / totalMins) * 100;
            if (pct <= 0) return null;
            return (
              <div
                key={c.name}
                style={{ width: `${pct}%` }}
                className={`${c.color} h-full transition-all duration-500`}
                title={`${c.name}: ${formatMinutes(c.minutes)} (${Math.round(pct)}%)`}
              />
            );
          })}
        </div>

        {/* Category Legend */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 pt-2">
          {categories.map((c) => {
            const Icon = c.icon;
            const pct = Math.round((c.minutes / totalMins) * 100);
            return (
              <div key={c.name} className="p-3 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-1">
                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                  <div className={`w-2.5 h-2.5 rounded-full ${c.color}`} />
                  <span className="truncate">{c.name}</span>
                </div>
                <div className="flex items-baseline justify-between">
                  <span className={`font-mono font-bold text-xs ${c.text}`}>{formatMinutes(c.minutes)}</span>
                  <span className="text-[10px] text-slate-500 font-bold">{pct}%</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Deep Insights & Digital Wellbeing Factors Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Behavioral Insights */}
        <div className="p-6 rounded-3xl bg-[#0f172a]/70 backdrop-blur-xl border border-slate-800/80 shadow-2xl space-y-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <h3 className="text-base font-black text-white">Xulq-atvor & Faollik Tahlili</h3>
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
              <span className="text-slate-400">Eng ko‘p foydalanilgan ilova:</span>
              <span className="font-extrabold text-white">{currentStats.topApp}</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
              <span className="text-slate-400">Eng samarali ta’lim vaqti:</span>
              <span className="font-extrabold text-cyan-400">{currentStats.peakProductiveHour}</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
              <span className="text-slate-400">O‘yin o‘ynashning eng yuqori cho‘qqisi:</span>
              <span className="font-extrabold text-amber-400">{currentStats.peakGamingHour}</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
              <span className="text-slate-400">Uyqudan oldingi ekran vaqti (21:00 dan so‘ng):</span>
              <span className="font-extrabold text-slate-300">{currentStats.bedtimeScreenMinutes} daqiqa (Me’yorda)</span>
            </div>
          </div>
        </div>

        {/* Transparent Score Breakdown */}
        <div className="p-6 rounded-3xl bg-[#0f172a]/70 backdrop-blur-xl border border-slate-800/80 shadow-2xl space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <h3 className="text-base font-black text-white">Wellbeing Score Tarkibi (0–100)</h3>
            </div>
            <span className="text-xs font-mono font-bold text-emerald-400">
              {wellbeingData?.overallScore || 92} / 100
            </span>
          </div>

          <div className="space-y-2.5 text-xs">
            {(wellbeingData?.factors || []).map((f) => (
              <div key={f.name} className="p-3 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-1">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-slate-200">{f.name}</span>
                  <span className="text-emerald-400 font-mono font-bold">{f.score} ball</span>
                </div>
                <p className="text-[11px] text-slate-400">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
