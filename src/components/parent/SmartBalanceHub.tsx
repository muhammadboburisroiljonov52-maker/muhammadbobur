import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Activity,
  Award,
  Sparkles,
  Gamepad2,
  BookOpen,
  Coffee,
  Moon,
  Clock,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Plus,
  Eye,
  HeartPulse,
} from 'lucide-react';

export const SmartBalanceHub: React.FC = () => {
  const { activeChild, addNotification, addXP, addAuditLog } = useApp();

  const [bonusGranted, setBonusGranted] = useState(false);

  // Digital Balance Calculation
  const gamingMins = activeChild.todayStats?.gamingMinutes || 40;
  const eduMins = activeChild.todayStats?.learningMinutes || 65;
  const activityMins = activeChild.todayStats?.activityMinutes || 30;

  // Balance Score formula (0-100)
  const rawScore = Math.min(
    100,
    Math.max(20, Math.round(100 - (gamingMins * 0.8) + (eduMins * 0.6) + (activityMins * 0.5)))
  );

  const getScoreStatus = (score: number) => {
    if (score >= 85) return { text: 'Ajoyib Muvozanat (Excellent)', color: 'text-emerald-400 bg-emerald-500/20 border-emerald-500/30' };
    if (score >= 70) return { text: 'Yaxshi Holat (Good)', color: 'text-blue-400 bg-blue-500/20 border-blue-500/30' };
    if (score >= 50) return { text: 'E’tibor Talab Qilinadi (Needs Attention)', color: 'text-amber-400 bg-amber-500/20 border-amber-500/30' };
    return { text: 'Yuqori Xavf (High Risk of Imbalance)', color: 'text-rose-400 bg-rose-500/20 border-rose-500/30' };
  };

  const statusInfo = getScoreStatus(rawScore);

  const handleGrantBonus = () => {
    setBonusGranted(true);
    addNotification('🎁 Bonus Vaqt Taqdim Etildi', `${activeChild.name} ga +10 daqiqa mukofot berildi!`, 'SUCCESS');
    addAuditLog('GRANT_BONUS_TIME', `${activeChild.name} ga +10 daqiqa mukofot berildi`);
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl mx-auto">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 flex items-center justify-center shrink-0 shadow-xl shadow-cyan-500/10">
            <Activity className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-xl font-black text-white">Smart Balance & Digital Wellbeing Engine</h2>
            <p className="text-xs text-slate-300 mt-1">
              Faqat vaqtni emas — o‘yin, ta’lim, tanaffus va uyqu rejimini kompleks tahlil qilish tizimi.
            </p>
          </div>
        </div>

        {/* Score Badge */}
        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center gap-4 shrink-0">
          <div>
            <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">
              Digital Balance Score
            </span>
            <span className="text-3xl font-black text-white">{rawScore} <span className="text-xs text-slate-400">/ 100</span></span>
          </div>
          <span className={`px-3 py-1.5 rounded-xl text-xs font-black border ${statusInfo.color}`}>
            {statusInfo.text}
          </span>
        </div>
      </div>

      {/* Disclaimer Warning */}
      <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 text-xs text-slate-400 flex items-center gap-2">
        <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
        <span>
          <strong>Eslatib o‘tamiz:</strong> Bu indikator tibbiy yoki psixologik tashxis emas. U faqat platformadagi digital wellbeing ko‘rsatkichlarini ifodalaydi.
        </span>
      </div>

      {/* Grid of Components */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Adaptive Smart Limit & Bonus Time */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <h3 className="text-xs font-extrabold text-white uppercase tracking-wider">
                Adaptive Limits & Smart Bonus Time
              </h3>
            </div>
            <span className="text-[10px] text-amber-400 font-bold uppercase">Parent Approval Flow</span>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed">
            {activeChild.name} bugun <strong>65 daqiqa dars qildi</strong> va 2 ta chellenjini muvaffaqiyatli bajardi. AI tizimi ota-ona maksimal limit doirasida +10 daqiqa bonus vaqt berishni taklif qilmoqda.
          </p>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-white block">Aql-idrok Mukofoti</span>
              <span className="text-[10px] text-slate-400">+10 daqiqa o‘yin vaqti bonusi</span>
            </div>

            <button
              onClick={handleGrantBonus}
              disabled={bonusGranted}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-emerald-500 hover:from-amber-400 hover:to-emerald-400 text-slate-950 font-black text-xs transition flex items-center gap-1.5 shadow-lg shadow-amber-500/20 disabled:opacity-50"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>{bonusGranted ? 'Bonus Berildi' : 'Bonus Berish (+10m)'}</span>
            </button>
          </div>
        </div>

        {/* Responsible Gaming Flow */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <Gamepad2 className="w-4 h-4 text-rose-400" />
              <h3 className="text-xs font-extrabold text-white uppercase tracking-wider">
                Responsible Gaming Session Lifecycle
              </h3>
            </div>
            <span className="text-[10px] text-slate-400 font-bold">Grace Period: 10m</span>
          </div>

          <div className="space-y-2 text-xs font-medium">
            <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
              <span>1. Session Boshlanishi</span>
              <span className="text-emerald-400 font-bold">Start OK</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
              <span>2. 10 daqiqa qolganda ogohlantirish</span>
              <span className="text-amber-400 font-bold">10m Warning</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
              <span>3. Tanaffus eslatmasi & Grace Period (10 min)</span>
              <span className="text-rose-400 font-bold">Grace Active</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
              <span>4. Xushmuomala qulflash ("Endi 20 min dam olish vaqti")</span>
              <span className="text-slate-400 font-bold">Friendly Lock</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
