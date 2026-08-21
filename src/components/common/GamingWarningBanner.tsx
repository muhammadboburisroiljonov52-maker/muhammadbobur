import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  AlertTriangle,
  Clock,
  ShieldAlert,
  Play,
  RotateCcw,
  Zap,
  BookOpen,
  Eye,
} from 'lucide-react';

export const GamingWarningBanner: React.FC = () => {
  const {
    activeChild,
    gamingRules,
    currentRuleEvaluation,
    simulateGamingTimeAdd,
    simulateStudyTimeAdd,
    resetTodayStats,
    setChildMode,
  } = useApp();

  const isRestricted = currentRuleEvaluation.status === 'RESTRICTED';
  const isFinalWarning = currentRuleEvaluation.status === 'FINAL_WARNING';
  const isWarning = currentRuleEvaluation.status === 'WARNING';

  return (
    <div
      id="gaming-warning-banner"
      className={`w-full py-2.5 px-4 transition-all duration-300 border-b ${
        isRestricted
          ? 'bg-rose-950/80 border-rose-600/50 text-rose-100'
          : isFinalWarning
          ? 'bg-amber-950/80 border-amber-500/50 text-amber-100 animate-pulse'
          : isWarning
          ? 'bg-yellow-950/70 border-yellow-500/40 text-yellow-100'
          : 'bg-slate-900/60 border-slate-800 text-slate-300'
      }`}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-xs">
        {/* Left: Current Evaluation Notice */}
        <div className="flex items-center gap-2.5">
          {isRestricted ? (
            <ShieldAlert className="w-5 h-5 text-rose-400 shrink-0" />
          ) : isFinalWarning || isWarning ? (
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />
          ) : (
            <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
          )}

          <div>
            <span className="font-bold">
              {activeChild.name}: Bugungi o‘yin vaqti: {activeChild.todayStats.gamingMinutes}m / {gamingRules.dailyGamingLimitMinutes}m limit.
            </span>{' '}
            <span className="opacity-90">{currentRuleEvaluation.message}</span>
          </div>
        </div>

        {/* Right: Quick Simulation / Testing Buttons */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-[10px] text-slate-400 uppercase font-bold hidden sm:inline mr-1">
            Qoidalarni sinash:
          </span>

          <button
            onClick={() => simulateGamingTimeAdd(10)}
            className="px-2.5 py-1 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40 font-medium transition flex items-center gap-1"
            title="O‘yin vaqtiga 10 daqiqa qo‘shish (45m/55m/60m chegaralarni tekshirish)"
          >
            <Play className="w-3 h-3 fill-rose-400" />
            +10m O‘yin
          </button>

          <button
            onClick={() => simulateStudyTimeAdd(20)}
            className="px-2.5 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 font-medium transition flex items-center gap-1"
            title="Ta’lim vaqtiga 20 daqiqa qo‘shish (+50 XP)"
          >
            <BookOpen className="w-3 h-3" />
            +20m Ta’lim
          </button>

          {activeChild.activeMode !== 'STUDY_MODE' ? (
            <button
              onClick={() => setChildMode('STUDY_MODE')}
              className="px-2 py-1 rounded-lg bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 border border-blue-500/40 font-medium transition"
            >
              Dars Rejimi
            </button>
          ) : (
            <button
              onClick={() => setChildMode('NORMAL')}
              className="px-2 py-1 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-200 font-medium transition"
            >
              Oddiy Rejim
            </button>
          )}

          <button
            onClick={resetTodayStats}
            className="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 transition"
            title="Statistikani 0 ga tushirish"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
