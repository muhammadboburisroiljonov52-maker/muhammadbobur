import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Smartphone,
  QrCode,
  Key,
  ShieldCheck,
  RefreshCw,
  CheckCircle2,
  Trash2,
  Lock,
  Battery,
  Wifi,
  ExternalLink,
  Laptop,
} from 'lucide-react';

export const DevicePairingManager: React.FC = () => {
  const { pairedDevices, addNotification } = useApp();

  const [pinCode, setPinCode] = useState('849-201');
  const [copied, setCopied] = useState(false);

  const generateNewPin = () => {
    const part1 = Math.floor(100 + Math.random() * 900);
    const part2 = Math.floor(100 + Math.random() * 900);
    setPinCode(`${part1}-${part2}`);
    addNotification('Yangi PIN kod yaratildi', `Farzand qurilmasi uchun PIN: ${part1}-${part2}`, 'INFO');
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl mx-auto">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500 to-cyan-500 p-0.5 shadow-lg shadow-emerald-500/20 flex items-center justify-center">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
              <Smartphone className="w-6 h-6 text-emerald-400" />
            </div>
          </div>
          <div>
            <h1 className="text-xl font-black text-white">Qurilmalarni Bog‘lash & MDM Boshqaruvi</h1>
            <p className="text-xs text-slate-400">
              Farzandning telefon, planshet va kompyuterini platformaga xavfsiz ulash
            </p>
          </div>
        </div>

        <button
          onClick={generateNewPin}
          className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition flex items-center gap-1.5"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Yangi PIN Yaratish</span>
        </button>
      </div>

      {/* Pairing Methods (QR & 6-Digit PIN) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Method 1: 6-Digit PIN */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4 text-center">
          <div className="mx-auto w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
            <Key className="w-6 h-6" />
          </div>

          <h3 className="font-extrabold text-white text-base">1-Usul: 6 Xonali Bog‘lash PIN Kodi</h3>
          <p className="text-xs text-slate-400">
            Farzandingiz telefonida "YOSH AVLOD" ilovasini ochib, ushbu kodni kiriting:
          </p>

          <div className="my-3 py-4 px-6 rounded-2xl bg-slate-950 border-2 border-emerald-500/40 font-mono text-3xl font-black tracking-widest text-emerald-400">
            {pinCode}
          </div>

          <span className="text-[11px] text-slate-500 block">Kod 15 daqiqa davomida amal qiladi</span>
        </div>

        {/* Method 2: QR Code */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4 text-center">
          <div className="mx-auto w-12 h-12 rounded-2xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center">
            <QrCode className="w-6 h-6" />
          </div>

          <h3 className="font-extrabold text-white text-base">2-Usul: Tezkor QR Kod</h3>
          <p className="text-xs text-slate-400">
            Kamera yoki YOSH AVLOD ilovasi skaneri bilan skanerlang:
          </p>

          {/* Simulated QR Pattern */}
          <div className="mx-auto w-32 h-32 rounded-2xl bg-white p-2.5 flex items-center justify-center shadow-lg">
            <div className="w-full h-full bg-slate-950 rounded-lg p-2 grid grid-cols-5 gap-1">
              {Array.from({ length: 25 }).map((_, i) => (
                <div
                  key={i}
                  className={`rounded-xs ${
                    i % 2 === 0 || i % 7 === 0 ? 'bg-emerald-400' : 'bg-slate-800'
                  }`}
                />
              ))}
            </div>
          </div>

          <span className="text-[11px] text-emerald-400 font-bold block">
            Avtomatik 256-bit shifrlangan ulanish
          </span>
        </div>
      </div>

      {/* Active Paired Devices */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
        <h3 className="font-extrabold text-white text-base">Faol Bog‘langan Qurilmalar</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {pairedDevices.map((dev) => (
            <div key={dev.id} className="p-5 rounded-2xl bg-slate-850 border border-slate-800 space-y-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  {dev.model.toLowerCase().includes('windows') || dev.model.toLowerCase().includes('mac') ? (
                    <Laptop className="w-6 h-6 text-cyan-400" />
                  ) : (
                    <Smartphone className="w-6 h-6 text-emerald-400" />
                  )}
                  <div>
                    <h4 className="font-bold text-white text-sm">{dev.name}</h4>
                    <span className="text-[11px] text-slate-400">{dev.model} • {dev.osVersion}</span>
                  </div>
                </div>

                <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> Faol
                </span>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800">
                <div className="flex items-center gap-1.5">
                  <Battery className="w-4 h-4 text-emerald-400" />
                  <span>{dev.batteryLevel}%</span>
                </div>
                <span>Oxirgi aloqa: {dev.lastSync}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Native Architecture Architecture Reference Box */}
      <div className="p-6 rounded-3xl bg-slate-950 border border-slate-800 space-y-3 text-xs">
        <h4 className="font-bold text-slate-200">📱 Haqiqiy Mobil OS Integratsiyasi Arxitekturasi:</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-slate-400">
          <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
            <span className="font-bold text-emerald-400 block mb-1">Android (Kotlin / Java):</span>
            <p>
              `AccessibilityService` va `DevicePolicyManager` (Device Admin API) orqali ilovalarni fonda kuzatish, vaqt tugaganda blok ekranini chiqarish va o‘chirishdan himoya (Anti-uninstall protection).
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
            <span className="font-bold text-cyan-400 block mb-1">iOS (Swift / SwiftUI):</span>
            <p>
              Apple `FamilyControls` va `Screen Time API` (`ManagedSettings`, `DeviceActivityReport`) orqali bolaning shaxsiy ma’lumotlarini buzmasdan qonuniy cheklovlar o‘rnatish.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
