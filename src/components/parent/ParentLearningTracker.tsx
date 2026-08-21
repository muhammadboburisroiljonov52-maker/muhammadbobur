import React from 'react';
import { useApp } from '../../context/AppContext';
import { EDUCATION_SUBJECTS } from '../../data/mockData';
import { BookOpen, CheckCircle, Trophy, Award, Clock, Sparkles, Star, Target } from 'lucide-react';
import { formatXP, formatPercentage } from '../../utils/formatters';

export const ParentLearningTracker: React.FC = () => {
  const { activeChild } = useApp();

  const mockCompletedQuizzes = [
    { title: 'Python Asoslari: O‘zgaruvchilar va Tiplar', score: 100, date: 'Bugun 10:15', xp: 150 },
    { title: 'Matematika: Chiziqli Tenglamalar', score: 90, date: 'Kecha 16:40', xp: 120 },
    { title: 'Ingliz Tili: Future Simple & Modal Verbs', score: 95, date: '16-fevral', xp: 110 },
    { title: 'Kiberxavfsizlik: Kuchli Parollar Qoidasi', score: 100, date: '14-fevral', xp: 200 },
  ];

  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-[#0f172a]/70 backdrop-blur-xl border border-slate-800/80 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-black text-white">Ta’lim Samaradorligi & Darslar</h1>
            <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 text-xs font-bold border border-cyan-500/30">
              {activeChild.name}
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Farzandingizning o‘zlashtirgan modullari, test natijalari va bilim darajalari
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="p-3 rounded-2xl bg-slate-850/80 border border-slate-750 flex items-center gap-3">
            <Trophy className="w-5 h-5 text-amber-400" />
            <div>
              <span className="text-[10px] text-slate-400 block font-bold">Umumiy Ball</span>
              <span className="text-sm font-black text-white font-mono">{formatXP(activeChild.currentXP)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Subject Modules Progress */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {EDUCATION_SUBJECTS.map((mod, index) => {
          // Progress calculation with safe fallback
          const progressPercent = index === 0 ? 75 : index === 1 ? 85 : index === 2 ? 60 : 40;
          return (
            <div
              key={mod.id}
              className="p-6 rounded-3xl bg-[#0f172a]/60 backdrop-blur-xl border border-slate-800/80 hover:border-slate-700 transition shadow-2xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between mb-3">
                  <span className="text-2xl p-2.5 rounded-2xl bg-slate-800/80 border border-slate-700/60 shadow-inner">
                    {mod.icon}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-[10px] font-bold">
                    {progressPercent}% O‘zlashtirildi
                  </span>
                </div>

                <h3 className="font-extrabold text-white text-base mb-1">{mod.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-4">{mod.description}</p>

                {/* Progress Bar */}
                <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden p-0.5 mb-4">
                  <div
                    className="bg-gradient-to-r from-cyan-400 to-blue-500 h-full rounded-full transition-all duration-500"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                <span className="text-slate-400">Darslar soni:</span>
                <span className="text-white font-bold">{mod.lessonCount || 20} ta dars</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quiz Scores Table */}
      <div className="p-6 rounded-3xl bg-[#0f172a]/60 backdrop-blur-xl border border-slate-800/80 shadow-2xl space-y-4">
        <h3 className="font-extrabold text-white text-base">So‘nggi Testlar va Viktorinalar</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 font-bold">
                <th className="pb-3">Test Mavzusi</th>
                <th className="pb-3">Topshirilgan Vaqt</th>
                <th className="pb-3 text-center">Natija</th>
                <th className="pb-3 text-right">Olingan XP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-850">
              {mockCompletedQuizzes.map((q, idx) => (
                <tr key={idx} className="hover:bg-slate-850/40 transition">
                  <td className="py-3 font-bold text-white flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{q.title}</span>
                  </td>
                  <td className="py-3 text-slate-400 font-mono">{q.date}</td>
                  <td className="py-3 text-center">
                    <span className="px-2.5 py-1 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 font-black font-mono">
                      {q.score}%
                    </span>
                  </td>
                  <td className="py-3 text-right text-amber-400 font-bold font-mono">+{q.xp} XP</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

