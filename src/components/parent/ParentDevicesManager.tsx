import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Smartphone,
  Laptop,
  Tablet,
  Plus,
  RefreshCw,
  Clock,
  Battery,
  ShieldCheck,
  Power,
  Info,
  Layers,
  CheckCircle2,
} from 'lucide-react';
import { DeviceConnectionModal } from './DeviceConnectionModal';

export const ParentDevicesManager: React.FC = () => {
  const { authorizedDevices, activeChild, disconnectDevice, addAuditLog } = useApp();
  const [showPairingModal, setShowPairingModal] = useState(false);
  const [disconnectingId, setDisconnectingId] = useState<string | null>(null);

  const handleDisconnect = async (deviceId: string, deviceName: string) => {
    if (!window.confirm(`Haqiqatan ham "${deviceName}" qurilmasini hisobdan uzmoqchimisiz?`)) {
      return;
    }
    setDisconnectingId(deviceId);
    try {
      await fetch(`/api/devices/${deviceId}/disconnect`, { method: 'POST' });
      await disconnectDevice(deviceId);
      addAuditLog('DEVICE_DISCONNECTED', `Qurilma uzildi: ${deviceName}`, 'WARNING');
    } finally {
      setDisconnectingId(null);
    }
  };

  const getDeviceIcon = (deviceType: string) => {
    const type = (deviceType || '').toUpperCase();
    if (type === 'WINDOWS' || type === 'MACOS') return <Laptop className="w-6 h-6 text-cyan-300" />;
    if (type === 'TABLET') return <Tablet className="w-6 h-6 text-indigo-400" />;
    return <Smartphone className="w-6 h-6 text-emerald-400" />;
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto">
      {/* Header & Device Sync Status */}
      <div className="p-6 rounded-3xl bg-[#0D1428] border border-slate-800/80 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-black text-white">Qurilmalar & Nazorat Boshqaruvi</h1>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 text-xs font-bold border border-emerald-500/30">
              {authorizedDevices.length} ta tasdiqlangan
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Faqat siz ruxsat bergan va hisobingizga tasdiqlangan qurilmalar ko‘rsatiladi.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowPairingModal(true)}
            className="px-4 py-2.5 rounded-2xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/40 text-cyan-300 font-bold text-xs transition flex items-center gap-2 shadow-lg shadow-cyan-500/10"
          >
            <Plus className="w-4 h-4" />
            <span>+ Qurilma ulash</span>
          </button>
        </div>
      </div>

      {/* Honest Native Architecture Clarification Card */}
      <div className="p-4 rounded-2xl bg-blue-950/30 border border-blue-500/30 flex items-start gap-3 backdrop-blur-md">
        <Info className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
        <div className="text-xs text-slate-300 space-y-1">
          <p className="font-bold text-white">
            Raqamli Nazorat va OS Xavfsizlik Arxitekturasi:
          </p>
          <p className="text-slate-400 leading-relaxed">
            Yosh Avlod veb-portali o‘rnatilgan qoidalar va dars jadvallarini server orqali farzand qurilmasidagi{' '}
            <strong className="text-blue-300">Android Accessibility / DevicePolicyManager</strong> yoki{' '}
            <strong className="text-blue-300">Apple Family Screen Time API</strong> agentiga yuboradi. Ruxsatsiz yoki tasdiqlanmagan qurilmalar ulanmaydi.
          </p>
        </div>
      </div>

      {/* Devices Grid or Empty State */}
      {authorizedDevices.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {authorizedDevices.map((device) => {
            return (
              <div
                key={device.id || device.deviceId}
                className="p-6 rounded-3xl bg-[#0D1428] border border-slate-800/80 hover:border-slate-700 transition shadow-2xl flex flex-col justify-between"
              >
                <div>
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-slate-800/80 border border-slate-700/60 flex items-center justify-center text-blue-400 shadow-inner">
                        {getDeviceIcon(device.deviceType)}
                      </div>
                      <div>
                        <h3 className="font-extrabold text-white text-sm">{device.name || device.deviceName}</h3>
                        <span className="text-[11px] text-slate-400 font-mono">{device.model}</span>
                      </div>
                    </div>

                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                      <span>Ulangan</span>
                    </span>
                  </div>

                  {/* Specs Box */}
                  <div className="p-3.5 rounded-2xl bg-[#090E20] border border-slate-800 space-y-2 mb-4 text-xs">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">Farzand:</span>
                      <span className="text-slate-200 font-bold">{device.childName}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">Tizim (OS):</span>
                      <span className="text-slate-200 font-medium">{device.osVersion || device.platform}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">Batareya quvvati:</span>
                      <span className="text-emerald-400 font-bold flex items-center gap-1">
                        <Battery className="w-3.5 h-3.5" />
                        <span>{device.batteryLevel || 94}%</span>
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">Oxirgi faollik:</span>
                      <span className="text-emerald-400 font-mono text-[11px]">{device.lastSeen || 'Hozir'}</span>
                    </div>
                  </div>

                  {/* Status footer */}
                  <div className="p-2.5 rounded-xl bg-slate-800/40 border border-slate-750 text-[10px] text-slate-400 flex items-center justify-between">
                    <span className="text-cyan-300 font-bold">Ruxsat: Tasdiqlangan</span>
                    <span className="text-emerald-400 font-bold flex items-center gap-1 text-[11px]">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Faol</span>
                    </span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between">
                  <span className="text-slate-500 font-mono text-[10px]">ID: {device.deviceId || device.id}</span>
                  <button
                    onClick={() => handleDisconnect(device.deviceId || device.id, device.deviceName || device.name)}
                    disabled={disconnectingId === (device.deviceId || device.id)}
                    className="px-3 py-1.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-400 text-xs font-bold transition flex items-center gap-1.5 disabled:opacity-50"
                  >
                    {disconnectingId === (device.deviceId || device.id) ? (
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Power className="w-3.5 h-3.5" />
                    )}
                    <span>Uzish</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="p-12 rounded-3xl bg-[#0D1428] border border-slate-800 text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-[#090E20] border border-slate-800 mx-auto flex items-center justify-center text-slate-500">
            <Smartphone className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-bold text-white">Ulangan qurilmalar mavjud emas</h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              Dashboardda faqat siz ruxsat bergan va hisobingizga tasdiqlangan qurilmalar ko‘rsatiladi. Yangi qurilma ulash uchun quyidagi tugmani bosing.
            </p>
          </div>
          <button
            onClick={() => setShowPairingModal(true)}
            className="px-6 py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-black text-xs transition shadow-lg shadow-cyan-500/20 hover:scale-105"
          >
            + Qurilmani ulash
          </button>
        </div>
      )}

      {/* Device Connection Modal */}
      <DeviceConnectionModal
        isOpen={showPairingModal}
        onClose={() => setShowPairingModal(false)}
        defaultChildId={activeChild?.id}
      />
    </div>
  );
};
