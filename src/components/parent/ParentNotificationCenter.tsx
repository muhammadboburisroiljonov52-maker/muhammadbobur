import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Bell,
  CheckCheck,
  AlertTriangle,
  CheckCircle,
  Info,
  ShieldAlert,
  Trash2,
  Settings2,
} from 'lucide-react';

export const ParentNotificationCenter: React.FC = () => {
  const { notifications, setNotifications, addAuditLog } = useApp();
  const [filter, setFilter] = useState<'ALL' | 'UNREAD' | 'WARNING'>('ALL');

  const [settings, setSettings] = useState({
    gamingLimitAlerts: true,
    educationalMilestones: true,
    modeChangeAlerts: true,
    emergencySos: true,
  });

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    addAuditLog('NOTIFICATIONS_READ', 'Barcha bildirishnomalar o‘qildi deb belgilandi');
  };

  const clearNotifications = () => {
    setNotifications([]);
    addAuditLog('NOTIFICATIONS_CLEARED', 'Bildirishnomalar tarixi tozalandi');
  };

  const filteredNotifs = notifications.filter((n) => {
    if (filter === 'UNREAD') return !n.read;
    if (filter === 'WARNING') return n.type === 'WARNING' || n.type === 'SOS';
    return true;
  });

  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-[#0f172a]/70 backdrop-blur-xl border border-slate-800/80 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-black text-white">Bildirishnomalar & Ogohlantirishlar</h1>
            <span className="px-2.5 py-0.5 rounded-full bg-blue-500/15 text-blue-300 text-xs font-bold border border-blue-500/30">
              {notifications.filter((n) => !n.read).length} ta yangi
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Farzandlaringizning o‘yin chegaralari, yutuqlari va tizim ogohlantirishlari markazi
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={markAllAsRead}
            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-300 hover:text-white border border-slate-700 text-xs font-bold transition flex items-center gap-1.5"
          >
            <CheckCheck className="w-3.5 h-3.5 text-cyan-400" />
            <span>Hammasini o‘qilgan qilish</span>
          </button>
          <button
            onClick={clearNotifications}
            className="p-2 rounded-xl bg-slate-800 hover:bg-rose-950/60 text-slate-400 hover:text-rose-400 border border-slate-700 transition"
            title="Tozalash"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Notifications List (2 cols) */}
        <div className="lg:col-span-2 space-y-4">
          {/* Filters */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setFilter('ALL')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                filter === 'ALL'
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              Barchasi ({notifications.length})
            </button>
            <button
              onClick={() => setFilter('UNREAD')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                filter === 'UNREAD'
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              O‘qilmaganlar ({notifications.filter((n) => !n.read).length})
            </button>
            <button
              onClick={() => setFilter('WARNING')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                filter === 'WARNING'
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              Ogohlantirishlar
            </button>
          </div>

          {filteredNotifs.length === 0 ? (
            <div className="p-8 rounded-3xl bg-[#0f172a]/40 border border-slate-800/80 text-center text-slate-500 text-xs">
              Hech qanday bildirishnoma mavjud emas.
            </div>
          ) : (
            <div className="space-y-3">
              {filteredNotifs.map((item) => (
                <div
                  key={item.id}
                  className={`p-4 rounded-2xl backdrop-blur-xl border transition flex items-start gap-3.5 shadow-xl ${
                    item.read
                      ? 'bg-[#0f172a]/50 border-slate-800/80 text-slate-300'
                      : 'bg-slate-850/90 border-blue-500/40 text-white ring-1 ring-blue-500/20'
                  }`}
                >
                  <div className="p-2 rounded-xl shrink-0 mt-0.5">
                    {item.type === 'WARNING' && <AlertTriangle className="w-5 h-5 text-amber-400" />}
                    {item.type === 'SUCCESS' && <CheckCircle className="w-5 h-5 text-emerald-400" />}
                    {item.type === 'INFO' && <Info className="w-5 h-5 text-blue-400" />}
                    {item.type === 'SOS' && <ShieldAlert className="w-5 h-5 text-rose-500 animate-bounce" />}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-extrabold text-sm">{item.title}</h4>
                      <span className="text-[10px] font-mono text-slate-500 shrink-0">
                        {item.timestamp}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">{item.message}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Notification Settings (1 col) */}
        <div className="p-6 rounded-3xl bg-[#0f172a]/60 backdrop-blur-xl border border-slate-800/80 shadow-2xl space-y-4 h-fit">
          <div className="flex items-center gap-2">
            <Settings2 className="w-5 h-5 text-blue-400" />
            <h3 className="font-extrabold text-white text-base">Sozlamalar</h3>
          </div>

          <div className="space-y-3.5 text-xs">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-bold text-white block">O‘yin vaqti ogohlantirishlari</span>
                <span className="text-[11px] text-slate-400">45m va 60m chegarasida SMS/Push</span>
              </div>
              <input
                type="checkbox"
                checked={settings.gamingLimitAlerts}
                onChange={(e) => setSettings({ ...settings, gamingLimitAlerts: e.target.checked })}
                className="w-4 h-4 rounded text-blue-600 bg-slate-900 border-slate-700"
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <span className="font-bold text-white block">Ta’lim va Yutuqlar</span>
                <span className="text-[11px] text-slate-400">Dars tugatilganda va yangi darajaga chiqqanda</span>
              </div>
              <input
                type="checkbox"
                checked={settings.educationalMilestones}
                onChange={(e) => setSettings({ ...settings, educationalMilestones: e.target.checked })}
                className="w-4 h-4 rounded text-blue-600 bg-slate-900 border-slate-700"
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <span className="font-bold text-white block">Rejim o‘zgarishlari</span>
                <span className="text-[11px] text-slate-400">Maktab yoki uyqu rejimi faollashganda</span>
              </div>
              <input
                type="checkbox"
                checked={settings.modeChangeAlerts}
                onChange={(e) => setSettings({ ...settings, modeChangeAlerts: e.target.checked })}
                className="w-4 h-4 rounded text-blue-600 bg-slate-900 border-slate-700"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
