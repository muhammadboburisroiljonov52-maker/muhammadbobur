import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Compass,
  Star,
  Award,
  Sparkles,
  Zap,
  Code,
  Calculator,
  Globe,
  FlaskConical,
  BookOpen,
  Palette,
  MessageCircle,
  TrendingUp,
  BrainCircuit,
  Lightbulb,
} from 'lucide-react';
import { SkillTreeItem } from '../../types';

export const FutureSelfSkillTree: React.FC = () => {
  const { addXP, addNotification, activeChild } = useApp();

  const [careerGoal, setCareerGoal] = useState('Dasturchi & AI Muhandis');

  const [skills, setSkills] = useState<SkillTreeItem[]>([
    {
      id: 's1',
      title: 'Programming & Logic',
      category: 'PROGRAMMING',
      level: 3,
      currentXP: 450,
      nextLevelXP: 600,
      icon: '💻',
      description: 'Python algoritmlari, funksiyalar va shartli operatorlar',
      unlocked: true,
    },
    {
      id: 's2',
      title: 'Mathematics & Problem Solving',
      category: 'MATH',
      level: 2,
      currentXP: 220,
      nextLevelXP: 400,
      icon: '📐',
      description: 'Mantiqiy masalalar, algebra va geometriya asoslari',
      unlocked: true,
    },
    {
      id: 's3',
      title: 'English & Global Communication',
      category: 'ENGLISH',
      level: 4,
      currentXP: 780,
      nextLevelXP: 900,
      icon: '🌐',
      description: 'CEFR B2 daraja so‘z boyligi va IELTS tinglab tushunish',
      unlocked: true,
    },
    {
      id: 's4',
      title: 'Artificial Intelligence & Prompt Eng.',
      category: 'AI',
      level: 2,
      currentXP: 180,
      nextLevelXP: 300,
      icon: '🧠',
      description: 'LLM neyron tarmoqlaridan unumli foydalanish va agentlar',
      unlocked: true,
    },
    {
      id: 's5',
      title: 'Creativity & UI Design',
      category: 'CREATIVITY',
      level: 1,
      currentXP: 90,
      nextLevelXP: 200,
      icon: '🎨',
      description: 'Raqamli san’at, Figma va vizual kompozitsiya',
      unlocked: true,
    },
    {
      id: 's6',
      title: 'Entrepreneurship & Startup Thinking',
      category: 'ENTREPRENEURSHIP',
      level: 2,
      currentXP: 250,
      nextLevelXP: 400,
      icon: '🚀',
      description: 'Moliyaviy savodxonlik va g‘oyalarni startapga aylantirish',
      unlocked: true,
    },
  ]);

  const handleTrainSkill = (id: string) => {
    setSkills((prev) =>
      prev.map((s) => {
        if (s.id === id) {
          const nextXP = s.currentXP + 50;
          let nextLevel = s.level;
          let maxXP = s.nextLevelXP;

          if (nextXP >= maxXP) {
            nextLevel += 1;
            maxXP = Math.round(maxXP * 1.5);
            addNotification('⭐ SKILL LEVEL UP!', `Tabriklaymiz! "${s.title}" skill darajangiz Level ${nextLevel} ga ko‘tarildi!`, 'SUCCESS');
          } else {
            addNotification('✨ Skill Mashqi Bajarildi', `"${s.title}" ga +50 XP qo‘shildi!`, 'SUCCESS');
          }
          addXP(50, `Skill oshirildi: ${s.title}`);
          return { ...s, currentXP: nextXP, level: nextLevel, nextLevelXP: maxXP };
        }
        return s;
      })
    );
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl mx-auto">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-purple-500/20 text-purple-400 border border-purple-500/30 flex items-center justify-center shrink-0 shadow-xl shadow-purple-500/10">
            <Compass className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-xl font-black text-white">Future Self & Skill Tree Engine</h2>
            <p className="text-xs text-slate-300 mt-1">
              {activeChild.name} ning kelajak mutaxassisligi va 10 yo‘nalish bo‘yicha rivojlanish daraxti.
            </p>
          </div>
        </div>

        {/* Selected Goal */}
        <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 flex items-center gap-3">
          <Star className="w-5 h-5 text-amber-400 fill-amber-400 shrink-0" />
          <div>
            <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">
              Tanlangan Kelajak Maqsadi
            </span>
            <span className="text-sm font-black text-white">{careerGoal}</span>
          </div>
        </div>
      </div>

      {/* Skill Tree Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {skills.map((s) => (
          <div
            key={s.id}
            className="p-5 rounded-3xl bg-slate-900 border border-slate-800 space-y-3 relative flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-2xl">{s.icon}</span>
                <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 font-extrabold text-[11px] border border-purple-500/30">
                  Level {s.level}
                </span>
              </div>
              <h3 className="text-sm font-black text-white">{s.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{s.description}</p>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-800">
              <div className="flex justify-between text-[10px] font-bold text-slate-400">
                <span>XP Jarayoni:</span>
                <span className="text-purple-300 font-mono font-bold">{s.currentXP} / {s.nextLevelXP} XP</span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-slate-950 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 transition-all duration-300"
                  style={{ width: `${Math.min(100, Math.round((s.currentXP / s.nextLevelXP) * 100))}%` }}
                />
              </div>

              <button
                onClick={() => handleTrainSkill(s.id)}
                className="w-full py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-purple-500 text-purple-300 font-extrabold text-xs transition flex items-center justify-center gap-1.5"
              >
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                <span>Skillni Oshirish (+50 XP)</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
