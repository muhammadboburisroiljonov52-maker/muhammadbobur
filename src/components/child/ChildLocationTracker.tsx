import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import {
  MapPin,
  Navigation,
  ShieldCheck,
  AlertTriangle,
  Radio,
  Compass,
  Building,
  Home,
  GraduationCap,
  Sparkles,
  Send,
  CheckCircle2,
} from 'lucide-react';

interface SafeZone {
  id: string;
  name: string;
  address: string;
  radiusMeters: number;
  icon: string;
  isInside: boolean;
}

export const ChildLocationTracker: React.FC = () => {
  const { addNotification, addAuditLog, activeChild } = useApp();
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>({
    lat: 41.311081,
    lng: 69.240562, // Tashkent coordinates
  });
  const [isLocating, setIsLocating] = useState(false);
  const [sosSent, setSosSent] = useState(false);

  const safeZones: SafeZone[] = [
    { id: 'z1', name: 'Uy (Bosh Bino)', address: 'Toshkent, Yunusobod 4-mavze, 12-uy', radiusMeters: 200, icon: '🏠', isInside: true },
    { id: 'z2', name: '257-sonli Maktab', address: 'Toshkent, Yunusobod tuman', radiusMeters: 300, icon: '🏫', isInside: false },
    { id: 'z3', name: 'IT Park Yoshlar Markazi', address: 'Toshkent, Mirzo Ulug‘bek tuman', radiusMeters: 500, icon: '💻', isInside: false },
  ];

  const handleFetchCurrentGPS = () => {
    setIsLocating(true);
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
          setIsLocating(false);
          addNotification('GPS Aniqlandi', 'Xaritalash koordinatalari aniqlandi.', 'SUCCESS');
        },
        () => {
          // Fallback to Tashkent centre
          setCoords({ lat: 41.311081, lng: 69.240562 });
          setIsLocating(false);
        }
      );
    } else {
      setIsLocating(false);
    }
  };

  const handleSendSOSBeacon = () => {
    setSosSent(true);
    addNotification(
      '🚨 SOS LOKATSIYA SIONALI YUBORILDI',
      `Ota-onangizga hozirgi aniq GPS koordinatangiz (${coords?.lat.toFixed(4)}, ${coords?.lng.toFixed(4)}) yuborildi!`,
      'SOS'
    );
    addAuditLog('GPS_EMERGENCY_SOS', `${activeChild.name} favqulodda GPS beacon signali yubordi!`, 'CRITICAL');
    setTimeout(() => setSosSent(false), 5000);
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl mx-auto">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500 to-cyan-500 p-0.5 shadow-lg shadow-emerald-500/20 flex items-center justify-center">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
              <MapPin className="w-6 h-6 text-emerald-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-black text-white">Aniq GPS Lokatsiya & Xavfsiz Hududlar</h2>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30">
                Live Geofence
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Ota-onangiz sizning qayerdaligingiz va xavfsizligingizni real-vaqtda kuzatib turadi.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleFetchCurrentGPS}
            disabled={isLocating}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-200 border border-slate-700 text-xs font-bold transition flex items-center gap-1.5"
          >
            <Navigation className={`w-4 h-4 text-emerald-400 ${isLocating ? 'animate-spin' : ''}`} />
            <span>{isLocating ? 'Lokatsiya Olinmoqda...' : 'GPS Yangilash'}</span>
          </button>

          <button
            onClick={handleSendSOSBeacon}
            className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-extrabold text-xs transition shadow-lg shadow-rose-600/30 flex items-center gap-1.5 animate-pulse"
          >
            <Radio className="w-4 h-4" />
            <span>{sosSent ? 'SOS Yuborildi! ✅' : 'SOS Lokatsiya Yuborish'}</span>
          </button>
        </div>
      </div>

      {/* Main Interactive Map Simulator */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Visual Simulated Map Display */}
        <div className="lg:col-span-2 p-6 rounded-3xl bg-slate-950 border border-slate-800 relative min-h-[380px] flex flex-col justify-between overflow-hidden shadow-2xl">
          {/* Grid Background Effect */}
          <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-40 pointer-events-none" />

          {/* Top Status Bar */}
          <div className="relative z-10 flex items-center justify-between bg-slate-900/80 backdrop-blur-md p-3 rounded-2xl border border-slate-800">
            <div className="flex items-center gap-2 text-xs font-extrabold text-emerald-400">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
              <span>GPS Satellit Ulanishi Faol (Precision: 3m)</span>
            </div>
            <span className="text-xs font-mono font-bold text-slate-300">
              {coords?.lat.toFixed(6)}, {coords?.lng.toFixed(6)}
            </span>
          </div>

          {/* Map Centre Marker Animation */}
          <div className="relative z-10 my-auto py-12 text-center space-y-3">
            <div className="relative inline-block">
              <div className="w-20 h-20 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center mx-auto animate-pulse">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-slate-950 shadow-xl font-black text-lg">
                  {activeChild.avatar}
                </div>
              </div>
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-slate-900 text-emerald-300 border border-emerald-500/30 text-[10px] font-black whitespace-nowrap shadow-lg">
                Hozirgi joy: Uy (Xavfsiz Hudud)
              </span>
            </div>
          </div>

          {/* Bottom Speed & Altitude Metrics */}
          <div className="relative z-10 grid grid-cols-3 gap-3">
            <div className="p-3 rounded-2xl bg-slate-900/90 border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 font-bold block">Harakat Tezligi</span>
              <span className="text-sm font-black text-white">0 km/soat (Piyoda)</span>
            </div>
            <div className="p-3 rounded-2xl bg-slate-900/90 border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 font-bold block">Geofence Holati</span>
              <span className="text-sm font-black text-emerald-400">Xavfsiz (100%)</span>
            </div>
            <div className="p-3 rounded-2xl bg-slate-900/90 border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 font-bold block">Batareya Darakchisi</span>
              <span className="text-sm font-black text-cyan-400">82% 🔋</span>
            </div>
          </div>
        </div>

        {/* Safe Zones List */}
        <div className="p-6 rounded-3xl bg-slate-950 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <h3 className="text-xs font-extrabold text-white uppercase tracking-wider">
                Ruxsat Etilgan Xavfsiz Hududlar
              </h3>
            </div>
          </div>

          <div className="space-y-3">
            {safeZones.map((zone) => (
              <div
                key={zone.id}
                className={`p-3.5 rounded-2xl border transition ${
                  zone.isInside
                    ? 'bg-emerald-950/20 border-emerald-500/40 text-slate-200'
                    : 'bg-slate-900 border-slate-800 text-slate-400'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-extrabold text-white flex items-center gap-1.5">
                    <span>{zone.icon}</span> {zone.name}
                  </span>
                  {zone.isInside ? (
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-black border border-emerald-500/30">
                      ICHIDA ✅
                    </span>
                  ) : (
                    <span className="text-[10px] font-bold text-slate-500">Radius: {zone.radiusMeters}m</span>
                  )}
                </div>
                <p className="text-[11px] text-slate-400">{zone.address}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
