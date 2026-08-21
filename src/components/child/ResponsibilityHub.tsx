import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { LifeResponsibilityContract } from './LifeResponsibilityContract';
import {
  CheckSquare,
  ShieldCheck,
  Award,
  Sparkles,
  BookOpen,
  Heart,
  Calendar,
  Zap,
  TrendingUp,
  CheckCircle2,
  Clock,
  Plus,
  Smile,
  ThumbsUp,
  Check,
  Star,
  Brain,
  Sun,
  Moon,
} from 'lucide-react';

interface ChoreItem {
  id: string;
  title: string;
  category: 'OILA' | 'TA’LIM' | 'SALOMATLIK' | 'MOLIYA' | 'SHAXSIY';
  xp: number;
  completed: boolean;
  timeOfDay: 'ERTALAB' | 'KUNDUZI' | 'KECHQURUN';
  icon: string;
}

const INITIAL_CHORES: ChoreItem[] = [
  { id: '1', title: 'Xonani va ish stolini tartibga keltirish', category: 'OILA', xp: 30, completed: true, timeOfDay: 'ERTALAB', icon: '🧹' },
  { id: '2', title: 'Ertalabki badanmarta va ko‘z mashqlari', category: 'SALOMATLIK', xp: 25, completed: true, timeOfDay: 'ERTALAB', icon: '🏃' },
  { id: '3', title: '20 sahifa kitob o‘qish', category: 'TA’LIM', xp: 40, completed: false, timeOfDay: 'KUNDUZI', icon: '📖' },
  { id: '4', title: 'Ota-onaga uy ishlarida yordam berish', category: 'OILA', xp: 50, completed: false, timeOfDay: 'KUNDUZI', icon: '🤝' },
  { id: '5', title: 'Kunlik sarf-xarajatlarni hisoblash', category: 'MOLIYA', xp: 20, completed: false, timeOfDay: 'KECHQURUN', icon: '💰' },
  { id: '6', title: 'Ertangi kungi darslar va kiyimlarni tayyorlash', category: 'SHAXSIY', xp: 35, completed: false, timeOfDay: 'KECHQURUN', icon: '🎒' },
];

export const ResponsibilityHub: React.FC = () => {
  const { addXP, addNotification, addAuditLog, activeChild } = useApp();
  const [chores, setChores] = useState<ChoreItem[]>(INITIAL_CHORES);
  const [reflectionText, setReflectionText] = useState('');
  const [reflectionSaved, setReflectionSaved] = useState(false);
  const [newChoreTitle, setNewChoreTitle] = useState('');

  const completedCount = chores.filter((c) => c.completed).length;
  const responsibilityIndex = Math.round((completedCount / chores.length) * 100);

  const handleToggleChore = (id: string) => {
    setChores((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const nextState = !item.completed;
          if (nextState) {
            addXP(item.xp, `Mas’uliyatli burch: ${item.title}`);
            addNotification('Ajoyib mas’uliyat!', `"${item.title}" bajarildi (+${item.xp} XP)`, 'SUCCESS');
            addAuditLog('RESPONSIBILITY_CHORE_DONE', `${activeChild.name} topshiriqni bajardi: ${item.title}`);
          }
          return { ...item, completed: nextState };
        }
        return item;
      })
    );
  };

  const handleAddChore = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newChoreTitle.trim()) return;

    const newChore: ChoreItem = {
      id: Date.now().toString(),
      title: newChoreTitle.trim(),
      category: 'SHAXSIY',
      xp: 25,
      completed: false,
      timeOfDay: 'KUNDUZI',
      icon: '✨',
    };

    setChores((prev) => [...prev, newChore]);
    setNewChoreTitle('');
    addNotification('Yangi mas’uliyat qo‘shildi', `"${newChore.title}" tartibga kiritildi.`, 'INFO');
  };

  const handleSaveReflection = () => {
    if (!reflectionText.trim()) return;
    setReflectionSaved(true);
    addXP(30, 'Kunlik o‘z-o‘zini tahlil qilish va shukronalik kundaligi');
    addNotification('Kun sarhisobi saqlandi', 'Bugungi mas’uliyatingiz va shukronaligingiz uchun +30 XP!', 'SUCCESS');
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl mx-auto">
      {/* Life Responsibility Contract Engine */}
      <LifeResponsibilityContract />

      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-emerald-500 p-0.5 shadow-lg shadow-amber-500/20 flex items-center justify-center">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
              <ShieldCheck className="w-6 h-6 text-amber-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-black text-white">Shaxsiy Mas’uliyat & Intizom Markazi</h2>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold border border-amber-500/30">
                Discipline Mode
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Kunda bajariladigan tartibli odatlar, uy vazifalari va mas’uliyat indeksi.
            </p>
          </div>
        </div>

        {/* Responsibility Index Meter */}
        <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 flex items-center gap-4">
          <div className="text-right">
            <span className="text-[10px] text-slate-400 font-bold block">Mas’uliyat Indeksi</span>
            <span className="text-xl font-black text-amber-400">{responsibilityIndex}%</span>
          </div>
          <div className="w-12 h-12 rounded-full border-4 border-amber-500/30 border-t-amber-400 flex items-center justify-center text-xs font-black text-white">
            {completedCount}/{chores.length}
          </div>
        </div>
      </div>

      {/* Main Routine & Duties Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chores Checklist */}
        <div className="lg:col-span-2 p-6 rounded-3xl bg-slate-950 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <CheckSquare className="w-4 h-4 text-amber-400" />
              <h3 className="text-xs font-extrabold text-white uppercase tracking-wider">
                Kunlik Mas’uliyatli Burchlar Ro‘yxati
              </h3>
            </div>
            <span className="text-xs text-slate-400 font-medium">Har bir bajarilgan vazifa +XP beradi</span>
          </div>

          <div className="space-y-3">
            {chores.map((chore) => (
              <div
                key={chore.id}
                onClick={() => handleToggleChore(chore.id)}
                className={`p-4 rounded-2xl border transition cursor-pointer flex items-center justify-between gap-3 ${
                  chore.completed
                    ? 'bg-emerald-950/20 border-emerald-500/40 text-slate-300'
                    : 'bg-slate-900 border-slate-800 text-slate-200 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-6 h-6 rounded-lg border flex items-center justify-center transition ${
                      chore.completed
                        ? 'bg-emerald-500 border-emerald-400 text-slate-950'
                        : 'border-slate-700 bg-slate-950'
                    }`}
                  >
                    {chore.completed && <Check className="w-4 h-4 stroke-[3]" />}
                  </div>

                  <div>
                    <span className="text-lg mr-2">{chore.icon}</span>
                    <span className={`text-xs font-extrabold ${chore.completed ? 'line-through text-slate-400' : 'text-white'}`}>
                      {chore.title}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-slate-800 text-[10px] font-bold text-slate-400 border border-slate-700">
                    {chore.category}
                  </span>
                  <span className="text-xs font-mono font-bold text-amber-400">+{chore.xp} XP</span>
                </div>
              </div>
            ))}
          </div>

          {/* Add Custom Chore Form */}
          <form onSubmit={handleAddChore} className="pt-3 flex gap-2">
            <input
              type="text"
              value={newChoreTitle}
              onChange={(e) => setNewChoreTitle(e.target.value)}
              placeholder="Yangi mas’uliyatli vazifa qo‘shish (masalan: gulga suv quyish)..."
              className="flex-1 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-amber-500"
            />
            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl bg-amber-500 text-slate-950 text-xs font-extrabold hover:bg-amber-400 transition flex items-center gap-1"
            >
              <Plus className="w-4 h-4" /> Qo‘shish
            </button>
          </form>
        </div>

        {/* Daily Reflection & Gratitude Journal */}
        <div className="p-6 rounded-3xl bg-slate-950 border border-slate-800 space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
              <Brain className="w-4 h-4 text-purple-400" />
              <h3 className="text-xs font-extrabold text-white uppercase tracking-wider">
                Kun Sarhisobi va Shukronalik Kundaligi
              </h3>
            </div>

            <p className="text-xs text-slate-400 mt-3 leading-relaxed">
              Bugun qaysi mas’uliyatli ishni bajardingiz? Kimga yordam berdingiz va nima yangilik o‘rgandingiz?
            </p>

            <textarea
              value={reflectionText}
              onChange={(e) => setReflectionText(e.target.value)}
              placeholder="Bugungi kundan nimani o‘rgandim va o‘zim bilan faxrlanaman..."
              className="w-full h-40 mt-3 p-3.5 rounded-2xl bg-slate-900 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-purple-500 leading-relaxed resize-none"
            />
          </div>

          <button
            onClick={handleSaveReflection}
            disabled={reflectionSaved || !reflectionText.trim()}
            className="w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-extrabold transition flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <Sparkles className="w-4 h-4" />
            {reflectionSaved ? 'Sarhisob saqlandi! (+30 XP)' : 'Kun Sarhisobini Saqlash (+30 XP)'}
          </button>
        </div>
      </div>
    </div>
  );
};
