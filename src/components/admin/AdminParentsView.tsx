import React, { useState } from 'react';
import { INITIAL_USERS } from '../../data/mockData';
import { Users, Phone, Mail, Crown, Shield, Search } from 'lucide-react';

export const AdminParentsView: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const parents = [
    { id: 'parent_1', name: 'Anvar Ismoilov', email: 'anvar.ota@gmail.com', phone: '+998 90 123-45-67', familyId: 'fam_1', childrenCount: 3, plan: 'FAMILY_PRO', status: 'ACTIVE', joined: '2026-01-10' },
    { id: 'parent_2', name: 'Nodirbek Rahimov', email: 'nodir.ota@mail.ru', phone: '+998 91 987-65-43', familyId: 'fam_2', childrenCount: 1, plan: 'FREE', status: 'ACTIVE', joined: '2026-01-22' },
    { id: 'parent_3', name: 'Shoira Karimova', email: 'shoira.ona@gmail.com', phone: '+998 93 456-78-90', familyId: 'fam_3', childrenCount: 2, plan: 'FAMILY_PRO', status: 'ACTIVE', joined: '2026-02-01' },
    { id: 'parent_4', name: 'Bobur Mirzayev', email: 'bobur.ota@uzbekistan.uz', phone: '+998 94 111-22-33', familyId: 'fam_4', childrenCount: 2, plan: 'PREMIUM', status: 'ACTIVE', joined: '2026-02-08' },
  ];

  const filtered = parents.filter(
    (p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto">
      <div className="p-6 rounded-3xl bg-[#0f172a]/70 backdrop-blur-xl border border-purple-500/20 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-black text-white">Ota-onalar Reestri (Parents Directory)</h1>
            <span className="px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold border border-blue-500/30">
              {parents.length} ta ota-ona hisobi
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Platformadagi barcha ro‘yxatdan o‘tgan ota-onalar, ularning bog‘langan oilalari va farzandlari
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="p-4 rounded-2xl bg-[#0f172a]/60 backdrop-blur-xl border border-slate-800 flex gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Ota-ona ismi yoki email bo‘yicha izlash..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
          />
        </div>
      </div>

      {/* Table */}
      <div className="p-6 rounded-3xl bg-[#0f172a]/60 backdrop-blur-xl border border-slate-800/80 shadow-2xl overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400 font-bold">
              <th className="pb-3">Ota-ona</th>
              <th className="pb-3">Telefon</th>
              <th className="pb-3">Oila ID</th>
              <th className="pb-3 text-center">Farzandlar</th>
              <th className="pb-3">Obuna</th>
              <th className="pb-3 text-right">Qo‘shilgan sana</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-850">
            {filtered.map((p) => (
              <tr key={p.id} className="hover:bg-slate-850/40 transition">
                <td className="py-3.5">
                  <div className="font-bold text-white text-sm">{p.name}</div>
                  <div className="text-[11px] text-slate-400 font-mono">{p.email}</div>
                </td>
                <td className="py-3.5 font-mono text-slate-300">{p.phone}</td>
                <td className="py-3.5 font-mono text-purple-300 font-bold">{p.familyId}</td>
                <td className="py-3.5 text-center font-bold text-cyan-300">{p.childrenCount} nafar</td>
                <td className="py-3.5">
                  <span className="px-2.5 py-1 rounded-xl text-[10px] font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30 flex items-center gap-1 w-fit">
                    <Crown className="w-3 h-3" />
                    <span>{p.plan}</span>
                  </span>
                </td>
                <td className="py-3.5 text-right font-mono text-slate-400 text-[11px]">{p.joined}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
