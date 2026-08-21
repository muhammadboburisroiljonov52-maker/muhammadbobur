import React from 'react';
import { useApp } from '../../context/AppContext';
import { getDeviceAdapter } from '../../services/deviceAdapters';
import {
  Smartphone,
  ShieldCheck,
  ShieldAlert,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Cpu,
  Wifi,
  Lock,
  RefreshCw,
} from 'lucide-react';

export const DeviceCapabilityCenter: React.FC = () => {
  const { activeChild, pairedDevices } = useApp();
  const currentDevice = pairedDevices.find((d) => d.childId === activeChild.id) || pairedDevices[0];
  const platform = (currentDevice?.platform as any) || 'ANDROID';
  const adapter = getDeviceAdapter(platform);
  const capabilities = adapter.getCapabilityMatrix();

  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-[#0f172a]/70 backdrop-blur-xl border border-slate-800/80 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/20">
              <Cpu className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-black text-white">Device Capability Center & Adapter Matrix</h1>
              <p className="text-xs text-slate-400 mt-1">
                {activeChild.name} qurilmasi ({platform}) uchun operatsion tizim va ruxsat etilgan API imkoniyatlari matritsasi.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-bold flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Adapter Active ({platform})
          </span>
        </div>
      </div>

      {/* Capability Matrix Table */}
      <div className="p-6 rounded-3xl bg-[#0f172a]/60 backdrop-blur-xl border border-slate-800/80 shadow-2xl space-y-4">
        <h3 className="text-base font-black text-white">Qurilma Imkoniyatlari Matritsasi (Capability Matrix)</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-xs font-bold text-slate-400">
                <th className="py-3 px-4">Qurilma Imkoniyati (Capability)</th>
                <th className="py-3 px-4">Qo'llab-quvvatlanadi</th>
                <th className="py-3 px-4">Ruxsat Berilgan</th>
                <th className="py-3 px-4">Holati</th>
                <th className="py-3 px-4">Oxirgi Yangilanish</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-xs text-slate-200">
              {capabilities.map((cap, idx) => (
                <tr key={idx} className="hover:bg-slate-900/50 transition">
                  <td className="py-3.5 px-4 font-bold text-white flex items-center gap-2">
                    <Smartphone className="w-4 h-4 text-blue-400" />
                    {cap.capability}
                  </td>
                  <td className="py-3.5 px-4">
                    {cap.supported ? (
                      <span className="text-emerald-400 font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" /> Ha
                      </span>
                    ) : (
                      <span className="text-rose-400 font-bold flex items-center gap-1">
                        <XCircle className="w-4 h-4" /> Yo'q (CAPABILITY_UNAVAILABLE)
                      </span>
                    )}
                  </td>
                  <td className="py-3.5 px-4">
                    {cap.permissionGranted ? (
                      <span className="text-emerald-400 font-bold">Ruxsat berilgan</span>
                    ) : (
                      <span className="text-amber-400 font-bold">Ruxsat talab qilinadi</span>
                    )}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className={`px-2.5 py-1 rounded-full font-black text-[10px] ${
                      cap.status === 'ACTIVE' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' :
                      cap.status === 'PERMISSION_REQUIRED' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' :
                      'bg-slate-800 text-slate-400'
                    }`}>
                      {cap.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-slate-400 font-mono">{cap.lastUpdated}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
