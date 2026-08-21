import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  MapPin,
  ShieldCheck,
  Radio,
  Navigation,
  Compass,
  BatteryCharging,
  History,
  Smartphone,
  AlertTriangle,
  RefreshCw,
  CheckCircle2,
} from 'lucide-react';

export const ParentLocationTracker: React.FC = () => {
  const { activeChild, addNotification, addAuditLog } = useApp();
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handlePingDevice = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      addNotification(
        'GPS Ping Muvaffaqiyatli',
        `${activeChild.name} qurilmasi joylashuvi yangilandi: Toshkent, Yunusobod 4-mavze (Xavfsiz Hudud).`,
        'SUCCESS'
      );
      addAuditLog('PARENT_GPS_PING', `${activeChild.name} qurilmasiga masofaviy GPS ping yuborildi`, 'INFO');
    }, 1200);
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-6xl mx-auto">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-500 p-0.5 shadow-lg shadow-cyan-500/20 flex items-center justify-center">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
              <MapPin className="w-6 h-6 text-cyan-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-black text-white">Farzand Real-Vaqt GPS Monitoringi</h2>
              <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-bold border border-cyan-500/30">
                Live Geofence
              </span>
            </div>
            <p className="text-xs text-slate-400">
              {activeChild.name}ning aniq geografik joylashuvi, xavfsizlik zonalari va harakat tarixi.
            </p>
          </div>
        </div>

        <button
          onClick={handlePingDevice}
          disabled={isRefreshing}
          className="px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-extrabold text-xs transition shadow-lg shadow-cyan-600/30 flex items-center gap-2"
        >
          <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
          <span>{isRefreshing ? 'Ping Yuborilmoqda...' : 'GPS Joylashuvni So‘rash'}</span>
        </button>
      </div>

      {/* Main GPS Map & Geofence Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map Display Box */}
        <div className="lg:col-span-2 p-6 rounded-3xl bg-slate-950 border border-slate-800 min-h-[400px] flex flex-col justify-between relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-40 pointer-events-none" />

          {/* Location Bar */}
          <div className="relative z-10 flex items-center justify-between bg-slate-900/90 backdrop-blur-md p-3.5 rounded-2xl border border-slate-800">
            <div className="flex items-center gap-2 text-xs font-black text-emerald-400">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
              <span>XAVFSIZ HUDUDDA: UY (Toshkent, Yunusobod 4-mavze)</span>
            </div>
            <span className="text-xs font-mono font-bold text-slate-400">So‘nggi signal: Hozir</span>
          </div>

          {/* Child Marker Visual */}
          <div className="relative z-10 my-auto py-10 text-center space-y-3">
            <div className="relative inline-block">
              <div className="w-24 h-24 rounded-full bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center mx-auto animate-pulse">
                <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-500 flex items-center justify-center text-white font-black text-xl shadow-2xl">
                  {activeChild.avatar}
                </div>
              </div>
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-slate-900 text-cyan-300 border border-cyan-500/30 text-[10px] font-black whitespace-nowrap shadow-xl">
                {activeChild.name} • 41.311081, 69.240562
              </span>
            </div>
          </div>

          {/* Device Telemetry Stats */}
          <div className="relative z-10 grid grid-cols-3 gap-3">
            <div className="p-3 rounded-2xl bg-slate-900/90 border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 font-bold block">Xavfsizlik Zonasi</span>
              <span className="text-xs font-black text-emerald-400">100% Xavfsiz</span>
            </div>
            <div className="p-3 rounded-2xl bg-slate-900/90 border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 font-bold block">Farzand Qurilmasi</span>
              <span className="text-xs font-black text-white">Samsung Galaxy Tab</span>
            </div>
            <div className="p-3 rounded-2xl bg-slate-900/90 border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 font-bold block">Batareya Quvvati</span>
              <span className="text-xs font-black text-cyan-400">82% 🔋</span>
            </div>
          </div>
        </div>

        {/* History Timeline */}
        <div className="p-6 rounded-3xl bg-slate-950 border border-slate-800 space-y-4 shadow-xl">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <History className="w-4 h-4 text-cyan-400" />
              <h3 className="text-xs font-extrabold text-white uppercase tracking-wider">
                Bugungi Harakat Tarixi
              </h3>
            </div>
          </div>

          <div className="space-y-3 font-sans text-xs">
            <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-white">257-sonli Maktabga Yetib Keldi</span>
                <span className="text-[10px] text-slate-500">08:15</span>
              </div>
              <p className="text-[11px] text-slate-400">Geofence xavfsizlik zonasi faollashdi</p>
            </div>

            <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-white">IT Park Yoshlar Binosi</span>
                <span className="text-[10px] text-slate-500">14:30</span>
              </div>
              <p className="text-[11px] text-slate-400">Python robototexnika darsi</p>
            </div>

            <div className="p-3 rounded-2xl bg-emerald-950/20 border border-emerald-500/40 space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-emerald-300">Uyga Qaytdi (Uy Zonasi)</span>
                <span className="text-[10px] text-emerald-400">17:10</span>
              </div>
              <p className="text-[11px] text-emerald-200/70">Hozirda uyda va xavfsiz holatda</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
