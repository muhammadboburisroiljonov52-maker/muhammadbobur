import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  FileText,
  Sparkles,
  TrendingUp,
  CheckCircle2,
  AlertCircle,
  Lightbulb,
  Award,
  Calendar,
  Gamepad2,
  BookOpen,
} from 'lucide-react';

export const WeeklyFamilyReportView: React.FC = () => {
  const { activeChild } = useApp();

  const wins = [
    `Ta’lim darslari o‘tgan haftaga nisbatan +22% ga oshdi (${activeChild.name} 6.5 soat Python o‘rgandi).`,
    'Tungi uyqu rejimiga 100% rioya qilindi (Soat 22:00 dan keyin ekran ishlatilmadi).',
    '3 ta haftalik mas’uliyatli chellenj bajarildi va +250 XP jamg‘arildi.',
  ];

  const improvements = [
    'Payshanba kuni ketma-ket ekran vaqti 45 daqiqadan oshdi (3 daqiqalik tanaffus o‘tkazib yuborildi).',
    'O‘yin vaqtining 15% qismi kechki 20:00 dan so‘ng o‘ynaldi.',
    'Badiiy kitob mutolaasi rejasi 80% bajarildi (Yana 20 sahifa yetmay qoldi).',
  ];

  const recommendations = [
    'Keyingi hafta uchun Study Mode soatlarini 16:00 – 17:30 oralig‘ida rejalashtirish.',
    'O‘yin vaqtini 10 daqiqa oldin xushmuomala tanaffus eslatmasi bilan cheklash.',
    'Yakshanba kuni oilaviy chellenjda qatnashib +100 XP bonus qo‘lga kiritish.',
  ];

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl mx-auto">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 flex items-center justify-center shrink-0 shadow-xl shadow-cyan-500/10">
            <FileText className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-xl font-black text-white">YOSH AVLOD — Haftalik Hisobot & AI Sharh</h2>
            <p className="text-xs text-slate-300 mt-1">
              {activeChild.name} ning oxirgi 7 kunlik raqamli balans, ta’lim va intizom ko‘rsatkichlari.
            </p>
          </div>
        </div>

        <div className="px-3.5 py-2 rounded-2xl bg-slate-950 border border-slate-800 text-xs font-mono font-bold text-cyan-400">
          Hafta #33 (12-18 Avgust)
        </div>
      </div>

      {/* AI Executive Summary */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950/60 to-slate-900 border border-indigo-500/30 space-y-3 shadow-xl">
        <div className="flex items-center gap-2 text-indigo-400">
          <Sparkles className="w-5 h-5" />
          <h3 className="text-sm font-black text-white uppercase tracking-wider">AI Tahlilchi Sharhi</h3>
        </div>
        <p className="text-xs text-slate-200 leading-relaxed font-medium">
          "Bu hafta {activeChild.name} ning ta’lim va o‘yin balansi sezilarli darajada yaxshilandi. Python darslariga ko‘proq vaqt ajratildi, o‘yin vaqti esa ota-ona belgilagan 45 minutlik limit doirasida saqlandi. Uyqu tartibiga to‘liq rioya qilindi."
        </p>
      </div>

      {/* 3 Wins, 3 Improvements, 3 Recommendations */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* 3 WINS */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-emerald-500/30 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-800 text-emerald-400">
            <CheckCircle2 className="w-5 h-5" />
            <h3 className="text-xs font-black text-white uppercase tracking-wider">3 Ta Yaxshi Natija</h3>
          </div>
          <div className="space-y-3">
            {wins.map((w, idx) => (
              <div key={idx} className="p-3 rounded-2xl bg-slate-950 border border-slate-800 text-xs text-slate-200 font-medium leading-relaxed">
                • {w}
              </div>
            ))}
          </div>
        </div>

        {/* 3 IMPROVEMENTS */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-amber-500/30 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-800 text-amber-400">
            <AlertCircle className="w-5 h-5" />
            <h3 className="text-xs font-black text-white uppercase tracking-wider">3 Ta Rivojlanish Maydoni</h3>
          </div>
          <div className="space-y-3">
            {improvements.map((imp, idx) => (
              <div key={idx} className="p-3 rounded-2xl bg-slate-950 border border-slate-800 text-xs text-slate-200 font-medium leading-relaxed">
                • {imp}
              </div>
            ))}
          </div>
        </div>

        {/* 3 RECOMMENDATIONS */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-cyan-500/30 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-800 text-cyan-400">
            <Lightbulb className="w-5 h-5" />
            <h3 className="text-xs font-black text-white uppercase tracking-wider">3 Ta AI Maslahat</h3>
          </div>
          <div className="space-y-3">
            {recommendations.map((rec, idx) => (
              <div key={idx} className="p-3 rounded-2xl bg-slate-950 border border-slate-800 text-xs text-slate-200 font-medium leading-relaxed">
                • {rec}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
