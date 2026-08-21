import React from 'react';
import { useApp } from '../../context/AppContext';
import { Trophy, Sparkles, X, Award, Flame } from 'lucide-react';

export const XPLevelUpModal: React.FC = () => {
  const { levelUpModal, closeLevelUpModal, activeChild } = useApp();

  if (!levelUpModal || !levelUpModal.show) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-md bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border-2 border-emerald-500/50 rounded-3xl p-6 text-center shadow-2xl shadow-emerald-500/20 overflow-hidden">
        {/* Glowing background effects */}
        <div className="absolute -top-20 -left-20 w-40 h-40 bg-emerald-500/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-teal-500/20 rounded-full blur-3xl" />

        <button
          onClick={closeLevelUpModal}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-800/80 text-slate-400 hover:text-white transition"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Icon */}
        <div className="mx-auto w-20 h-20 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-300 p-0.5 shadow-xl shadow-emerald-500/30 flex items-center justify-center mb-4 animate-bounce">
          <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
            <Trophy className="w-10 h-10 text-emerald-400" />
          </div>
        </div>

        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30 mb-2">
          <Sparkles className="w-3.5 h-3.5" /> YANGI DARAJA OCHILDI!
        </span>

        <h2 className="text-2xl font-black text-white mt-1">
          {levelUpModal.newLevel}-DARAJA!
        </h2>
        <p className="text-emerald-400 font-extrabold text-lg mt-0.5">
          « {levelUpModal.title} »
        </p>

        <p className="text-xs text-slate-300 mt-3 leading-relaxed">
          Ajoyib natija, {activeChild.name}! O‘yin vaqtini tejamkorlik bilan boshqarib, ta’lim va foydali amaliyotga sarflaganingiz uchun yangi imkoniyatlar ochildi!
        </p>

        <div className="my-5 p-3 rounded-2xl bg-slate-800/60 border border-slate-700/80 flex items-center justify-around text-xs">
          <div className="flex flex-col items-center">
            <span className="text-slate-400">Joriy XP</span>
            <span className="font-extrabold text-emerald-400 text-sm mt-0.5">{activeChild.currentXP} XP</span>
          </div>
          <div className="w-px h-8 bg-slate-700" />
          <div className="flex flex-col items-center">
            <span className="text-slate-400">Streak</span>
            <span className="font-extrabold text-amber-400 text-sm mt-0.5 flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 fill-amber-400" />
              {activeChild.streakDays} kun
            </span>
          </div>
          <div className="w-px h-8 bg-slate-700" />
          <div className="flex flex-col items-center">
            <span className="text-slate-400">Bonus</span>
            <span className="font-extrabold text-cyan-400 text-sm mt-0.5">+1.5x Ko‘paytirgich</span>
          </div>
        </div>

        <button
          onClick={closeLevelUpModal}
          className="w-full py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-sm shadow-lg shadow-emerald-500/25 transition transform active:scale-98"
        >
          O‘rganishni Davom Ettirish 🚀
        </button>
      </div>
    </div>
  );
};
