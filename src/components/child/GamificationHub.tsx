import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Trophy,
  Award,
  Zap,
  Flame,
  CheckCircle2,
  Lock,
  Sparkles,
  Target,
  Layers,
  ChevronRight,
  TrendingUp,
} from 'lucide-react';

export const GamificationHub: React.FC = () => {
  const {
    activeChild,
    dailyMissions,
    weeklyChallenges,
    achievements,
    skillTree,
    completeMission,
    claimChallenge,
    upgradeSkill,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'missions' | 'skills' | 'achievements'>('missions');

  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-500 via-orange-500 to-rose-500 p-0.5 shadow-lg shadow-amber-500/20 flex items-center justify-center">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
              <Trophy className="w-7 h-7 text-amber-400" />
            </div>
          </div>
          <div>
            <h1 className="text-2xl font-black text-white">Gamifikatsiya & Yutuqlar</h1>
            <p className="text-xs text-slate-400 mt-1">
              Missiyalarni bajaring, ko‘nikmalar daraxtini o‘stiring va chempion bo‘ling!
            </p>
          </div>
        </div>

        {/* Tab Buttons */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-800/80 rounded-2xl border border-slate-700/80 text-xs font-bold">
          <button
            onClick={() => setActiveTab('missions')}
            className={`px-4 py-2 rounded-xl transition ${
              activeTab === 'missions'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Missiyalar & Chaqiriqlar
          </button>
          <button
            onClick={() => setActiveTab('skills')}
            className={`px-4 py-2 rounded-xl transition ${
              activeTab === 'skills'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Ko‘nikmalar Daraxti (Skill Tree)
          </button>
          <button
            onClick={() => setActiveTab('achievements')}
            className={`px-4 py-2 rounded-xl transition ${
              activeTab === 'achievements'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Nishonlar & Yutuqlar
          </button>
        </div>
      </div>

      {/* 1. MISSIONS & CHALLENGES */}
      {activeTab === 'missions' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Daily Missions */}
          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Target className="w-5 h-5 text-emerald-400" />
                <h3 className="font-extrabold text-white text-base">Kunlik Vazifalar (Daily Missions)</h3>
              </div>
              <span className="text-xs text-slate-400">Har 24 soatda yangilanadi</span>
            </div>

            <div className="space-y-3">
              {dailyMissions.map((m) => (
                <div
                  key={m.id}
                  className={`p-4 rounded-2xl border transition flex items-center justify-between gap-3 ${
                    m.completed
                      ? 'bg-emerald-950/20 border-emerald-500/30'
                      : 'bg-slate-850 border-slate-800'
                  }`}
                >
                  <div>
                    <h4 className={`text-xs font-bold ${m.completed ? 'line-through text-slate-400' : 'text-white'}`}>
                      {m.title}
                    </h4>
                    <p className="text-[11px] text-slate-400 mt-0.5">{m.description}</p>
                    <div className="mt-2 flex items-center gap-2 text-[10px] text-slate-500">
                      <span>Norma: {m.targetMinutes} daqiqa</span>
                      <span>•</span>
                      <span className="text-emerald-400 font-bold">+{m.xpReward} XP</span>
                    </div>
                  </div>

                  <div>
                    {m.completed ? (
                      <span className="flex items-center gap-1 text-xs font-bold text-emerald-400 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                        <CheckCircle2 className="w-4 h-4" /> Bajarildi
                      </span>
                    ) : (
                      <button
                        onClick={() => completeMission(m.id)}
                        className="px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs transition shadow-md"
                      >
                        Bajarildi ✅
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Weekly Challenges */}
          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Flame className="w-5 h-5 text-amber-400 fill-amber-400" />
                <h3 className="font-extrabold text-white text-base">Haftalik Chaqiriqlar (Weekly)</h3>
              </div>
              <span className="text-xs text-amber-400 font-bold">Maxsus Nishonlar</span>
            </div>

            <div className="space-y-4">
              {weeklyChallenges.map((ch) => {
                const percent = Math.min(100, Math.round((ch.currentCount / ch.targetCount) * 100));
                return (
                  <div key={ch.id} className="p-4 rounded-2xl bg-slate-850 border border-slate-800 space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="text-xs font-black text-white">{ch.title}</h4>
                        <p className="text-[11px] text-slate-400 mt-0.5">{ch.description}</p>
                      </div>
                      <span className="px-2 py-0.5 rounded-lg bg-amber-500/20 text-amber-300 text-[10px] font-bold border border-amber-500/30">
                        {ch.expiresInDays} kun qoldi
                      </span>
                    </div>

                    {/* Progress */}
                    <div>
                      <div className="flex justify-between text-[10px] font-bold text-slate-400 mb-1">
                        <span>Bajarildi: {ch.currentCount} / {ch.targetCount}</span>
                        <span className="text-amber-400">+{ch.xpReward} XP & «{ch.badgeReward}»</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-amber-500 to-orange-500" style={{ width: `${percent}%` }} />
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[10px] text-slate-500">Mukofot: {ch.badgeReward}</span>
                      {ch.completed ? (
                        <button
                          onClick={() => claimChallenge(ch.id)}
                          className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black transition"
                        >
                          Nishonni Olish 🏆
                        </button>
                      ) : (
                        <span className="text-xs text-slate-500 font-bold">{percent}% tugallandi</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* 2. SKILL TREE */}
      {activeTab === 'skills' && (
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <div>
              <h2 className="text-lg font-black text-white">Ko‘nikmalar Daraxti (Skill Tree)</h2>
              <p className="text-xs text-slate-400">Har bir ko‘nikmani 5-darajagacha oshiring va mutaxassisga aylaning</p>
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold">
              Mavjud XP: {activeChild.currentXP} XP
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {skillTree.map((sk) => {
              const canUpgrade = activeChild.currentXP >= sk.xpRequired && sk.level < sk.maxLevel;
              return (
                <div key={sk.id} className="p-5 rounded-2xl bg-slate-850 border border-slate-800 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                      {sk.category}
                    </span>
                    <span className="text-xs font-black text-amber-400">
                      Daraja {sk.level} / {sk.maxLevel}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-sm font-extrabold text-white">{sk.name}</h3>
                    <p className="text-xs text-slate-400 mt-1">{sk.description}</p>
                  </div>

                  {/* Level dots */}
                  <div className="flex items-center gap-1.5">
                    {Array.from({ length: sk.maxLevel }).map((_, i) => (
                      <div
                        key={i}
                        className={`h-2 flex-1 rounded-full ${
                          i < sk.level ? 'bg-gradient-to-r from-emerald-400 to-teal-400' : 'bg-slate-800'
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    disabled={!canUpgrade}
                    onClick={() => upgradeSkill(sk.id)}
                    className={`w-full py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                      sk.level >= sk.maxLevel
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                        : canUpgrade
                        ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 font-black shadow-lg shadow-amber-500/20'
                        : 'bg-slate-800 text-slate-500 opacity-60'
                    }`}
                  >
                    {sk.level >= sk.maxLevel ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" /> Maksimal Daraja
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3.5 h-3.5" /> Rivojlantirish ({sk.xpRequired} XP)
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. ACHIEVEMENTS SHOWCASE */}
      {activeTab === 'achievements' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {achievements.map((ach) => (
            <div
              key={ach.id}
              className={`p-5 rounded-2xl border transition shadow-lg relative overflow-hidden ${
                ach.isUnlocked
                  ? 'bg-slate-850 border-emerald-500/50'
                  : 'bg-slate-900/60 border-slate-800 opacity-60'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-3xl">{ach.icon}</span>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    ach.rarity === 'LEGENDARY'
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                      : ach.rarity === 'EPIC'
                      ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                      : 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                  }`}
                >
                  {ach.rarity}
                </span>
              </div>

              <h3 className="font-extrabold text-white text-sm mt-3">{ach.title}</h3>
              <p className="text-xs text-slate-400 mt-1">{ach.description}</p>

              <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
                <span className="text-emerald-400 font-bold">+{ach.xpValue} XP</span>
                {ach.isUnlocked ? (
                  <span className="text-emerald-400 font-bold flex items-center gap-1 text-[11px]">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Ochilgan ({ach.unlockedAt})
                  </span>
                ) : (
                  <span className="text-slate-500 flex items-center gap-1 text-[11px]">
                    <Lock className="w-3.5 h-3.5" /> Qulflangan
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
