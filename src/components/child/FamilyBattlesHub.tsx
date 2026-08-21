import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Swords,
  Trophy,
  Users,
  Award,
  Zap,
  CheckCircle2,
  XCircle,
  Sparkles,
  ArrowRight,
  ShieldAlert,
} from 'lucide-react';

const FAMILY_DUEL_QUESTIONS = [
  {
    id: 1,
    question: 'Python tilida ekranga matn chiqarish uchun qaysi buyruq ishlatiladi?',
    options: ['echo()', 'print()', 'console.log()', 'write()'],
    correct: 1,
    xp: 50,
  },
  {
    id: 2,
    question: 'Oila byudjetida kirim va chiqim o‘rtasidagi farq nima deyiladi?',
    options: ['Inflyatsiya', 'Jamg‘arma (Kassatsiya)', 'Foiz ставка', 'Debet valyuta'],
    correct: 1,
    xp: 50,
  },
  {
    id: 3,
    question: '20-20-20 ko‘z qoidasi bo‘yicha, har 20 daqiqada necha soniya uzoqqa qarash kerak?',
    options: ['5 soniya', '10 soniya', '20 soniya', '60 soniya'],
    correct: 2,
    xp: 50,
  },
  {
    id: 4,
    question: 'Qaysi algoritmik tushuncha takrorlanuvchi jarayonlarni bildiradi?',
    options: ['Sikl (Loop)', 'O‘zgaruvchi (Variable)', 'Funksiya (Function)', 'Klass (Class)'],
    correct: 0,
    xp: 50,
  },
];

export const FamilyBattlesHub: React.FC = () => {
  const { addXP, activeChild, childrenList } = useApp();
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [childScore, setChildScore] = useState(0);
  const [parentScore, setParentScore] = useState(0);
  const [turn, setTurn] = useState<'child' | 'parent'>('child');
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [battleFinished, setBattleFinished] = useState(false);

  const q = FAMILY_DUEL_QUESTIONS[currentQIndex];

  const handleSelectAnswer = (idx: number) => {
    setSelectedOpt(idx);
    const isCorrect = idx === q.correct;

    if (isCorrect) {
      if (turn === 'child') setChildScore((s) => s + 100);
      else setParentScore((s) => s + 100);
    }

    setTimeout(() => {
      setSelectedOpt(null);
      if (currentQIndex + 1 < FAMILY_DUEL_QUESTIONS.length) {
        setCurrentQIndex((prev) => prev + 1);
        setTurn((prev) => (prev === 'child' ? 'parent' : 'child'));
      } else {
        setBattleFinished(true);
        addXP(150, 'Oilaviy Bilim Duelida qatnashish');
      }
    }, 1200);
  };

  const handleRestart = () => {
    setCurrentQIndex(0);
    setChildScore(0);
    setParentScore(0);
    setTurn('child');
    setSelectedOpt(null);
    setBattleFinished(false);
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl mx-auto">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-rose-500 to-amber-500 p-0.5 shadow-lg shadow-rose-500/20 flex items-center justify-center">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
              <Swords className="w-6 h-6 text-rose-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-black text-white">Oilaviy Bilim Duellari Arena</h2>
              <span className="px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 text-xs font-bold border border-rose-500/30">
                Multiplayer ⚔️
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Ota-ona va farzandlar o‘rtasida bilim bellashuvi! Savollarga javob bering va XP yutib oling.
            </p>
          </div>
        </div>
      </div>

      {/* Battle Score Board */}
      <div className="grid grid-cols-2 gap-4">
        <div className={`p-5 rounded-2xl border transition ${
          turn === 'child' ? 'bg-emerald-950/40 border-emerald-500 ring-2 ring-emerald-500/40' : 'bg-slate-900 border-slate-800'
        }`}>
          <div className="flex items-center gap-2">
            <span className="text-2xl">{activeChild.avatar}</span>
            <div>
              <span className="text-xs font-bold text-slate-400 block">{activeChild.name} (Farzand)</span>
              <span className="text-xl font-black text-emerald-400">{childScore} XP</span>
            </div>
          </div>
        </div>

        <div className={`p-5 rounded-2xl border transition ${
          turn === 'parent' ? 'bg-amber-950/40 border-amber-500 ring-2 ring-amber-500/40' : 'bg-slate-900 border-slate-800'
        }`}>
          <div className="flex items-center gap-2">
            <span className="text-2xl">👨‍👩‍👧</span>
            <div>
              <span className="text-xs font-bold text-slate-400 block">Ota-ona / Sherik</span>
              <span className="text-xl font-black text-amber-400">{parentScore} XP</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Question Card */}
      {!battleFinished ? (
        <div className="p-8 rounded-3xl bg-slate-950 border border-slate-800 space-y-6">
          <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-800 pb-3">
            <span>Savol {currentQIndex + 1} / {FAMILY_DUEL_QUESTIONS.length}</span>
            <span className="px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 font-bold border border-rose-500/30">
              Navbat: {turn === 'child' ? activeChild.name : 'Ota-ona'}
            </span>
          </div>

          <h3 className="text-base font-extrabold text-white text-center">{q.question}</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {q.options.map((opt, idx) => {
              const isSelected = selectedOpt === idx;
              const isCorrect = idx === q.correct;
              let btnStyle = 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-850 hover:border-slate-700';

              if (selectedOpt !== null) {
                if (isCorrect) btnStyle = 'bg-emerald-500/20 border-emerald-500 text-emerald-300 font-bold';
                else if (isSelected) btnStyle = 'bg-rose-500/20 border-rose-500 text-rose-300 font-bold';
              }

              return (
                <button
                  key={idx}
                  disabled={selectedOpt !== null}
                  onClick={() => handleSelectAnswer(idx)}
                  className={`p-4 rounded-2xl border text-xs font-medium text-left transition ${btnStyle}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        /* Winner Announcement */
        <div className="p-8 rounded-3xl bg-slate-950 border border-slate-800 text-center space-y-4">
          <Trophy className="w-16 h-16 text-amber-400 mx-auto animate-bounce" />
          <h3 className="text-xl font-black text-white">
            {childScore > parentScore
              ? `🎉 G‘olib: ${activeChild.name}!`
              : childScore < parentScore
              ? '🎉 G‘olib: Ota-ona!'
              : '🤝 Teng natija! Do‘stlik g‘alaba qozondi!'}
          </h3>
          <p className="text-xs text-slate-400">
            Natijalar: {activeChild.name} ({childScore} ball) vs Ota-ona ({parentScore} ball)
          </p>
          <button
            onClick={handleRestart}
            className="px-6 py-3 rounded-2xl bg-emerald-500 text-slate-950 font-extrabold text-xs hover:bg-emerald-400 transition"
          >
            Qayta O‘ynash (+150 XP)
          </button>
        </div>
      )}
    </div>
  );
};
