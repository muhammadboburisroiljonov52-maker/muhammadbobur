import React, { useState } from 'react';
import { EDUCATION_SUBJECTS } from '../../data/mockData';
import { SubjectModule } from '../../types';
import {
  BookOpen,
  Plus,
  Sparkles,
  CheckCircle2,
  Trash2,
  Edit2,
} from 'lucide-react';

export const EducationManager: React.FC = () => {
  const [subjects, setSubjects] = useState<SubjectModule[]>(EDUCATION_SUBJECTS);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<'TECH' | 'STEM' | 'HUMANITIES' | 'FINANCE'>('TECH');
  const [newIcon, setNewIcon] = useState('🎓');
  const [newDesc, setNewDesc] = useState('');

  const handleAddSubject = () => {
    if (!newTitle.trim()) return;
    const newSub: SubjectModule = {
      id: `sub_${Date.now()}`,
      title: newTitle,
      slug: newTitle.toLowerCase().replace(/\s+/g, '-'),
      category: newCategory,
      icon: newIcon,
      color: 'from-emerald-500 to-cyan-500',
      description: newDesc || 'Yangi o‘quv kursi',
      lessonCount: 10,
      xpRewardTotal: 500,
      difficulty: 'O‘rta',
    };
    setSubjects([...subjects, newSub]);
    setShowAddModal(false);
    setNewTitle('');
    setNewDesc('');
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-6xl mx-auto">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-black text-white">Ta’lim Dasturi & Fanlar Moderatsiyasi</h1>
            <p className="text-xs text-slate-400">
              Mavjud 12 ta fan dasturini kengaytirish, yangi darslar va XP ballarini sozlash
            </p>
          </div>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs transition flex items-center gap-1.5 shadow-lg shadow-emerald-500/20"
        >
          <Plus className="w-4 h-4" />
          <span>Yangi Fan Qo‘shish</span>
        </button>
      </div>

      {/* Subjects Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {subjects.map((sub) => (
          <div key={sub.id} className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-3xl p-2 rounded-xl bg-slate-850">{sub.icon}</span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-800 text-emerald-400 border border-slate-750">
                {sub.category}
              </span>
            </div>

            <div>
              <h3 className="text-sm font-bold text-white">{sub.title}</h3>
              <p className="text-xs text-slate-400 mt-1 line-clamp-2">{sub.description}</p>
            </div>

            <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
              <span>{sub.lessonCount} ta dars</span>
              <span className="text-emerald-400 font-bold">+{sub.xpRewardTotal} XP</span>
            </div>
          </div>
        ))}
      </div>

      {/* Add Subject Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-3xl p-6 space-y-4">
            <h3 className="text-lg font-black text-white">Yangi Fan Moduli Qo‘shish</h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="text-slate-400 block mb-1 font-bold">Fan Nomi:</label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Masalan: Kvant Dasturlash"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-850 border border-slate-750 text-white"
                />
              </div>

              <div>
                <label className="text-slate-400 block mb-1 font-bold">Kategoriya:</label>
                <select
                  value={newCategory}
                  onChange={(e: any) => setNewCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-850 border border-slate-750 text-white font-bold"
                >
                  <option value="TECH">IT & Dasturlash</option>
                  <option value="STEM">STEM</option>
                  <option value="HUMANITIES">Tillar & Gumanitar</option>
                  <option value="FINANCE">Moliya & Biznes</option>
                </select>
              </div>

              <div>
                <label className="text-slate-400 block mb-1 font-bold">Belgi (Emoji):</label>
                <input
                  type="text"
                  value={newIcon}
                  onChange={(e) => setNewIcon(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-850 border border-slate-750 text-white"
                />
              </div>

              <div>
                <label className="text-slate-400 block mb-1 font-bold">Tavsifi:</label>
                <textarea
                  rows={2}
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Kurs haqida qisqacha..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-850 border border-slate-750 text-white resize-none"
                />
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                onClick={() => setShowAddModal(false)}
                className="flex-1 py-2.5 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold"
              >
                Bekor qilish
              </button>
              <button
                onClick={handleAddSubject}
                className="flex-1 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs"
              >
                Qo‘shish ✅
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
