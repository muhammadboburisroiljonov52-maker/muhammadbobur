import React, { useState } from 'react';
import { User, UserRole } from '../../types';
import {
  Users,
  Search,
  Filter,
  Shield,
  Gamepad2,
  GraduationCap,
  UserCheck,
  CheckCircle2,
  Ban,
  MoreVertical,
} from 'lucide-react';

export const UserManagement: React.FC = () => {
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('ALL');

  const [usersList, setUsersList] = useState([
    { id: 'u_1', name: 'Jasur Ismoilov (Ota)', email: 'jasur.parent@yoshavlod.uz', role: 'PARENT', status: 'ACTIVE', childrenCount: 3, joinedDate: '2026-01-15' },
    { id: 'u_2', name: 'Jasur Ismoilov (Kichik)', email: 'jasur.junior@yoshavlod.uz', role: 'CHILD', status: 'ACTIVE', level: 5, xp: 2450, joinedDate: '2026-01-16' },
    { id: 'u_3', name: 'Madina Ismoilova', email: 'madina@yoshavlod.uz', role: 'CHILD', status: 'ACTIVE', level: 3, xp: 1200, joinedDate: '2026-02-01' },
    { id: 'u_4', name: 'Azizbek Qodirov (IT Mentor)', email: 'azizbek.mentor@yoshavlod.uz', role: 'MENTOR', status: 'ACTIVE', menteesCount: 42, joinedDate: '2025-11-20' },
    { id: 'u_5', name: 'Nodira Salimova (Matematika Ustozi)', email: 'nodira.teacher@yoshavlod.uz', role: 'TEACHER', status: 'ACTIVE', studentsCount: 120, joinedDate: '2025-12-05' },
    { id: 'u_6', name: 'Tizim Administratori', email: 'admin@yoshavlod.uz', role: 'ADMIN', status: 'ACTIVE', joinedDate: '2025-01-01' },
  ]);

  const filtered = usersList.filter((u) => {
    const matchesSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    const matchesRole = roleFilter === 'ALL' || u.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const toggleUserStatus = (id: string) => {
    setUsersList(usersList.map(u => u.id === id ? { ...u, status: u.status === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE' } : u));
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-6xl mx-auto">
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-black text-white">Foydalanuvchilar Boshqaruvi</h1>
            <p className="text-xs text-slate-400">
              Platforma a’zolari, rollar, ta’lim darajalari va xavfsizlik holati
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Qidirish (ism, email)..."
              className="pl-9 pr-4 py-2 rounded-xl bg-slate-850 border border-slate-750 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>

          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="px-3 py-2 rounded-xl bg-slate-850 border border-slate-750 text-xs text-white font-bold"
          >
            <option value="ALL">Barcha Rollar</option>
            <option value="CHILD">Bola (O‘quvchi)</option>
            <option value="PARENT">Ota-Ona</option>
            <option value="MENTOR">IT Mentor</option>
            <option value="TEACHER">Ustoz</option>
            <option value="ADMIN">Admin</option>
          </select>
        </div>
      </div>

      {/* Users Table */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 overflow-x-auto shadow-xl">
        <table className="w-full text-left text-xs text-slate-300">
          <thead className="border-b border-slate-800 text-slate-400 font-bold uppercase text-[10px]">
            <tr>
              <th className="pb-3">Foydalanuvchi</th>
              <th className="pb-3">Rol</th>
              <th className="pb-3">Holat</th>
              <th className="pb-3">Statistika / Tafsilot</th>
              <th className="pb-3">Qo‘shilgan sana</th>
              <th className="pb-3 text-right">Amal</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {filtered.map((u) => (
              <tr key={u.id} className="hover:bg-slate-850/50 transition">
                <td className="py-3.5">
                  <span className="font-bold text-white block">{u.name}</span>
                  <span className="text-slate-400 text-[11px]">{u.email}</span>
                </td>
                <td className="py-3.5">
                  <span
                    className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold border ${
                      u.role === 'CHILD'
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                        : u.role === 'PARENT'
                        ? 'bg-blue-500/20 text-blue-300 border-blue-500/30'
                        : u.role === 'MENTOR'
                        ? 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                        : 'bg-purple-500/20 text-purple-300 border-purple-500/30'
                    }`}
                  >
                    {u.role}
                  </span>
                </td>
                <td className="py-3.5">
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      u.status === 'ACTIVE'
                        ? 'bg-emerald-500/10 text-emerald-400'
                        : 'bg-rose-500/10 text-rose-400'
                    }`}
                  >
                    {u.status === 'ACTIVE' ? 'Faol' : 'To‘xtatilgan'}
                  </span>
                </td>
                <td className="py-3.5 text-slate-400">
                  {u.role === 'CHILD' && `${u.xp} XP • ${u.level}-daraja`}
                  {u.role === 'PARENT' && `${u.childrenCount} ta farzand bog‘langan`}
                  {u.role === 'MENTOR' && `${u.menteesCount} ta o‘quvchi`}
                  {u.role === 'TEACHER' && `${u.studentsCount} ta o‘quvchi`}
                  {u.role === 'ADMIN' && 'To‘liq vakolat'}
                </td>
                <td className="py-3.5 text-slate-500">{u.joinedDate}</td>
                <td className="py-3.5 text-right">
                  <button
                    onClick={() => toggleUserStatus(u.id)}
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
                    title="Holatni o‘zgartirish"
                  >
                    {u.status === 'ACTIVE' ? <Ban className="w-3.5 h-3.5 text-rose-400" /> : <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
