import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  History,
  ShieldAlert,
  Search,
  Filter,
  CheckCircle2,
  AlertTriangle,
  Info,
} from 'lucide-react';

export const AuditLogsView: React.FC = () => {
  const { auditLogs } = useApp();
  const [filterSeverity, setFilterSeverity] = useState('ALL');

  const filteredLogs = auditLogs.filter(
    (l) => filterSeverity === 'ALL' || l.severity === filterSeverity
  );

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl mx-auto">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center">
            <History className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-black text-white">Tizim Audit & Xavfsizlik Jurnali</h1>
            <p className="text-xs text-slate-400">
              Qoidalar ijrosi, ilovalar monitoringi va xavfsizlik voqealari ro‘yxati
            </p>
          </div>
        </div>

        <select
          value={filterSeverity}
          onChange={(e) => setFilterSeverity(e.target.value)}
          className="px-3 py-2 rounded-xl bg-slate-850 border border-slate-750 text-xs text-white font-bold"
        >
          <option value="ALL">Barcha Voqealar</option>
          <option value="INFO">Oddiy (INFO)</option>
          <option value="WARNING">Ogohlantirish (WARNING)</option>
          <option value="CRITICAL">Muhim (CRITICAL)</option>
        </select>
      </div>

      {/* Logs Feed */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-3 shadow-xl">
        {filteredLogs.map((log, index) => {
          const isCrit = log.severity === 'CRITICAL';
          const isWarn = log.severity === 'WARNING';
          return (
            <div
              key={`${log.id}_${index}`}
              className={`p-4 rounded-2xl border text-xs flex items-center justify-between gap-4 transition ${
                isCrit
                  ? 'bg-rose-950/20 border-rose-500/40 text-rose-200'
                  : isWarn
                  ? 'bg-amber-950/20 border-amber-500/40 text-amber-200'
                  : 'bg-slate-850 border-slate-800 text-slate-300'
              }`}
            >
              <div className="flex items-center gap-3">
                {isCrit ? (
                  <ShieldAlert className="w-5 h-5 text-rose-400 shrink-0" />
                ) : isWarn ? (
                  <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />
                ) : (
                  <Info className="w-5 h-5 text-cyan-400 shrink-0" />
                )}
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white text-xs">{log.action}</span>
                    <span
                      className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded uppercase ${
                        isCrit
                          ? 'bg-rose-500/20 text-rose-300'
                          : isWarn
                          ? 'bg-amber-500/20 text-amber-300'
                          : 'bg-cyan-500/20 text-cyan-300'
                      }`}
                    >
                      {log.severity}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5">{log.details}</p>
                </div>
              </div>

              <span className="text-[10px] text-slate-500 font-mono shrink-0">
                {log.timestamp}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
