import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { INITIAL_PARENT_CHALLENGES } from '../../data/mockData';
import { ParentChallenge } from '../../types';
import {
  Target,
  Plus,
  Trophy,
  CheckCircle2,
  Clock,
  Sparkles,
  Gift,
  X,
  BookOpen,
  Dumbbell,
  Calculator,
  Smile,
} from 'lucide-react';

export const ParentChallengesHub: React.FC = () => {
  const { activeChild, addAuditLog, addNotification } = useApp();
  const [challenges, setChallenges] = useState<ParentChallenge[]>(INITIAL_PARENT_CHALLENGES);
  const [showAddModal, setShowAddModal] = useState(false);

  // Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<'READING' | 'MATH' | 'HOUSEWORK' | 'FITNESS' | 'CREATIVITY'>('READING');
  const [rewardXP, setRewardXP] = useState(150);
  const [rewardType, setRewardType] = useState('Oilaviy sayr yoki muzqaymoq');
  const [dueDate, setDueDate] = useState('Ertaga 18:00');

  const toggleChallengeCompletion = (id: string) => {
    setChallenges((prev) =>
      prev.map((ch) => {
        if (ch.id === id) {
          const nextState = !ch.completed;
          if (nextState) {
            addNotification('Chellenj Bajarildi! 🏆', `${ch.title} uchun farzandga +${ch.rewardXP} XP taqdim etildi!`, 'SUCCESS');
            addAuditLog('PARENT_CHALLENGE_COMPLETED', `Ota-ona chellenji tasdiqlandi: ${ch.title} (+${ch.rewardXP} XP)`);
          }
          return { ...ch, completed: nextState };
        }
        return ch;
      })
    );
  };

  const handleCreateChallenge = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newCh: ParentChallenge = {
      id: `pch_${Date.now()}`,
      childId: activeChild.id,
      title: title.trim(),
      description: description.trim(),
      category,
      rewardXP: Number(rewardXP),
      rewardType: rewardType.trim(),
      completed: false,
      dueDate: dueDate.trim() || 'Hafta oxirigacha',
    };

    setChallenges((prev) => [newCh, ...prev]);
    addNotification('Yangi chellenj tayinlandi', `"${newCh.title}" farzand topshiriqlari ro‘yxatiga qo‘shildi.`, 'INFO');
    addAuditLog('PARENT_CHALLENGE_CREATED', `Yangi chellenj: ${newCh.title} (${newCh.rewardXP} XP)`);
    setShowAddModal(false);
    setTitle('');
    setDescription('');
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-[#0f172a]/70 backdrop-blur-xl border border-slate-800/80 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-black text-white">Oilaviy Chellenjlar & Rag‘batlantirish</h1>
            <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold border border-amber-500/30">
              {activeChild.name} uchun
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Farzandingizga o‘qish, uy ishlari, kitobxonlik va sport bo‘yicha vazifalar bering va XP / bonuslar bilan taqdirlang
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white font-extrabold text-xs transition shadow-lg shadow-amber-500/25 flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>Yangi Chellenj Qo‘shish</span>
        </button>
      </div>

      {/* Challenges List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {challenges.map((ch) => {
          return (
            <div
              key={ch.id}
              className={`p-6 rounded-3xl backdrop-blur-xl border transition shadow-2xl flex flex-col justify-between ${
                ch.completed
                  ? 'bg-emerald-950/20 border-emerald-500/40 shadow-emerald-500/5'
                  : 'bg-[#0f172a]/60 border-slate-800/80 hover:border-slate-700'
              }`}
            >
              <div>
                {/* Category & XP Badge */}
                <div className="flex items-center justify-between mb-3">
                  <span className="px-2.5 py-1 rounded-xl text-[10px] font-bold bg-slate-800 text-slate-300 border border-slate-700 flex items-center gap-1.5">
                    {ch.category === 'READING' && <BookOpen className="w-3 h-3 text-cyan-400" />}
                    {ch.category === 'MATH' && <Calculator className="w-3 h-3 text-blue-400" />}
                    {ch.category === 'FITNESS' && <Dumbbell className="w-3 h-3 text-emerald-400" />}
                    {ch.category === 'HOUSEWORK' && <Smile className="w-3 h-3 text-amber-400" />}
                    {ch.category === 'CREATIVITY' && <Sparkles className="w-3 h-3 text-purple-400" />}
                    <span>{ch.category}</span>
                  </span>

                  <span className="font-mono text-amber-400 font-extrabold text-xs flex items-center gap-1">
                    <Trophy className="w-3.5 h-3.5" />
                    <span>+{ch.rewardXP} XP</span>
                  </span>
                </div>

                <h3 className="font-extrabold text-white text-base leading-snug mb-1.5">
                  {ch.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-4">{ch.description}</p>

                {/* Reward & Due Date */}
                <div className="p-3 rounded-2xl bg-slate-850/60 border border-slate-800 space-y-1.5 text-xs mb-4">
                  {ch.rewardType && (
                    <div className="flex items-center gap-1.5 text-amber-300">
                      <Gift className="w-3.5 h-3.5 shrink-0" />
                      <span className="font-bold text-[11px]">Mukofot: {ch.rewardType}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-1.5 text-slate-400 text-[11px]">
                    <Clock className="w-3.5 h-3.5 shrink-0" />
                    <span>Muddat: {ch.dueDate}</span>
                  </div>
                </div>
              </div>

              {/* Completion Toggle */}
              <button
                onClick={() => toggleChallengeCompletion(ch.id)}
                className={`w-full py-2.5 rounded-xl font-bold text-xs transition flex items-center justify-center gap-2 ${
                  ch.completed
                    ? 'bg-emerald-600/30 border border-emerald-500/50 text-emerald-300 hover:bg-emerald-600/40'
                    : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-md'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{ch.completed ? 'Bajarildi (Bekor qilish)' : 'Bajarildi deb belgilash'}</span>
              </button>
            </div>
          );
        })}
      </div>

      {/* Add Challenge Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="w-full max-w-md p-6 rounded-3xl bg-[#0f172a] border border-amber-500/40 shadow-2xl space-y-4 text-slate-100">
            <div className="flex justify-between items-center pb-2 border-b border-slate-800">
              <h3 className="font-extrabold text-white text-base">Yangi Chellenj Yaratish</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-1 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateChallenge} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Chellenj Sarlavhasi:
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Masalan: Kitob mutolaasi 25 bet"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Tavsif:</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Vazifa tafsilotlarini yozing..."
                  rows={2}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Toifa:</label>
                  <select
                    value={category}
                    onChange={(e: any) => setCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
                  >
                    <option value="READING">Kitobxonlik</option>
                    <option value="MATH">Matematika / Ta’lim</option>
                    <option value="FITNESS">Sport & Harakat</option>
                    <option value="HOUSEWORK">Uy ishlari</option>
                    <option value="CREATIVITY">Ijodiyot</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">XP Mukofoti:</label>
                  <input
                    type="number"
                    min="50"
                    max="1000"
                    step="50"
                    value={rewardXP}
                    onChange={(e) => setRewardXP(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Qo‘shimcha Mukofot (ixtiyoriy):
                </label>
                <input
                  type="text"
                  value={rewardType}
                  onChange={(e) => setRewardType(e.target.value)}
                  placeholder="Masalan: Dam olish kuni muzqaymoq"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Muddat:</label>
                <input
                  type="text"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  placeholder="Masalan: Bugun 20:00 yoki Hafta oxirigacha"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-2.5 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white text-xs font-extrabold shadow-lg shadow-amber-500/25"
                >
                  Yaratish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
