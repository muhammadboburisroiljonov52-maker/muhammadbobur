import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Wallet,
  TrendingUp,
  DollarSign,
  PiggyBank,
  Sparkles,
  Plus,
  CheckCircle2,
  Award,
  BookOpen,
  ArrowUpRight,
  ArrowDownLeft,
  ShieldCheck,
} from 'lucide-react';

export const YouthInvestorHub: React.FC = () => {
  const { addXP, addNotification, addAuditLog } = useApp();
  const [balance, setBalance] = useState(125000);
  const [savingsGoal, setSavingsGoal] = useState(250000);
  const [savedAmount, setSavedAmount] = useState(85000);
  const [allowanceRequested, setAllowanceRequested] = useState(false);

  // Financial Quiz State
  const [quizAnswered, setQuizAnswered] = useState(false);
  const [quizScore, setQuizScore] = useState<number | null>(null);

  const handleSaveMoney = (amount: number) => {
    if (balance < amount) {
      alert('Hamyonda yetarli mablag‘ mavjud emas!');
      return;
    }
    setBalance((prev) => prev - amount);
    setSavedAmount((prev) => prev + amount);
    addXP(30, `Jamg‘armaga ${amount.toLocaleString('uz-UZ')} so‘m o‘tkazildi`);
    addNotification('💰 Jamg‘arma to‘ldirildi', `Siz tejamkorlik odatini rivojlantiryapsiz! (+30 XP)`, 'SUCCESS');
    addAuditLog('POCKET_MONEY_SAVED', `Farzand jamg‘armaga ${amount} so‘m o‘tkazdi`);
  };

  const handleRequestAllowance = () => {
    setAllowanceRequested(true);
    addNotification('📩 Cho‘ntak puli so‘rovi yuborildi', 'Ota-onangizga 25,000 so‘m cho‘ntak puli so‘rovi bordi.', 'INFO');
    addAuditLog('POCKET_MONEY_REQUEST', 'Farzand 25,000 so‘m cho‘ntak puli so‘radi');
  };

  const handleQuizSubmit = (selectedOptionIndex: number) => {
    setQuizAnswered(true);
    if (selectedOptionIndex === 1) {
      // Correct answer: "Kelajakdagi maqsad va kutilmagan ehtiyojlar uchun tejamkorlik qilish"
      setQuizScore(100);
      setBalance((prev) => prev + 15000);
      addXP(50, 'Moliya darsligi viktorinasi g‘olibi');
      addNotification('🎉 Moliya viktorinasi mukofoti!', '+15,000 so‘m mukofot va +50 XP taqdirlandi!', 'SUCCESS');
    } else {
      setQuizScore(50);
      addXP(15, 'Moliya darsligida qatnashish');
    }
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl mx-auto">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-emerald-950/60 via-slate-900 to-teal-950/60 border border-emerald-500/30 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center shrink-0 shadow-xl shadow-emerald-500/10">
            <PiggyBank className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-xl font-black text-white">Virtual Oila Banki & "Yosh Investor"</h2>
            <p className="text-xs text-slate-300 mt-1">
              Cho‘ntak pulini tejash, virtual hamyon va moliyaviy savodxonlik darslari.
            </p>
          </div>
        </div>

        <button
          onClick={handleRequestAllowance}
          disabled={allowanceRequested}
          className="px-5 py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 font-black text-xs transition flex items-center gap-2 shadow-lg shadow-emerald-500/20 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>{allowanceRequested ? 'So‘rov yuborildi (Kutilmoqda)' : 'Cho‘ntak puli so‘rash (+25k so‘m)'}</span>
        </button>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Wallet Balance Card */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">Virtual Cho‘ntak Hamyoni</span>
            <Wallet className="w-5 h-5 text-emerald-400" />
          </div>
          <h3 className="text-3xl font-black text-emerald-400 font-mono">{balance.toLocaleString('uz-UZ')} so‘m</h3>
          <p className="text-xs text-slate-400">Kunlik topshiriq va darslar uchun ota-onadan mukofot tariqasida yig‘ilgan balans.</p>
        </div>

        {/* Savings Goal Card */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">Maqsadli Jamg‘arma</span>
            <TrendingUp className="w-5 h-5 text-amber-400" />
          </div>
          <h3 className="text-2xl font-black text-amber-400 font-mono">
            {savedAmount.toLocaleString('uz-UZ')} / {savingsGoal.toLocaleString('uz-UZ')} so‘m
          </h3>
          <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-amber-500 to-yellow-400 rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, Math.round((savedAmount / savingsGoal) * 100))}%` }}
            />
          </div>
          <div className="flex items-center gap-2 pt-1">
            <button
              onClick={() => handleSaveMoney(10000)}
              className="flex-1 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black transition"
            >
              +10,000 so‘m Tejash
            </button>
            <button
              onClick={() => handleSaveMoney(25000)}
              className="flex-1 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 text-xs font-black transition border border-slate-700"
            >
              +25,000 so‘m Tejash
            </button>
          </div>
        </div>

        {/* Smart Investment Simulation */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4 sm:col-span-2 lg:col-span-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">Oila Jamg‘arma Depoziti (8% Yillik)</span>
            <ShieldCheck className="w-5 h-5 text-blue-400" />
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Pulni hamyonda shunchaki ushlash o‘rniga oilaviy depozitga qo‘ysangiz, har oy +8% bonus daromadga ega bo‘lasiz!
          </p>
          <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 flex justify-between items-center text-xs">
            <span className="text-slate-400 font-bold">Kutilayotgan Oylik Divident:</span>
            <span className="text-emerald-400 font-black font-mono">+6,800 so‘m</span>
          </div>
        </div>
      </div>

      {/* Financial Literacy Quiz Component */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-blue-400" />
          <h3 className="text-sm font-black text-white">Moliyaviy Savodxonlik Viktorinasi (+15,000 so‘m va +50 XP)</h3>
        </div>

        {!quizAnswered ? (
          <div className="space-y-3 text-xs">
            <p className="text-slate-300 font-medium">
              Savol: Nima uchun pulni darhol ishlatib yubormasdan jamg‘arma qilish muhim?
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                onClick={() => handleQuizSubmit(0)}
                className="p-3 rounded-2xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-left text-slate-300 transition"
              >
                A) Do‘stlarga maqtanib, ko‘proq shirinlik va o‘yinchoq sotib olish uchun.
              </button>
              <button
                onClick={() => handleQuizSubmit(1)}
                className="p-3 rounded-2xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-left text-slate-300 transition font-bold"
              >
                B) Kelajakdagi muhim maqsadlar va kutilmagan ehtiyojlar uchun moliyaviy xavfsizlik yaratish.
              </button>
            </div>
          </div>
        ) : (
          <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-200 text-xs font-bold flex items-center justify-between">
            <span>🎉 Barakalla! To‘g‘ri javob berdingiz. Moliyaviy savodxonlik darajangiz oshdi!</span>
            <span className="text-emerald-400 font-mono font-black">+15,000 so‘m</span>
          </div>
        )}
      </div>
    </div>
  );
};
