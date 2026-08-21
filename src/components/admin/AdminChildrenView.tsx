import React, { useState } from 'react';
import { INITIAL_CHILDREN } from '../../data/mockData';
import { Trophy, Gamepad2, BookOpen, Smartphone, Search } from 'lucide-react';

export const AdminChildrenView: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const children = INITIAL_CHILDREN;

  const filtered = children.filter(
    (c) =>
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.levelTitle.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto">
      <div className="p-6 rounded-3xl bg-[#0f172a]/70 backdrop-blur-xl border border-purple-500/20 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-black text-white">Farzandlar Reestri (Children Registry)</h1>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30">
              {children.length} nafar bola
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Bolalarning yoshi, sinfi, joriy darajalari, to‘plagan XP ballari va kunlik o‘yin/ta’lim nisbati
          </p>
        </div>
      </div>

      <div className="p-4 rounded-2xl bg-[#0f172a]/60 backdrop-blur-xl border border-slate-800 flex gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Farzand ismi yoki unvoni bo‘yicha izlash..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
          />
        </div>
      </div>

      <div className="p-6 rounded-3xl bg-[#0f172a]/60 backdrop-blur-xl border border-slate-800/80 shadow-2xl overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400 font-bold">
              <th className="pb-3">Farzand</th>
              <th className="pb-3">Oila ID</th>
              <th className="pb-3">Daraja & Unvon</th>
              <th className="pb-3">Bugungi O‘yin</th>
              <th className="pb-3">Bugungi Ta’lim</th>
              <th className="pb-3 text-center">Qurilmalar</th>
              <th className="pb-3 text-right">Rejim</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-850">
            {filtered.map((c) => (
              <tr key={c.id} className="hover:bg-slate-850/40 transition">
                <td className="py-3.5 flex items-center gap-3">
                  <span className="text-2xl">{c.avatar}</span>
                  <div>
                    <div className="font-bold text-white text-sm">{c.name}</div>
                    <div className="text-[11px] text-slate-400">
                      {c.age} yosh • {c.grade}-sinf
                    </div>
                  </div>
                </td>
                <td className="py-3.5 font-mono text-purple-300 font-bold">{c.familyId}</td>
                <td className="py-3.5">
                  <span className="font-mono text-cyan-300 font-bold">Lvl {c.currentLevel}</span>
                  <div className="text-[11px] text-slate-400">{c.levelTitle}</div>
                </td>
                <td className="py-3.5 font-mono text-amber-400 font-bold">
                  {c.todayStats.gamingMinutes} daqiqa
                </td>
                <td className="py-3.5 font-mono text-cyan-300 font-bold">
                  {c.todayStats.learningMinutes} daqiqa
                </td>
                <td className="py-3.5 text-center font-bold text-slate-200">
                  {c.pairedDevicesCount} ta
                </td>
                <td className="py-3.5 text-right">
                  <span className="px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/20 text-[10px] font-bold">
                    {c.activeMode}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
