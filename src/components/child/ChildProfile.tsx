import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  User,
  Shield,
  Smartphone,
  Sparkles,
  Flame,
  Award,
  History,
  CheckCircle2,
  Calendar,
} from 'lucide-react';

export const ChildProfile: React.FC = () => {
  const { activeChild, pairedDevices, achievements, auditLogs } = useApp();

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl mx-auto">
      {/* Profile Card */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl flex flex-col sm:flex-row items-center gap-6">
        <div className="w-24 h-24 rounded-3xl bg-gradient-to-tr from-emerald-500 to-cyan-500 p-1 flex items-center justify-center text-5xl shrink-0 shadow-lg shadow-emerald-500/20">
          <div className="w-full h-full bg-slate-950 rounded-[20px] flex items-center justify-center">
            {activeChild.avatar}
          </div>
        </div>

        <div className="space-y-2 text-center sm:text-left flex-1">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
            <h2 className="text-2xl font-black text-white">{activeChild.name}</h2>
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30 w-fit mx-auto sm:mx-0">
              {activeChild.currentLevel}-Daraja: {activeChild.levelTitle}
            </span>
          </div>
          <p className="text-xs text-slate-400">
            {activeChild.age} yosh • {activeChild.grade}-sinf o‘quvchisi • Jasur Ismoilov oilasi
          </p>

          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-2 text-xs">
            <span className="px-3 py-1 rounded-xl bg-slate-800 text-slate-300 border border-slate-700 font-medium">
              Jami: {activeChild.currentXP} XP
            </span>
            <span className="px-3 py-1 rounded-xl bg-amber-500/10 text-amber-300 border border-amber-500/30 font-medium flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 fill-amber-400" />
              {activeChild.streakDays} kunlik streak
            </span>
          </div>
        </div>
      </div>

      {/* Paired Devices for Child */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Smartphone className="w-5 h-5 text-cyan-400" />
            <h3 className="font-extrabold text-white text-base">Ulangan Qurilmalar</h3>
          </div>
          <span className="text-xs text-slate-400">{pairedDevices.length} ta faol qurilma</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {pairedDevices.map((dev) => (
            <div key={dev.id} className="p-4 rounded-2xl bg-slate-850 border border-slate-800 flex items-center justify-between">
              <div>
                <h4 className="text-xs font-bold text-white">{dev.name}</h4>
                <p className="text-[11px] text-slate-400">{dev.model} • {dev.osVersion}</p>
                <div className="mt-1 flex items-center gap-2 text-[10px] text-slate-500">
                  <span>Batareya: {dev.batteryLevel}%</span>
                  <span>•</span>
                  <span className="text-emerald-400">{dev.status}</span>
                </div>
              </div>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity Logs */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
          <History className="w-5 h-5 text-emerald-400" />
          <h3 className="font-extrabold text-white text-base">So‘nggi Faoliyat Tarixi</h3>
        </div>

        <div className="space-y-2.5">
          {auditLogs.slice(0, 4).map((log, index) => (
            <div key={`${log.id}_${index}`} className="p-3 rounded-xl bg-slate-850 border border-slate-800 text-xs flex items-center justify-between">
              <div>
                <span className="font-bold text-white block">{log.action}</span>
                <span className="text-[11px] text-slate-400">{log.details}</span>
              </div>
              <span className="text-[10px] text-slate-500">{log.timestamp}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
