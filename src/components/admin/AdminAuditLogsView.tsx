import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { INITIAL_AUDIT_LOGS } from '../../data/mockData';
import { AuditLog } from '../../types';
import {
  History,
  Download,
  Filter,
  Search,
  AlertTriangle,
  Info,
  ShieldAlert,
  Calendar,
} from 'lucide-react';

export const AdminAuditLogsView: React.FC = () => {
  const { auditLogs } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [severityFilter, setSeverityFilter] = useState<string>('ALL');

  // Deduplicate log items safely to prevent duplicate key errors
  const logMap = new Map<string, AuditLog>();
  auditLogs.forEach((log, index) => {
    const k = log.id || `audit_${index}`;
    logMap.set(k, { ...log, id: k });
  });
  INITIAL_AUDIT_LOGS.forEach((log, index) => {
    const k = log.id || `init_audit_${index}`;
    if (!logMap.has(k)) {
      logMap.set(k, { ...log, id: k });
    }
  });
  const allLogs: AuditLog[] = Array.from(logMap.values());

  const filteredLogs = allLogs.filter((log) => {
    const matchesSearch =
      log.actor.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.details.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSeverity = severityFilter === 'ALL' || log.severity === severityFilter;
    return matchesSearch && matchesSeverity;
  });

  const exportLogsAsJSON = () => {
    const blob = new Blob([JSON.stringify(filteredLogs, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `yosh_avlod_audit_logs_${Date.now()}.json`;
    a.click();
  };

  const exportLogsAsCSV = () => {
    const headers = 'ID,Timestamp,Actor,Action,Severity,Details\n';
    const rows = filteredLogs
      .map(
        (l) =>
          `"${l.id}","${l.timestamp}","${l.actor}","${l.action}","${l.severity}","${l.details.replace(/"/g, '""')}"`
      )
      .join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `yosh_avlod_audit_logs_${Date.now()}.csv`;
    a.click();
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-[#0f172a]/70 backdrop-blur-xl border border-purple-500/20 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-black text-white">Tizim Audit & Xavfsizlik Jurnali</h1>
            <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 text-xs font-bold border border-purple-500/30">
              O‘zgarmas (Immutable)
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Barcha ma’muriy amallar, xavfsizlik o‘zgarishlari va tizim hodisalarining to‘liq izi
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={exportLogsAsCSV}
            className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-200 border border-slate-700 text-xs font-bold transition flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5 text-blue-400" />
            <span>CSV</span>
          </button>
          <button
            onClick={exportLogsAsJSON}
            className="px-3 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-extrabold transition shadow-md flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span>JSON Eksport</span>
          </button>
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
            placeholder="Amal, ijrochi yoki tafsilot bo‘yicha izlash..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-400 shrink-0" />
          <select
            value={severityFilter}
            onChange={(e) => setSeverityFilter(e.target.value)}
            className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
          >
            <option value="ALL">Barcha Darajalar</option>
            <option value="INFO">INFO (Oddiy)</option>
            <option value="WARNING">WARNING (Ogohlantirish)</option>
            <option value="CRITICAL">CRITICAL (Kritik)</option>
          </select>
        </div>
      </div>

      {/* Logs Table */}
      <div className="p-6 rounded-3xl bg-[#0f172a]/60 backdrop-blur-xl border border-slate-800/80 shadow-2xl overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400 font-bold">
              <th className="pb-3">Vaqt Tamg‘asi</th>
              <th className="pb-3">Ijrochi (Actor)</th>
              <th className="pb-3">Amal Kodi</th>
              <th className="pb-3">Daraja</th>
              <th className="pb-3">Tafsilotlar</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-850 font-mono">
            {filteredLogs.map((log, index) => (
              <tr key={`${log.id}_${index}`} className="hover:bg-slate-850/40 transition">
                <td className="py-3 text-slate-400 text-[11px] whitespace-nowrap">{log.timestamp}</td>
                <td className="py-3 font-bold text-white whitespace-nowrap">{log.actor}</td>
                <td className="py-3 text-cyan-300 font-bold">{log.action}</td>
                <td className="py-3">
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      log.severity === 'CRITICAL'
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                        : log.severity === 'WARNING'
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                        : 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                    }`}
                  >
                    {log.severity}
                  </span>
                </td>
                <td className="py-3 text-slate-300 font-sans text-xs">{log.details}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
