import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  History,
  Download,
  Trash2,
  RefreshCw,
  Search,
  Filter,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Clock,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { AppEventRecord } from '../../types';

export const ParentAppHistory: React.FC = () => {
  const { activeChild } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('ALL');

  const historyEvents: AppEventRecord[] = [
    {
      id: 'h_1',
      childId: activeChild.id,
      appName: 'Python Learning Pro',
      appIcon: '🐍',
      category: 'PROGRAMMING',
      packageName: 'com.yoshavlod.python',
      eventType: 'APP_INSTALLED',
      timestamp: 'Bugun • 09:12',
      source: 'Google Play Store',
      riskLevel: 'LOW',
      aiClassification: 'Educational / Coding application',
      status: 'NEW',
    },
    {
      id: 'h_2',
      childId: activeChild.id,
      appName: 'Minecraft: Education Edition',
      appIcon: '🧱',
      category: 'GAME',
      packageName: 'com.mojang.minecraftedu',
      eventType: 'APP_INSTALLED',
      timestamp: 'Bugun • 08:42',
      source: 'Google Play Store',
      riskLevel: 'LOW',
      aiClassification: 'Educational gaming & spatial logic',
      status: 'INSTALLED',
    },
    {
      id: 'h_3',
      childId: activeChild.id,
      appName: 'Discord',
      appIcon: '💬',
      category: 'COMMUNICATION',
      packageName: 'com.discord',
      eventType: 'APP_REINSTALLED',
      timestamp: 'Kecha • 19:20',
      source: 'Google Play Store',
      riskLevel: 'MEDIUM',
      aiClassification: 'Chat & communication platform. Monitor usage duration.',
      status: 'REINSTALLED',
    },
    {
      id: 'h_4',
      childId: activeChild.id,
      appName: 'Old Offline Game XYZ',
      appIcon: '🎮',
      category: 'GAME',
      packageName: 'com.old.gamexyz',
      eventType: 'APP_REMOVED',
      timestamp: 'Kecha • 18:03',
      source: 'User Uninstall',
      riskLevel: 'LOW',
      aiClassification: 'Removed by user',
      status: 'REMOVED',
    },
    {
      id: 'h_5',
      childId: activeChild.id,
      appName: 'Duolingo',
      appIcon: '🦉',
      category: 'EDUCATION',
      packageName: 'com.duolingo',
      eventType: 'APP_INSTALLED',
      timestamp: '17 Avgust • 14:15',
      source: 'Google Play Store',
      riskLevel: 'LOW',
      aiClassification: 'Language learning platform',
      status: 'INSTALLED',
    },
  ];

  const filteredEvents = historyEvents.filter((ev) => {
    const matchesSearch = ev.appName.toLowerCase().includes(searchQuery.toLowerCase()) || ev.packageName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterType === 'ALL' || ev.eventType === filterType;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-[#0f172a]/70 backdrop-blur-xl border border-slate-800/80 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/20">
              <History className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-black text-white">App Installation History & Timeline</h1>
              <p className="text-xs text-slate-400 mt-1">
                {activeChild.name} qurilmasida o‘rnatilgan, o‘chirilgan va qayta o‘rnatilgan barcha ilovalar xronologiyasi.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs font-bold">
            Companion Agent Connected
          </span>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="p-4 rounded-3xl bg-[#0f172a]/60 backdrop-blur-xl border border-slate-800/80 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Ilova nomi yoki paket bo'yicha qidirish..."
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-slate-900 border border-slate-800 focus:border-blue-500 text-white text-xs placeholder:text-slate-500 transition"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto">
          {['ALL', 'APP_INSTALLED', 'APP_REMOVED', 'APP_REINSTALLED'].map((type) => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition ${
                filterType === type
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {type === 'ALL' ? 'Barcha Hodisalar' : type === 'APP_INSTALLED' ? 'O‘rnatilgan' : type === 'APP_REMOVED' ? 'O‘chirilgan' : 'Qayta O‘rnatilgan'}
            </button>
          ))}
        </div>
      </div>

      {/* Timeline List */}
      <div className="p-6 rounded-3xl bg-[#0f172a]/60 backdrop-blur-xl border border-slate-800/80 shadow-2xl space-y-4">
        <div className="relative pl-6 border-l-2 border-slate-800 space-y-6">
          {filteredEvents.map((ev) => (
            <div key={ev.id} className="relative group">
              {/* Timeline Node Dot */}
              <div className={`absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-2 bg-slate-950 ${
                ev.eventType === 'APP_INSTALLED' ? 'border-emerald-500 text-emerald-400' :
                ev.eventType === 'APP_REMOVED' ? 'border-rose-500 text-rose-400' :
                'border-amber-500 text-amber-400'
              }`} />

              <div className="p-5 rounded-3xl bg-slate-900/80 border border-slate-800/80 hover:border-slate-700 transition space-y-3 shadow-lg">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center text-xl shadow">
                      {ev.appIcon || '📱'}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-black text-white">{ev.appName}</h4>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                          ev.eventType === 'APP_INSTALLED' ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30' :
                          ev.eventType === 'APP_REMOVED' ? 'bg-rose-500/15 text-rose-300 border border-rose-500/30' :
                          'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                        }`}>
                          {ev.eventType.replace('APP_', '')}
                        </span>
                      </div>
                      <div className="text-xs text-slate-400 font-mono mt-0.5">
                        {ev.packageName} • {ev.source}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-xs text-slate-400 font-bold bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800">
                      {ev.timestamp}
                    </span>
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-slate-950/60 border border-slate-800/60 text-xs text-slate-300 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-blue-400 mr-2">AI Xavfsizlik Tahlili:</span>
                    <span>{ev.aiClassification}</span>
                  </div>
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-xl border ${
                    ev.riskLevel === 'LOW' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' :
                    ev.riskLevel === 'MEDIUM' ? 'bg-amber-500/10 text-amber-400 border-amber-500/30' :
                    'bg-rose-500/10 text-rose-400 border-rose-500/30'
                  }`}>
                    Risk: {ev.riskLevel}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
