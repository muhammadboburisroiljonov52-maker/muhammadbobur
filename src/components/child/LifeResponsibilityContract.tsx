import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Sun,
  Flame,
  Award,
  Heart,
  Target,
  Camera,
  Upload,
  BookOpen,
  Dumbbell,
  Home,
  Check,
  Clock,
  Plus,
  Compass,
  Star,
  Zap,
} from 'lucide-react';

export const LifeResponsibilityContract: React.FC = () => {
  const { addXP, addNotification, addAuditLog, activeChild } = useApp();

  const [activeTab, setActiveTab] = useState<'HABITS' | 'GOALS' | 'KINDNESS'>('HABITS');

  // Daily Habits State
  const [habits, setHabits] = useState([
    {
      id: 'h1',
      title: 'Erta uyg‘onish (06:30)',
      category: 'INTIZOM',
      rewardXP: 20,
      rewardMoney: 1000,
      icon: Sun,
      completed: true,
      evidenceSubmitted: false,
    },
    {
      id: 'h2',
      title: 'Xona va o‘rin-to‘shakni intizom bilan yig‘ishtirish',
      category: 'TARTIB',
      rewardXP: 15,
      rewardMoney: 1000,
      icon: Home,
      completed: false,
      evidenceSubmitted: false,
    },
    {
      id: 'h3',
      title: '30 daqiqa badantarbiya va sport mashqi',
      category: 'SALOMATLIK',
      rewardXP: 25,
      rewardMoney: 2000,
      icon: Dumbbell,
      completed: false,
      evidenceSubmitted: false,
    },
    {
      id: 'h4',
      title: '20 daqiqa badiiy adabiyot / kitob mutolaa qilish',
      category: 'MA’NAVIYAT',
      rewardXP: 30,
      rewardMoney: 2000,
      icon: BookOpen,
      completed: false,
      evidenceSubmitted: false,
    },
    {
      id: 'h5',
      title: 'Ota-onaga uy ishlarida ko‘maklashish',
      category: 'OILAVIY',
      rewardXP: 30,
      rewardMoney: 2500,
      icon: Heart,
      completed: false,
      evidenceSubmitted: false,
    },
  ]);

  // Vision Board Goals
  const [lifeGoals, setLifeGoals] = useState([
    {
      id: 'g1',
      title: 'Garvard / MIT IT Grantini yutish',
      targetYear: '2028-yil',
      progressPercent: 40,
      weeklyStep: 'Haftada 5 soat Python va Matematika loyihalari ustida ishlash',
    },
    {
      id: 'g2',
      title: 'Ota-onamga Umra va Sayohat chiptasi sovg‘a qilish',
      targetYear: '2027-yil',
      progressPercent: 25,
      weeklyStep: 'Yosh Investor hamyoniga har hafta 25,000 so‘m tejab qo‘shish',
    },
  ]);

  const [newGoalTitle, setNewGoalTitle] = useState('');
  const [newGoalYear, setNewGoalYear] = useState('');

  // Kindness Journal Entries
  const [goodDeeds, setGoodDeeds] = useState([
    {
      id: 'd1',
      text: 'Bugun bobomga dori xarid qilishda yordam berdim va ko‘chada qo‘shnimga og‘ir sumkani ko‘tarishda ko‘maklashdim.',
      date: 'Bugun, 15:30',
      karmaXP: 40,
    },
  ]);
  const [newDeedText, setNewDeedText] = useState('');

  const handleToggleHabit = (id: string) => {
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id === id) {
          const nextState = !h.completed;
          if (nextState) {
            addXP(h.rewardXP, `Kunlik odat bajarildi: ${h.title}`);
            addNotification(
              '✅ Odat Bajarildi!',
              `"${h.title}" uchun +${h.rewardXP} XP va +${h.rewardMoney} so‘m jamg‘arma taqdirlandi!`,
              'SUCCESS'
            );
            addAuditLog('HABIT_COMPLETED', `${activeChild.name} kunlik odatni bajardi: ${h.title}`);
          }
          return { ...h, completed: nextState };
        }
        return h;
      })
    );
  };

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoalTitle.trim()) return;

    const newG = {
      id: `g_${Date.now()}`,
      title: newGoalTitle.trim(),
      targetYear: newGoalYear.trim() || '2027-yil',
      progressPercent: 10,
      weeklyStep: 'Muntazam kunlik intizom va ta’lim darslari',
    };

    setLifeGoals([...lifeGoals, newG]);
    setNewGoalTitle('');
    setNewGoalYear('');
    addXP(50, 'Yangi kelajak hayotiy maqsad belgilandi');
    addNotification('🎯 Yangi Maqsad Yaratildi', 'Katta orzular sari ilk qadam tashlandi! (+50 XP)', 'SUCCESS');
  };

  const handleAddGoodDeed = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDeedText.trim()) return;

    const newD = {
      id: `d_${Date.now()}`,
      text: newDeedText.trim(),
      date: 'Hozirgina',
      karmaXP: 30,
    };

    setGoodDeeds([newD, ...goodDeeds]);
    setNewDeedText('');
    addXP(30, 'Savob va yaxshilik daftari to‘ldirildi');
    addNotification('❤️ Yaxshilik Amali Yozildi', 'Savobli amalingiz ota-onangiz faxriga aylandi! (+30 XP)', 'SUCCESS');
    addAuditLog('GOOD_DEED_LOGGED', `${activeChild.name} yaxshilik amalini yozdi`);
  };

  const completedCount = habits.filter((h) => h.completed).length;

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl mx-auto">
      {/* Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-cyan-950/80 via-slate-900 to-indigo-950/80 border border-cyan-500/30 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 flex items-center justify-center shrink-0 shadow-xl shadow-cyan-500/10">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-xl font-black text-white">Hayotiy Mas’uliyat & Odatlar Tizimi</h2>
            <p className="text-xs text-slate-300 mt-1">
              {activeChild.name} ning shaxsiy intizomi, kelajak orzulari va savobli amallar platformasi.
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-1 bg-slate-950 p-1.5 rounded-2xl border border-slate-800 shrink-0">
          <button
            onClick={() => setActiveTab('HABITS')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
              activeTab === 'HABITS' ? 'bg-cyan-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Odatlar Shartnomasi</span>
          </button>

          <button
            onClick={() => setActiveTab('GOALS')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
              activeTab === 'GOALS' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Target className="w-4 h-4" />
            <span>Kelajak Maqsadlarim</span>
          </button>

          <button
            onClick={() => setActiveTab('KINDNESS')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
              activeTab === 'KINDNESS' ? 'bg-rose-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Heart className="w-4 h-4" />
            <span>Savob Daftari</span>
          </button>
        </div>
      </div>

      {/* TAB 1: DAILY HABITS & CONTRACT */}
      {activeTab === 'HABITS' && (
        <div className="space-y-6">
          {/* Progress Overview Card */}
          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-xs font-extrabold text-slate-400 uppercase tracking-wider block">
                Bugungi Intizom Bajarilishi
              </span>
              <h3 className="text-2xl font-black text-white mt-1">
                {completedCount} / {habits.length} Odat Bajarildi ({Math.round((completedCount / habits.length) * 100)}%)
              </h3>
            </div>

            <div className="w-full sm:w-64 space-y-1">
              <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-500 rounded-full"
                  style={{ width: `${Math.round((completedCount / habits.length) * 100)}%` }}
                />
              </div>
              <span className="text-[10px] text-cyan-400 font-bold block text-right">
                Ota-ona tasdiqlagach XP balansingizga qo‘shiladi
              </span>
            </div>
          </div>

          {/* Habits List */}
          <div className="space-y-3">
            {habits.map((h) => {
              const Icon = h.icon;
              return (
                <div
                  key={h.id}
                  className={`p-4 rounded-2xl border transition flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                    h.completed
                      ? 'bg-cyan-950/30 border-cyan-500/40 text-cyan-100'
                      : 'bg-slate-900 border-slate-800 text-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => handleToggleHabit(h.id)}
                      className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition ${
                        h.completed
                          ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/30'
                          : 'bg-slate-800 text-slate-500 border border-slate-700 hover:border-slate-500'
                      }`}
                    >
                      {h.completed ? <Check className="w-5 h-5 stroke-[3]" /> : <CheckCircle2 className="w-5 h-5" />}
                    </button>

                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <Icon className="w-4 h-4 text-cyan-400" />
                        <span className="font-extrabold text-sm text-white">{h.title}</span>
                      </div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        Kategoriya: {h.category}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 text-xs font-mono font-bold">
                    <span className="px-2.5 py-1 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      +{h.rewardXP} XP
                    </span>
                    <span className="px-2.5 py-1 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      +{h.rewardMoney.toLocaleString('uz-UZ')} so‘m
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: VISION BOARD & LIFE GOALS */}
      {activeTab === 'GOALS' && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
            <h3 className="text-sm font-black text-white flex items-center gap-2">
              <Compass className="w-4 h-4 text-indigo-400" />
              <span>Kelajak Katta Orzulari & Maqsadlar Xaritasi (Vision Board)</span>
            </h3>

            {/* Add New Goal Form */}
            <form onSubmit={handleAddGoal} className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                placeholder="Buyuk maqsadni yozing (masalan: Garvard talabasi bo'lish)..."
                value={newGoalTitle}
                onChange={(e) => setNewGoalTitle(e.target.value)}
                className="flex-1 p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-indigo-500 font-bold"
              />
              <input
                type="text"
                placeholder="Yil (2027)"
                value={newGoalYear}
                onChange={(e) => setNewGoalYear(e.target.value)}
                className="w-28 p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-indigo-500 font-bold"
              />
              <button
                type="submit"
                className="px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-black text-xs transition shrink-0"
              >
                + Maqsad Qo‘shish
              </button>
            </form>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {lifeGoals.map((g) => (
              <div key={g.id} className="p-5 rounded-3xl bg-slate-950 border border-slate-800 space-y-3 relative">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-indigo-400 uppercase tracking-wider">{g.targetYear}</span>
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                </div>
                <h4 className="text-base font-black text-white leading-tight">{g.title}</h4>
                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] font-bold text-slate-400">
                    <span>Ershilish Darajasi:</span>
                    <span className="text-indigo-300 font-mono font-bold">{g.progressPercent}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-900 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
                      style={{ width: `${g.progressPercent}%` }}
                    />
                  </div>
                </div>
                <p className="text-xs text-slate-300 bg-slate-900/80 p-2.5 rounded-xl border border-slate-800">
                  <strong>Haftalik Reja:</strong> {g.weeklyStep}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: GOOD DEEDS & KINDNESS JOURNAL */}
      {activeTab === 'KINDNESS' && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
            <h3 className="text-sm font-black text-white flex items-center gap-2">
              <Heart className="w-4 h-4 text-rose-400" />
              <span>Yaxshiliklar & Savob Daftari (Oila Faxri)</span>
            </h3>

            <form onSubmit={handleAddGoodDeed} className="space-y-2">
              <textarea
                rows={2}
                placeholder="Bugun kimgadir yaxshilik qildingizmi? Yozing va ma’naviy XP ga ega bo‘ling..."
                value={newDeedText}
                onChange={(e) => setNewDeedText(e.target.value)}
                className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-rose-500 font-medium"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-black text-xs transition"
              >
                ❤️ Yaxshilikni Yozish (+30 XP)
              </button>
            </form>
          </div>

          <div className="space-y-3">
            {goodDeeds.map((d) => (
              <div key={d.id} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-rose-400 flex items-center gap-1">
                    <Heart className="w-3.5 h-3.5 fill-rose-400" />
                    <span>Yaxshilik Amali</span>
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono">{d.date}</span>
                </div>
                <p className="text-xs text-slate-200 font-medium leading-relaxed">{d.text}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
