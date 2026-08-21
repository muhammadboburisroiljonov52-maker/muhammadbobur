import React, { useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { api } from '../../services/api';
import {
  BrainCircuit,
  Users,
  Clock,
  BookOpen,
  ShieldAlert,
  Server,
  Zap,
  ChevronRight,
  TrendingUp,
  Activity,
  Globe,
  Award,
} from 'lucide-react';

export const AdminDashboard: React.FC<{ onNavigate: (tab: string) => void }> = ({ onNavigate }) => {
  const { auditLogs } = useApp();
  const [stats, setStats] = useState({
    totalFamilies: 14820,
    totalSavedHours: 184200,
    totalLessons: 392400,
    totalAiSessions: 88900
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.admin.getStats();
        if (response.success && response.data) {
          setStats(response.data);
        }
      } catch (err) {
        console.error('Failed to fetch admin stats:', err);
      }
    };
    fetchStats();
  }, []);

  const platformStats = [
    { title: 'JAMI RO‘YXATDAN O‘TGAN OILALAR', value: `${stats.totalFamilies.toLocaleString()}+`, change: '+18.4%', icon: Users, color: 'text-blue-400' },
    { title: 'TEJALGAN O‘YIN VAQTI', value: `${stats.totalSavedHours.toLocaleString()}+ soat`, change: '+24.1%', icon: Clock, color: 'text-emerald-400' },
    { title: 'BAJARILGAN TA’LIM DARSLARI', value: `${stats.totalLessons.toLocaleString()}+`, change: '+31.0%', icon: BookOpen, color: 'text-purple-400' },
    { title: 'AI MENTOR SEANSIYALARI', value: `${stats.totalAiSessions.toLocaleString()}+`, change: '+45.2%', icon: BrainCircuit, color: 'text-cyan-400' },
  ];

  const regionalData = [
    { region: 'Toshkent shahri & viloyati', users: '6,450 oila', savedHours: '78,000 soat' },
    { region: 'Samarqand viloyati', users: '2,210 oila', savedHours: '29,400 soat' },
    { region: 'Farg‘ona vodiysi', users: '3,840 oila', savedHours: '48,100 soat' },
    { region: 'Buxoro & Navoiy', users: '1,320 oila', savedHours: '16,200 soat' },
    { region: 'Qoraqalpog‘iston & Xorazm', users: '1,000 oila', savedHours: '12,500 soat' },
  ];

  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-black text-white">YOSH AVLOD Boshqaruv Paneli (Admin)</h1>
            <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 text-xs font-bold border border-purple-500/30">
              Milliy Ekosistema
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Respublika bo‘yicha raqamli salomatlik, ta’lim samaradorligi va xavfsizlik statistikasi
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
            <Server className="w-4 h-4" /> Serverlar: 100% Barqaror (0.02s)
          </span>
        </div>
      </div>

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {platformStats.map((st, i) => {
          const Icon = st.icon;
          return (
            <div key={i} className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-extrabold text-slate-400">{st.title}</span>
                <Icon className={`w-5 h-5 ${st.color}`} />
              </div>
              <div className="text-2xl font-black text-white">{st.value}</div>
              <div className="flex items-center gap-1 text-[11px] text-emerald-400 font-bold">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>{st.change} o‘tgan oyga nisbatan</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Regional Stats & Navigation */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Regional table */}
        <div className="lg:col-span-2 p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-cyan-400" />
              <h3 className="font-extrabold text-white text-base">Hududlar bo‘yicha qamrov</h3>
            </div>
            <span className="text-xs text-slate-400">O‘zbekiston Respublikasi</span>
          </div>

          <div className="space-y-3">
            {regionalData.map((reg, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-2xl bg-slate-850 border border-slate-800 flex items-center justify-between text-xs"
              >
                <div>
                  <h4 className="font-bold text-white">{reg.region}</h4>
                  <span className="text-slate-400 text-[11px]">{reg.users}</span>
                </div>
                <span className="font-extrabold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/20">
                  {reg.savedHours} tejalgan
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Management Links */}
        <div className="space-y-4">
          <div
            onClick={() => onNavigate('users')}
            className="p-5 rounded-2xl bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-purple-500/50 cursor-pointer transition shadow-lg group"
          >
            <div className="flex items-center justify-between">
              <span className="font-extrabold text-white text-sm group-hover:text-purple-400 transition">
                Foydalanuvchilar Boshqaruvi
              </span>
              <ChevronRight className="w-4 h-4 text-slate-500 group-hover:translate-x-1 transition" />
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Ota-onalar, bolalar, ustozlar va mentorlar hisoblari.
            </p>
          </div>

          <div
            onClick={() => onNavigate('curriculum')}
            className="p-5 rounded-2xl bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-emerald-500/50 cursor-pointer transition shadow-lg group"
          >
            <div className="flex items-center justify-between">
              <span className="font-extrabold text-white text-sm group-hover:text-emerald-400 transition">
                Ta’lim Dasturi & Darslar
              </span>
              <ChevronRight className="w-4 h-4 text-slate-500 group-hover:translate-x-1 transition" />
            </div>
            <p className="text-xs text-slate-400 mt-1">
              12 ta fan modullari, testlar, fleshkartalar va XP qiymatlari.
            </p>
          </div>

          <div
            onClick={() => onNavigate('logs')}
            className="p-5 rounded-2xl bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-cyan-500/50 cursor-pointer transition shadow-lg group"
          >
            <div className="flex items-center justify-between">
              <span className="font-extrabold text-white text-sm group-hover:text-cyan-400 transition">
                Audit & Xavfsizlik Jurnali
              </span>
              <ChevronRight className="w-4 h-4 text-slate-500 group-hover:translate-x-1 transition" />
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Tizim voqealari, qoida buzilishlari va himoya signallari.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
