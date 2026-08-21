import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  ShieldCheck,
  Lock,
  Camera,
  Mic,
  MapPin,
  Eye,
  FileText,
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  Smartphone,
} from 'lucide-react';
import { PrivacyLedgerItem } from '../../types';

export const TrustPrivacyCenter: React.FC = () => {
  const { addNotification, addAuditLog } = useApp();

  const [permissions, setPermissions] = useState({
    camera: false,
    microphone: false,
    location: true,
    mdmAgent: true,
  });

  const ledgerItems: PrivacyLedgerItem[] = [
    {
      id: 'p1',
      sourceName: 'Screen Time & App Metrics',
      purpose: 'Ekran tahlili va o‘yin vaqtini xavfsiz boshqarish',
      parentCanAccess: true,
      childCanAccess: true,
      isPrivateContentHidden: true,
      retentionPeriod: '30 kun (Local Cache)',
      status: 'ACTIVE_TRANSPARENT',
    },
    {
      id: 'p2',
      sourceName: 'GPS Lokatsiya & Geofence',
      purpose: 'Farzandning xavfsiz hududda ekanligini ta’minlash (SOS)',
      parentCanAccess: true,
      childCanAccess: true,
      isPrivateContentHidden: false,
      retentionPeriod: '7 kun',
      status: 'ACTIVE_TRANSPARENT',
    },
    {
      id: 'p3',
      sourceName: 'Kamera (20-20-20 Ko‘z Taymeri)',
      purpose: 'Ekran masofasi va ko‘z toliqishini mahalliy (local) tahlil qilish',
      parentCanAccess: false,
      childCanAccess: true,
      isPrivateContentHidden: true,
      retentionPeriod: 'Saqlanmaydi (Realtime Stream Only)',
      status: 'OPTIONAL_CONSENT',
    },
    {
      id: 'p4',
      sourceName: 'Shaxsiy Muloqot & SMS Kontenti',
      purpose: 'Xavfsizlik monitoringi (SMS kontenti qat’iy ravishda berkitilgan)',
      parentCanAccess: false,
      childCanAccess: true,
      isPrivateContentHidden: true,
      retentionPeriod: 'Noma’lum (Block Level Only)',
      status: 'STRICTLY_BLOCKED',
    },
  ];

  const handleTogglePerm = (key: keyof typeof permissions) => {
    const nextVal = !permissions[key];
    setPermissions({ ...permissions, [key]: nextVal });
    const keyStr = String(key);
    addNotification('🛡️ Ruxsatnoma Yangilandi', `Ruxsatnoma ${keyStr} -> ${nextVal ? 'YOQILDI' : 'O‘CHIRILDI'}`, 'INFO');
    addAuditLog('TRUST_CENTER_PERM_TOGGLE', `${keyStr} permission toggled to ${nextVal}`);
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl mx-auto">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 flex items-center justify-center shrink-0 shadow-xl shadow-indigo-500/10">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-xl font-black text-white">Trust Center & Privacy Ledger</h2>
            <p className="text-xs text-slate-300 mt-1">
              Ruxsatnomalar, ma’lumotlar maxfiyligi shaffofligi va xavfsizlik audit jurnali.
            </p>
          </div>
        </div>
      </div>

      {/* Permissions Hardware Ledger */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
        <h3 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-2">
          <Smartphone className="w-4 h-4 text-cyan-400" />
          <span>Qurilma Ruxsatnomalari Boshqaruvi (Hardware Control)</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          {/* Camera */}
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Camera className="w-4 h-4 text-cyan-400" />
              <div>
                <span className="text-xs font-bold text-white block">Kamera</span>
                <span className="text-[10px] text-slate-400">20-20-20 Taymer</span>
              </div>
            </div>
            <button
              onClick={() => handleTogglePerm('camera')}
              className={`w-10 h-6 rounded-full transition relative p-0.5 ${permissions.camera ? 'bg-cyan-500' : 'bg-slate-800'}`}
            >
              <div className={`w-5 h-5 rounded-full bg-white transition transform ${permissions.camera ? 'translate-x-4' : 'translate-x-0'}`} />
            </button>
          </div>

          {/* Location */}
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-emerald-400" />
              <div>
                <span className="text-xs font-bold text-white block">GPS Lokatsiya</span>
                <span className="text-[10px] text-slate-400">Xavfsiz Geofence</span>
              </div>
            </div>
            <button
              onClick={() => handleTogglePerm('location')}
              className={`w-10 h-6 rounded-full transition relative p-0.5 ${permissions.location ? 'bg-emerald-500' : 'bg-slate-800'}`}
            >
              <div className={`w-5 h-5 rounded-full bg-white transition transform ${permissions.location ? 'translate-x-4' : 'translate-x-0'}`} />
            </button>
          </div>

          {/* Microphone */}
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Mic className="w-4 h-4 text-amber-400" />
              <div>
                <span className="text-xs font-bold text-white block">Mikrofon</span>
                <span className="text-[10px] text-slate-400">AI Voice Tutor</span>
              </div>
            </div>
            <button
              onClick={() => handleTogglePerm('microphone')}
              className={`w-10 h-6 rounded-full transition relative p-0.5 ${permissions.microphone ? 'bg-amber-500' : 'bg-slate-800'}`}
            >
              <div className={`w-5 h-5 rounded-full bg-white transition transform ${permissions.microphone ? 'translate-x-4' : 'translate-x-0'}`} />
            </button>
          </div>

          {/* MDM Agent */}
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-purple-400" />
              <div>
                <span className="text-xs font-bold text-white block">MDM Policy Agent</span>
                <span className="text-[10px] text-slate-400">Kiosk Policy</span>
              </div>
            </div>
            <button
              onClick={() => handleTogglePerm('mdmAgent')}
              className={`w-10 h-6 rounded-full transition relative p-0.5 ${permissions.mdmAgent ? 'bg-purple-500' : 'bg-slate-800'}`}
            >
              <div className={`w-5 h-5 rounded-full bg-white transition transform ${permissions.mdmAgent ? 'translate-x-4' : 'translate-x-0'}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Privacy Ledger Table */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
        <h3 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-2">
          <FileText className="w-4 h-4 text-indigo-400" />
          <span>Platform Privacy Ledger (Ma’lumotlar Shaffofligi Repozitoriysi)</span>
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                <th className="pb-3">Ma’lumot Manbai</th>
                <th className="pb-3">Maqsadi</th>
                <th className="pb-3">Ota-ona</th>
                <th className="pb-3">Farzand</th>
                <th className="pb-3">Saqlash Muddati</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-medium">
              {ledgerItems.map((item) => (
                <tr key={item.id} className="hover:bg-slate-950/50 transition">
                  <td className="py-3.5 font-bold text-white">{item.sourceName}</td>
                  <td className="py-3.5 text-slate-300">{item.purpose}</td>
                  <td className="py-3.5">
                    {item.parentCanAccess ? (
                      <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold text-[10px]">
                        Ruxsat etilgan
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-bold text-[10px]">
                        Yashirilgan
                      </span>
                    )}
                  </td>
                  <td className="py-3.5">
                    <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-bold text-[10px]">
                      Shaffof
                    </span>
                  </td>
                  <td className="py-3.5 text-slate-400 font-mono text-[11px]">{item.retentionPeriod}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
