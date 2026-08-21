import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Calendar, Clock, Moon, Sun, BookOpen, Gamepad2, ShieldAlert, Check, Save } from 'lucide-react';

export const ParentScheduleManager: React.FC = () => {
  const { activeChild, addAuditLog, addNotification } = useApp();

  const [schoolStart, setSchoolStart] = useState('08:00');
  const [schoolEnd, setSchoolEnd] = useState('13:30');
  const [homeworkStart, setHomeworkStart] = useState('14:30');
  const [homeworkEnd, setHomeworkEnd] = useState('17:00');
  const [bedtimeStart, setBedtimeStart] = useState('21:30');
  const [bedtimeEnd, setBedtimeEnd] = useState('07:00');
  const [weekendExtraGaming, setWeekendExtraGaming] = useState(30);

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSaveSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedSuccess(true);
    addAuditLog('SCHEDULE_UPDATED', `Haftalik dars va uyqu jadvallari yangilandi (${activeChild.name})`);
    addNotification('Jadval saqlandi', `Farzand uchun dars va uyqu me’yorlari yangilandi.`, 'SUCCESS');
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-[#0f172a]/70 backdrop-blur-xl border border-slate-800/80 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-black text-white">Jadval & Avtomatik Rejimlar</h1>
            <span className="px-2.5 py-0.5 rounded-full bg-blue-500/15 text-blue-300 text-xs font-bold border border-blue-500/30">
              {activeChild.name}
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Maktab vaqti, uy vazifalari va tungi uyqu uchun avtomatik ilovalar blokirovkasi
          </p>
        </div>

        {savedSuccess && (
          <div className="px-3.5 py-2 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold flex items-center gap-2">
            <Check className="w-4 h-4" />
            <span>Jadval muvaffaqiyatli saqlandi!</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSaveSchedule} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* School Hours */}
          <div className="p-6 rounded-3xl bg-[#0f172a]/60 backdrop-blur-xl border border-slate-800/80 shadow-2xl space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-white text-base">Maktab Vaqti</h3>
                <span className="text-[11px] text-slate-400">Faqat lug‘at va kalkulyator ochiq</span>
              </div>
            </div>

            <div className="space-y-3 text-xs pt-2">
              <div>
                <label className="text-slate-400 block mb-1">Boshlanish vaqti:</label>
                <input
                  type="time"
                  value={schoolStart}
                  onChange={(e) => setSchoolStart(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-mono"
                />
              </div>
              <div>
                <label className="text-slate-400 block mb-1">Tugash vaqti:</label>
                <input
                  type="time"
                  value={schoolEnd}
                  onChange={(e) => setSchoolEnd(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-mono"
                />
              </div>
            </div>
          </div>

          {/* Homework & Lessons */}
          <div className="p-6 rounded-3xl bg-[#0f172a]/60 backdrop-blur-xl border border-slate-800/80 shadow-2xl space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                <Sun className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-white text-base">Uy Vazifasi & Darslar</h3>
                <span className="text-[11px] text-slate-400">Yosh Avlod va ta’lim ilovalari faol</span>
              </div>
            </div>

            <div className="space-y-3 text-xs pt-2">
              <div>
                <label className="text-slate-400 block mb-1">Boshlanish vaqti:</label>
                <input
                  type="time"
                  value={homeworkStart}
                  onChange={(e) => setHomeworkStart(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-mono"
                />
              </div>
              <div>
                <label className="text-slate-400 block mb-1">Tugash vaqti:</label>
                <input
                  type="time"
                  value={homeworkEnd}
                  onChange={(e) => setHomeworkEnd(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-mono"
                />
              </div>
            </div>
          </div>

          {/* Bedtime & Night Lock */}
          <div className="p-6 rounded-3xl bg-[#0f172a]/60 backdrop-blur-xl border border-slate-800/80 shadow-2xl space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-purple-500/10 border border-purple-500/20 text-purple-400">
                <Moon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-white text-base">Tungi Uyqu Rejimi</h3>
                <span className="text-[11px] text-slate-400">To‘liq ekran blokirovkasi</span>
              </div>
            </div>

            <div className="space-y-3 text-xs pt-2">
              <div>
                <label className="text-slate-400 block mb-1">Uyqu boshlanishi:</label>
                <input
                  type="time"
                  value={bedtimeStart}
                  onChange={(e) => setBedtimeStart(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-mono"
                />
              </div>
              <div>
                <label className="text-slate-400 block mb-1">Uyg‘onish vaqti:</label>
                <input
                  type="time"
                  value={bedtimeEnd}
                  onChange={(e) => setBedtimeEnd(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-mono"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="px-6 py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-extrabold text-xs transition shadow-lg shadow-blue-500/25 flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>Jadvalni Saqlash va Qurilmalarga Sinxronlash</span>
          </button>
        </div>
      </form>
    </div>
  );
};
