import React, { useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { api } from '../../services/api';
import { INITIAL_USERS, INITIAL_ADMIN_USERS } from '../../data/mockData';
import { User, AdminRole } from '../../types';
import {
  Users,
  Search,
  Filter,
  Shield,
  UserCheck,
  UserX,
  Plus,
  KeyRound,
  MoreVertical,
  CheckCircle,
} from 'lucide-react';

export const AdminUserManager: React.FC = () => {
  const { addAuditLog, addNotification } = useApp();
  const [users, setUsers] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await api.admin.getUsers();
        if (response.success && response.data) {
          // Merge API users with fallback data structure expected by UI
          const mappedUsers = response.data.map(u => ({
            id: u.id,
            email: u.email,
            fullName: u.name,
            role: u.role,
            createdAt: u.joinedAt,
            status: u.status,
            familyId: u.id // Placeholder mapping
          }));
          setUsers(mappedUsers);
        }
      } catch (err) {
        console.error('Failed to fetch admin users:', err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('ALL');

  const handleToggleBlock = async (id: string, name: string) => {
    const targetUser = users.find(u => u.id === id);
    if (!targetUser) return;
    
    const nextStatus = targetUser.status === 'BLOCKED' ? 'ACTIVE' : 'BLOCKED';
    
    // Optimistic UI update
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id === id) {
          addAuditLog('USER_STATUS_TOGGLE', `Foydalanuvchi ${name} (${id}) statusi: ${nextStatus}`);
          addNotification('Foydalanuvchi statusi o‘zgartirildi', `${name} holati: ${nextStatus}`, 'INFO');
          return { ...u, status: nextStatus };
        }
        return u;
      })
    );
    
    // API Call
    try {
      await api.admin.updateUserStatus(id, nextStatus);
    } catch (err) {
      console.error('Update status failed:', err);
      // Rollback (simplified)
      setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, status: targetUser.status } : u)));
    }
  };

  const filteredUsers = users.filter((u) => {
    const matchesSearch =
      u.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'ALL' || u.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-[#0f172a]/70 backdrop-blur-xl border border-purple-500/20 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-black text-white">Foydalanuvchilar & RBAC Huquqlar Boshqaruvi</h1>
            <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 text-xs font-bold border border-purple-500/30">
              {users.length} ta hisob
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Super Admin, Moderator, Analyst, Support, Ota-onalar va Bolalar profillarini boshqarish
          </p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="p-4 rounded-2xl bg-[#0f172a]/60 backdrop-blur-xl border border-slate-800 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Ism yoki email bo‘yicha qidirish..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-400 shrink-0" />
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
          >
            <option value="ALL">Barcha Rollar</option>
            <option value="SUPER_ADMIN">Super Admin</option>
            <option value="MODERATOR">Moderator</option>
            <option value="ANALYST">Analyst</option>
            <option value="SUPPORT">Support</option>
            <option value="PARENT">Ota-ona (Parent)</option>
            <option value="CHILD">Bola (Child)</option>
          </select>
        </div>
      </div>

      {/* Users Table */}
      <div className="p-6 rounded-3xl bg-[#0f172a]/60 backdrop-blur-xl border border-slate-800/80 shadow-2xl overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400 font-bold">
              <th className="pb-3">Foydalanuvchi</th>
              <th className="pb-3">Roli (RBAC)</th>
              <th className="pb-3">Oila ID</th>
              <th className="pb-3">Ro‘yxatdan o‘tgan</th>
              <th className="pb-3 text-center">Holat</th>
              <th className="pb-3 text-right">Harakat</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-850">
            {filteredUsers.map((u) => {
              const isBlocked = u.status === 'BLOCKED';
              return (
                <tr key={u.id} className="hover:bg-slate-850/40 transition">
                  <td className="py-3.5">
                    <div className="font-bold text-white text-sm">{u.fullName}</div>
                    <div className="text-[11px] text-slate-400 font-mono">{u.email}</div>
                  </td>
                  <td className="py-3.5">
                    <span
                      className={`px-2.5 py-1 rounded-xl text-[10px] font-black tracking-wider ${
                        u.role === 'SUPER_ADMIN'
                          ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
                          : u.role === 'PARENT'
                          ? 'bg-blue-500/20 text-blue-300 border border-blue-500/40'
                          : u.role === 'CHILD'
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                          : 'bg-slate-800 text-slate-300 border border-slate-700'
                      }`}
                    >
                      {u.role}
                    </span>
                  </td>
                  <td className="py-3.5 font-mono text-slate-400">{u.familyId || '—'}</td>
                  <td className="py-3.5 text-slate-400 font-mono text-[11px]">
                    {u.createdAt?.slice(0, 10) || '2026-01-15'}
                  </td>
                  <td className="py-3.5 text-center">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        isBlocked
                          ? 'bg-rose-500/10 text-rose-400 border border-rose-500/30'
                          : 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30'
                      }`}
                    >
                      {isBlocked ? 'Bloklangan' : 'Faol'}
                    </span>
                  </td>
                  <td className="py-3.5 text-right">
                    <button
                      onClick={() => handleToggleBlock(u.id, u.fullName)}
                      className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition ${
                        isBlocked
                          ? 'bg-emerald-600/30 text-emerald-300 hover:bg-emerald-600/50'
                          : 'bg-slate-800 hover:bg-rose-950/60 text-slate-300 hover:text-rose-300'
                      }`}
                    >
                      {isBlocked ? 'Blokdan chiqarish' : 'Bloklash'}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
