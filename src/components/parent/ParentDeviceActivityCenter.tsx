import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Smartphone,
  ShieldCheck,
  ShieldAlert,
  BatteryCharging,
  Wifi,
  Activity,
  Download,
  Trash2,
  Clock,
  Sparkles,
  RefreshCw,
  AlertTriangle,
  CheckCircle2,
  Cpu,
  HardDrive,
  Globe,
  Lock,
} from 'lucide-react';
import { AppEventRecord, DeviceHealthSummary } from '../../types';

export const ParentDeviceActivityCenter: React.FC = () => {
  const { activeChild, addAuditLog, addNotification } = useApp();
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncTime, setSyncTime] = useState('2 daqiqa oldin');

  const mockDeviceHealth: DeviceHealthSummary = {
    deviceId: 'dev_android_01',
    deviceName: `${activeChild.name}ning Samsung Galaxy A54`,
    platform: 'ANDROID',
    batteryPercent: 74,
    isCharging: false,
    networkStatus: 'WIFI_5G',
    isOnline: true,
    lastSync: syncTime,
    storageHealthPercent: 82,
    agentStatus: 'ACTIVE',
    appsInstalledToday: 2,
    appsRemovedToday: 1,
  };

  const mockAppEvents: AppEventRecord[] = [
    {
      id: 'ev_1',
      childId: activeChild.id,
      appName: 'Python Learning Pro',
      appIcon: '🐍',
      category: 'PROGRAMMING',
      packageName: 'com.yoshavlod.python',
      eventType: 'APP_INSTALLED',
      timestamp: 'Bugun • 09:12',
      source: 'Google Play Store',
      riskLevel: 'LOW',
      aiClassification: 'Educational / Coding application. Highly recommended for future skills.',
      status: 'NEW',
    },
    {
      id: 'ev_2',
      childId: activeChild.id,
      appName: 'Minecraft: Education Edition',
      appIcon: '🧱',
      category: 'GAME',
      packageName: 'com.mojang.minecraftedu',
      eventType: 'APP_INSTALLED',
      timestamp: 'Bugun • 08:42',
      source: 'Google Play Store',
      riskLevel: 'LOW',
      aiClassification: 'Educational gaming. Stimulates creative problem solving & spatial reasoning.',
      status: 'INSTALLED',
    },
    {
      id: 'ev_3',
      childId: activeChild.id,
      appName: 'Old Offline Game XYZ',
      appIcon: '🎮',
      category: 'GAME',
      packageName: 'com.old.gamexyz',
      eventType: 'APP_REMOVED',
      timestamp: 'Kecha • 18:03',
      source: 'User Uninstall',
      riskLevel: 'REVIEW',
      aiClassification: 'Uninstalled by user. No security risk detected.',
      status: 'REMOVED',
    },
  ];

  const handleSyncNow = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      setSyncTime('Hozirgina');
      addAuditLog('DEVICE_SYNC_REQUESTED', `Ota-ona ${activeChild.name} qurilmasi bilan sinxronizatsiya bajardi.`);
      addNotification('Sinxronizatsiya muvaffaqiyatli', `${activeChild.name} qurilmasi agenti ma'lumotlari yangilandi.`, 'SUCCESS');
    }, 1200);
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto">
      {/* Header & Demo Badge */}
      <div className="p-6 rounded-3xl bg-[#0f172a]/70 backdrop-blur-xl border border-slate-800/80 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/20">
              <Smartphone className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-black text-white">Device Activity & App Intelligence Center</h1>
                <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-extrabold border border-amber-500/30">
                  DEMO MODE (Companion Agent Ready)
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                {activeChild.name}ning Android qurilmasi ilovalari, o‘rnatish/o‘chirish tarixi va xavfsizlik holati.
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={handleSyncNow}
          disabled={isSyncing}
          className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-blue-500/20 transition disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
          <span>{isSyncing ? 'Sinxronizatsiya qilinmoqda...' : 'Agent bilan Sinxronlash'}</span>
        </button>
      </div>

      {/* Device Health Summary Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-3xl bg-[#0f172a]/60 backdrop-blur-xl border border-slate-800/80 shadow-xl space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs font-bold">
            <span>QURILMA HOLATI</span>
            <span className="flex items-center gap-1.5 text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              ONLINE
            </span>
          </div>
          <div className="text-lg font-black text-white">{mockDeviceHealth.deviceName}</div>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            <span>Oxirgi sinxron: {syncTime}</span>
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-[#0f172a]/60 backdrop-blur-xl border border-slate-800/80 shadow-xl space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs font-bold">
            <span>BATAREYA VA QUVVAT</span>
            <BatteryCharging className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-black text-white">{mockDeviceHealth.batteryPercent}%</div>
          <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
            <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${mockDeviceHealth.batteryPercent}%` }} />
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-[#0f172a]/60 backdrop-blur-xl border border-slate-800/80 shadow-xl space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs font-bold">
            <span>INTERNET & TARMOQ</span>
            <Wifi className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-2xl font-black text-white">5G Wi-Fi</div>
          <div className="text-xs text-blue-300 font-medium">Barqaror signal (Secure Tunnel)</div>
        </div>

        <div className="p-5 rounded-3xl bg-[#0f172a]/60 backdrop-blur-xl border border-slate-800/80 shadow-xl space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs font-bold">
            <span>BUGUNGI ILOVALAR</span>
            <Activity className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="flex items-center gap-4 text-xs font-bold pt-1">
            <span className="text-emerald-400 flex items-center gap-1">
              <Download className="w-3.5 h-3.5" /> +{mockDeviceHealth.appsInstalledToday} ta o'rnatildi
            </span>
            <span className="text-rose-400 flex items-center gap-1">
              <Trash2 className="w-3.5 h-3.5" /> -{mockDeviceHealth.appsRemovedToday} ta o'chirildi
            </span>
          </div>
          <div className="text-[11px] text-slate-400">Xavfsizlik darajasi: 100% Toza</div>
        </div>
      </div>

      {/* AI Insight Card */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-blue-950/40 via-indigo-950/40 to-slate-900/60 backdrop-blur-xl border border-blue-500/30 shadow-2xl flex items-start gap-4">
        <div className="p-3 rounded-2xl bg-blue-600/20 text-blue-400 border border-blue-500/40 shrink-0">
          <Sparkles className="w-6 h-6" />
        </div>
        <div className="space-y-1">
          <h3 className="text-sm font-black text-white flex items-center gap-2">
            <span>AI Device Intelligence Skaneri</span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-500/20 text-blue-300">REAL-TIME ANALYSIS</span>
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            "Bugun o'rnatilgan ilovalar ({mockAppEvents.filter(e => e.eventType === 'APP_INSTALLED').map(e => e.appName).join(', ')}) ta'lim va ijodiy yo'nalishga tegishli bo'lib, xavfsizlik darajasi past riskli (Low Risk) deb baholandi. Hech qanday shubhali background jarayonlar aniqlanmadi."
          </p>
        </div>
      </div>

      {/* Recent App Installation & Removal Events */}
      <div className="p-6 rounded-3xl bg-[#0f172a]/60 backdrop-blur-xl border border-slate-800/80 shadow-2xl space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-black text-white">So‘nggi Ilova O‘rnatish & O‘chirish Tarixi</h3>
            <p className="text-xs text-slate-400">Android Companion Agent orqali avtomatik qayd etilgan snapshot eventlar</p>
          </div>
          <span className="text-xs text-blue-400 font-bold bg-blue-500/10 px-3 py-1 rounded-xl border border-blue-500/20">
            Jami: {mockAppEvents.length} ta hodisa
          </span>
        </div>

        <div className="space-y-3">
          {mockAppEvents.map((ev) => (
            <div
              key={ev.id}
              className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800/80 hover:border-slate-700 transition flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center text-2xl shadow-md shrink-0">
                  {ev.appIcon || '📱'}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-bold text-white">{ev.appName}</h4>
                    <span className={`text-[10px] font-black px-2 py-0.5 rounded uppercase ${
                      ev.eventType === 'APP_INSTALLED' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' :
                      ev.eventType === 'APP_REMOVED' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' :
                      'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                    }`}>
                      {ev.eventType === 'APP_INSTALLED' ? 'NEW INSTALL' : ev.eventType === 'APP_REMOVED' ? 'REMOVED' : ev.eventType}
                    </span>
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5 flex items-center gap-3">
                    <span>{ev.category}</span>
                    <span>•</span>
                    <span>{ev.source}</span>
                    <span>•</span>
                    <span className="font-mono">{ev.timestamp}</span>
                  </div>
                  <p className="text-[11px] text-slate-300 mt-1.5 italic bg-slate-950/50 p-2 rounded-xl border border-slate-800">
                    AI Tahlil: {ev.aiClassification}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-center">
                <span className={`text-xs font-bold px-3 py-1.5 rounded-xl border ${
                  ev.riskLevel === 'LOW' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' :
                  ev.riskLevel === 'MEDIUM' ? 'bg-amber-500/10 text-amber-400 border-amber-500/30' :
                  'bg-rose-500/10 text-rose-400 border-rose-500/30'
                }`}>
                  Risk: {ev.riskLevel}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
