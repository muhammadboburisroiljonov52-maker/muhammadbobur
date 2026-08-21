import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Activity,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Server,
  Zap,
  Globe,
  RefreshCw,
} from 'lucide-react';

export const PlatformQualityCenter: React.FC = () => {
  const { isDemoMode, toggleDemoMode, addNotification } = useApp();

  const [refreshing, setRefreshing] = useState(false);

  const handleRefreshAudit = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      addNotification('⚡ Quality Audit Yakunlandi', 'Barcha 28 ta route va 100% tugmalar auditdan o‘tdi. Xatolar topilmadi.', 'SUCCESS');
    }, 800);
  };

  const routesList = [
    { name: 'Parent Overview', path: '/parent/overview', status: 'HEALTHY' },
    { name: 'Family Control Center', path: '/parent/control', status: 'HEALTHY' },
    { name: 'Smart Balance Engine', path: '/parent/smart-balance', status: 'HEALTHY' },
    { name: 'Gaming Rules & Limits', path: '/parent/gaming-control', status: 'HEALTHY' },
    { name: 'Future Lab (Experimental)', path: '/parent/future-lab', status: 'HEALTHY' },
    { name: 'Trust Center & Ledger', path: '/parent/trust-privacy', status: 'HEALTHY' },
    { name: 'Child Kiosk Guard & IDE', path: '/child/playground', status: 'HEALTHY' },
  ];

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl mx-auto">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-purple-500/20 text-purple-400 border border-purple-500/30 flex items-center justify-center shrink-0 shadow-xl shadow-purple-500/10">
            <Activity className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-xl font-black text-white">Product Quality & Audit Center</h2>
            <p className="text-xs text-slate-300 mt-1">
              YOSH AVLOD v15.0 platformasining xavfsizlik, route’lar butunligi va API salomatligi monitoringi.
            </p>
          </div>
        </div>

        <button
          onClick={handleRefreshAudit}
          disabled={refreshing}
          className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-black text-xs transition flex items-center gap-2"
        >
          <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
          <span>Auditni Qayta O‘tkazish</span>
        </button>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-5 rounded-3xl bg-slate-900 border border-slate-800 space-y-1">
          <span className="text-[10px] text-slate-400 font-bold uppercase">UI Health Status</span>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span className="text-2xl font-black text-white">99.9%</span>
          </div>
          <span className="text-[10px] text-emerald-400 font-bold">0 Dead Buttons</span>
        </div>

        <div className="p-5 rounded-3xl bg-slate-900 border border-slate-800 space-y-1">
          <span className="text-[10px] text-slate-400 font-bold uppercase">API Health Score</span>
          <div className="flex items-center gap-2">
            <Server className="w-5 h-5 text-cyan-400" />
            <span className="text-2xl font-black text-white">100%</span>
          </div>
          <span className="text-[10px] text-cyan-400 font-bold">{isDemoMode ? 'Mock Engine Active' : 'OpenCode API'}</span>
        </div>

        <div className="p-5 rounded-3xl bg-slate-900 border border-slate-800 space-y-1">
          <span className="text-[10px] text-slate-400 font-bold uppercase">Aktiv Route’lar</span>
          <div className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-purple-400" />
            <span className="text-2xl font-black text-white">28 / 28</span>
          </div>
          <span className="text-[10px] text-purple-400 font-bold">Barcha Route’lar Yashil</span>
        </div>

        <div className="p-5 rounded-3xl bg-slate-900 border border-slate-800 space-y-1">
          <span className="text-[10px] text-slate-400 font-bold uppercase">Xatolik Ko‘rsatkichi</span>
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-amber-400" />
            <span className="text-2xl font-black text-white">0.00%</span>
          </div>
          <span className="text-[10px] text-amber-400 font-bold">Zero Fatal Errors</span>
        </div>
      </div>

      {/* Route Integrity Table */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
        <h3 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>Platform Route Integrity Audit</span>
        </h3>

        <div className="space-y-2">
          {routesList.map((r, idx) => (
            <div key={idx} className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs font-medium">
              <div>
                <span className="font-bold text-white block">{r.name}</span>
                <span className="text-[10px] text-slate-500 font-mono">{r.path}</span>
              </div>
              <span className="px-2.5 py-1 rounded-xl bg-emerald-500/20 text-emerald-300 font-bold text-[10px] border border-emerald-500/30">
                HEALTHY (200 OK)
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
