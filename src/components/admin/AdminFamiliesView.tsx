import React, { useState } from 'react';
import { INITIAL_FAMILIES } from '../../data/mockData';
import { Home, Users, Crown, KeyRound, Search } from 'lucide-react';

export const AdminFamiliesView: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const families = INITIAL_FAMILIES;

  const filtered = families.filter((f) =>
    f.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto">
      <div className="p-6 rounded-3xl bg-[#0f172a]/70 backdrop-blur-xl border border-purple-500/20 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-black text-white">Oilaviy Guruhlar Boshqaruvi</h1>
            <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 text-xs font-bold border border-purple-500/30">
              {families.length} ta guruh
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Oilalarning ota-onalar va farzandlar tarkibi, xavfsizlik PIN-kodi va obuna darajasi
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
            placeholder="Oila nomi bo‘yicha izlash..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((fam) => (
          <div
            key={fam.id}
            className="p-6 rounded-3xl bg-[#0f172a]/60 backdrop-blur-xl border border-slate-800/80 shadow-2xl space-y-4"
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-extrabold text-white text-base">{fam.name}</h3>
                <span className="text-xs font-mono text-purple-400">ID: {fam.id}</span>
              </div>
              <span className="px-2.5 py-1 rounded-xl text-[10px] font-bold bg-amber-500/10 border border-amber-500/20 text-amber-300 flex items-center gap-1">
                <Crown className="w-3.5 h-3.5" />
                <span>{fam.subscriptionPlan}</span>
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-3 rounded-xl bg-slate-850/60 border border-slate-800">
                <span className="text-slate-400 block text-[10px]">Ota-onalar:</span>
                <span className="font-bold text-white">{fam.parentIds.length} nafar</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-850/60 border border-slate-800">
                <span className="text-slate-400 block text-[10px]">Bolalar:</span>
                <span className="font-bold text-cyan-300">{fam.childIds.length} nafar</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-800">
              <span className="text-slate-400">Yaratilgan: {fam.createdAt.slice(0, 10)}</span>
              <span className="font-mono text-slate-500 text-[11px]">PIN: ****</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
