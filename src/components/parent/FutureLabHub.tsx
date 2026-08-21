import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  FlaskConical,
  Sparkles,
  Zap,
  Bot,
  BrainCircuit,
  Sliders,
  CheckCircle2,
  Compass,
  Award,
} from 'lucide-react';

export const FutureLabHub: React.FC = () => {
  const { addNotification, addAuditLog } = useApp();

  const [simGaming, setSimGaming] = useState(45);
  const [simStudy, setSimStudy] = useState(60);

  // Simulated Future XP prediction
  const predictedXP = Math.round((simStudy * 15) - (simGaming * 2));
  const predictedScore = Math.min(100, Math.max(30, Math.round(100 - simGaming * 0.5 + simStudy * 0.4)));

  const experimentalFeatures = [
    {
      id: 'lab_1',
      title: 'AI Family Planner (Sun’iy Intellekt Rejalashtirgich)',
      category: 'AI PLANNING',
      desc: 'Maktab va dars jadvallarini avtomatik tahlil qilib, haftalik eng optimal o‘quv va hordiq vaqtlarini taqsimlaydi.',
      status: 'EXPERIMENTAL',
      actionText: 'Tizimni Sinash',
    },
    {
      id: 'lab_2',
      title: 'Smart Habit Coach (Bashoratli Odatlar Murabbiyi)',
      category: 'BEHAVIOR',
      desc: 'Farzandning kunlik kayfiyati va faolligiga qarab foydali odatlarni o‘yin tarzida shakllantiradi.',
      status: 'EXPERIMENTAL',
      actionText: 'Simulatsiyani Yoqish',
    },
    {
      id: 'lab_3',
      title: 'Digital Friction Engine (Aqlli Tanaffus Eslatmasi)',
      category: 'WELLBEING',
      desc: 'O‘yin ochilishidan oldin muloyim aks-sado berib, bolani mas’uliyatli tanlov qilishga undaydi.',
      status: 'EXPERIMENTAL',
      actionText: 'Friction Mode Yoqish',
    },
  ];

  const handleRunExp = (title: string) => {
    addNotification('🧪 Future Lab Eksperiment', `"${title}" tajribasi muvaffaqiyatli ishga tushirildi!`, 'SUCCESS');
    addAuditLog('FUTURE_LAB_EXPERIMENT_RUN', title);
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl mx-auto">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-purple-500/30 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-purple-500/20 text-purple-400 border border-purple-500/30 flex items-center justify-center shrink-0 shadow-xl shadow-purple-500/10">
            <FlaskConical className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-black text-white">YOSH AVLOD FUTURE LAB</h2>
              <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 text-[10px] font-black border border-purple-500/30">
                EXPERIMENTAL HUB
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-1">
              Platformaning kelajakdagi tajribaviy AI va Wellbeing funksiyalari laboratoriyasi.
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Digital Balance Simulator */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Sliders className="w-4 h-4 text-purple-400" />
            <h3 className="text-xs font-extrabold text-white uppercase tracking-wider">
              Digital Balance Simulator (Simulyator)
            </h3>
          </div>
          <span className="text-[10px] text-purple-400 font-bold uppercase">Simulyatsiya Mode</span>
        </div>

        <p className="text-xs text-slate-300">
          Sliderlarni surib, kunlik o‘yin va ta’lim mutanosibligi kelajakdagi Digital Score va XP ga qanday ta’sir qilishini bashorat qiling:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          {/* Gaming slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold text-slate-300">
              <span>O‘yin vaqti: {simGaming} daqiqa</span>
              <span className="text-rose-400 font-mono">Gaming</span>
            </div>
            <input
              type="range"
              min={0}
              max={120}
              value={simGaming}
              onChange={(e) => setSimGaming(Number(e.target.value))}
              className="w-full accent-rose-500"
            />
          </div>

          {/* Study slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold text-slate-300">
              <span>Ta’lim vaqti: {simStudy} daqiqa</span>
              <span className="text-emerald-400 font-mono">Education</span>
            </div>
            <input
              type="range"
              min={0}
              max={180}
              value={simStudy}
              onChange={(e) => setSimStudy(Number(e.target.value))}
              className="w-full accent-emerald-500"
            />
          </div>
        </div>

        {/* Prediction Output */}
        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono">
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase block">Bashorat Qilingan Score</span>
            <span className="text-2xl font-black text-purple-300">{predictedScore} / 100</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase block">Kutilayotgan Haftalik XP</span>
            <span className="text-2xl font-black text-emerald-400">+{predictedXP} XP</span>
          </div>
        </div>
      </div>

      {/* Experimental Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {experimentalFeatures.map((feat) => (
          <div key={feat.id} className="p-5 rounded-3xl bg-slate-900 border border-slate-800 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
                  {feat.status}
                </span>
                <Sparkles className="w-4 h-4 text-purple-400" />
              </div>
              <h3 className="text-sm font-black text-white">{feat.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{feat.desc}</p>
            </div>

            <button
              onClick={() => handleRunExp(feat.title)}
              className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-black text-xs transition shadow-lg shadow-purple-500/20"
            >
              {feat.actionText}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
