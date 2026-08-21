import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { aiService, ParentInsightsResponse } from '../../services/geminiService';
import {
  BrainCircuit,
  Sparkles,
  TrendingUp,
  Heart,
  ShieldCheck,
  RefreshCw,
  Lightbulb,
  CheckCircle2,
} from 'lucide-react';

interface InsightsData {
  summary: string;
  highlights: string[];
  concerns: string[];
  parentingTips: string[];
  recommendedAction: string;
}

export const ParentAIInsights: React.FC = () => {
  const { activeChild } = useApp();

  const [loading, setLoading] = useState(false);
  const [insights, setInsights] = useState<InsightsData>({
    summary: `${activeChild.name} o‘tgan haftada umumiy 5 soat 40 daqiqa ta’lim bilan shug‘ullandi. O‘yin vaqti belgilangan 60 daqiqalik me’yordan oshmadi. Python dasturlash va Ingliz tili fanlariga katta qiziqish bildirmoqda.`,
    highlights: [
      'Kunlik streak 7 kunga yetdi — intizom juda yaxshi!',
      'O‘yin vaqtini 55-daqiqada o‘z xohishi bilan to‘xtatdi (Yuqori o‘z-o‘zini nazorat qilish).',
      'AI Mentordan 12 marta algoritm va kodlash bo‘yicha savol so‘radi.',
    ],
    concerns: [
      'Kechki soat 21:30 dan keyin ekran qarshisida qolish holati 1 marta kuzatildi.',
    ],
    parentingTips: [
      'Farzandingiz erishgan 7 kunlik streak natijasini oila davrasida maqtang — bu uning motivatsiyasini 2 barobarga oshiradi.',
      'O‘yin o‘rniga real hayotda robototexnika to‘garagiga yoki birgalikda sport bilan shug‘ullanishga taklif qiling.',
      'Kechki uyqu rejimini 22:00 da qat’iy ushlab turishni muloyimlik bilan eslating.',
    ],
    recommendedAction: 'Jasurga yangi dasturlash kitobini yoki robototexnika konstruktorini sovg‘a qilish tavsiya etiladi.',
  });

  const handleRefresh = async () => {
    setLoading(true);
    try {
      const stats = {
        totalScreenHours: 2.5,
        gamingMinutesPerDay: activeChild.todayStats.gamingMinutes,
        learningMinutesPerDay: activeChild.todayStats.learningMinutes,
        streakDays: activeChild.streakDays,
        favoriteSubjects: ['Python', 'Matematika', 'Ingliz tili'],
      };
      const res = await aiService.getParentInsights(activeChild, stats);
      if (res.insights) {
        setInsights({
          summary: res.insights.summary || 'Haftalik hisobot tayyorlandi.',
          highlights: res.insights.positiveProgress || [
            'Faol dars o‘rganish',
            'O‘yin chegaralariga rioya qilindi',
          ],
          concerns: res.insights.areasOfAttention || [
            'Kechki vaqtlarda ko‘z mashqini eslatish',
          ],
          parentingTips: res.insights.recommendations || [
            'Yutuqlarni rag‘batlantirish',
            'Sog‘lom uyqu tartibini saqlash',
          ],
          recommendedAction: 'Dasturlash va robototexnika bo‘yicha amaliy loyiha taklif qilish',
        });
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl mx-auto">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-500 p-0.5 shadow-lg shadow-cyan-500/20 flex items-center justify-center">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
              <BrainCircuit className="w-6 h-6 text-cyan-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-black text-white">AI Ota-Ona Tahliliy Markazi</h1>
              <span className="px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 text-[10px] font-extrabold border border-cyan-500/30">
                Gemini 3.7 Flash
              </span>
            </div>
            <p className="text-xs text-slate-400">
              {activeChild.name} uchun sun’iy intellekt tomonidan tayyorlangan haftalik psixologik va ta’limiy tahlil
            </p>
          </div>
        </div>

        <button
          onClick={handleRefresh}
          disabled={loading}
          className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-slate-950 font-black text-xs transition flex items-center gap-2 shadow-lg shadow-cyan-500/20"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          <span>{loading ? 'AI Tahlil qilmoqda...' : 'Haftalik Tahlilni Yangilash'}</span>
        </button>
      </div>

      {/* Main Insights Card */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-6">
        {/* Executive Summary */}
        <div className="p-5 rounded-2xl bg-slate-850 border border-slate-800 space-y-2">
          <div className="flex items-center gap-2 text-cyan-400 text-xs font-bold">
            <Sparkles className="w-4 h-4" />
            <span>UMUMIY XULOSA</span>
          </div>
          <p className="text-xs text-slate-200 leading-relaxed font-medium">
            {insights.summary}
          </p>
        </div>

        {/* Highlights & Concerns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          {/* Highlights */}
          <div className="p-5 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 space-y-3">
            <span className="font-extrabold text-emerald-400 flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4" /> Ijobiy O‘zgarishlar & Yutuqlar
            </span>
            <ul className="space-y-2">
              {insights.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-2 text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Concerns / Areas of Attention */}
          <div className="p-5 rounded-2xl bg-amber-950/20 border border-amber-500/30 space-y-3">
            <span className="font-extrabold text-amber-400 flex items-center gap-1.5">
              <Heart className="w-4 h-4" /> E’tibor Qaratish Kerak Bo‘lgan Nuqtalar
            </span>
            <ul className="space-y-2">
              {insights.concerns.map((c, i) => (
                <li key={i} className="flex items-start gap-2 text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0 mt-1.5" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Actionable Parenting Tips */}
        <div className="p-5 rounded-2xl bg-slate-850 border border-slate-800 space-y-3 text-xs">
          <span className="font-extrabold text-blue-400 flex items-center gap-1.5">
            <Lightbulb className="w-4 h-4" /> Ota-Onaga Tavsiyalar (Pedagogik Maslahatlar)
          </span>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {insights.parentingTips.map((tip, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 leading-relaxed">
                <span className="font-bold text-cyan-300 block mb-1">Maslahat #{idx + 1}:</span>
                {tip}
              </div>
            ))}
          </div>
        </div>

        {/* Recommended Immediate Action */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-cyan-950/40 via-blue-950/40 to-slate-900 border border-cyan-500/40 text-xs flex items-center justify-between gap-4">
          <div>
            <span className="font-bold text-cyan-300 block">AI TAVSIYA ETGAN KEYINGI QADAM:</span>
            <p className="text-slate-200 mt-0.5">{insights.recommendedAction}</p>
          </div>
          <button
            onClick={() => alert(`Tavsiya qabul qilindi: ${insights.recommendedAction}`)}
            className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-xs shrink-0 transition"
          >
            Rejaga Kiritish ✅
          </button>
        </div>
      </div>
    </div>
  );
};
