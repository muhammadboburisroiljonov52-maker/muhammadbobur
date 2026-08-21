import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { appsApi, ControlledApp, AppCategory, AppStatus } from '../../services/api/appsApi';
import {
  Smartphone,
  ShieldAlert,
  ShieldCheck,
  Ban,
  Clock,
  Search,
  Filter,
  Plus,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  Gamepad2,
  Tv,
  Share2,
  BookOpen,
  Globe,
  MessageCircle,
  Sparkles,
  Lock,
  RotateCcw,
} from 'lucide-react';
import { formatMinutes } from '../../utils/formatters';

export const ParentAppsControl: React.FC = () => {
  const { activeChild, addAuditLog, addNotification, appActivityLogs, logAppActivity } = useApp();
  const [apps, setApps] = useState<ControlledApp[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<AppCategory | 'ALL'>('ALL');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [savedMessage, setSavedMessage] = useState<string | null>(null);

  // New App Form State
  const [newAppName, setNewAppName] = useState('');
  const [newPackageName, setNewPackageName] = useState('');
  const [newCategory, setNewCategory] = useState<AppCategory>('GAMES');
  const [newStatus, setNewStatus] = useState<AppStatus>('RESTRICTED');
  const [newLimit, setNewLimit] = useState(30);
  const [newIcon, setNewIcon] = useState('📱');

  useEffect(() => {
    loadApps();
  }, [activeChild.id]);

  const loadApps = async () => {
    setLoading(true);
    try {
      const res = await appsApi.getApps(activeChild.id);
      if (res.success && res.data) {
        setApps(res.data);
      }
    } catch {
      // Fallback
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (appId: string, appName: string, status: AppStatus) => {
    const updated = apps.map((a) => (a.id === appId ? { ...a, status } : a));
    setApps(updated);
    await appsApi.updateAppStatus(appId, status);
    
    const statusText = status === 'ALLOWED' ? 'Ruxsat berildi' : status === 'RESTRICTED' ? 'Limit bilan cheklandi' : 'To‘liq bloklandi';
    addAuditLog('APP_RULE_CHANGED', `${appName} uchun yangi holat: ${statusText} (${activeChild.name})`);
    addNotification('Ilova qoidasi yangilandi', `${appName} holati o‘zgartirildi: ${statusText}`, 'INFO');
    
    showFeedback(`${appName} holati muvaffaqiyatli o‘zgartirildi`);
  };

  const handleLimitChange = async (appId: string, appName: string, limitMinutes: number) => {
    const updated = apps.map((a) => (a.id === appId ? { ...a, dailyLimitMinutes: limitMinutes } : a));
    setApps(updated);
    await appsApi.updateAppLimit(appId, limitMinutes);
    
    addAuditLog('APP_LIMIT_UPDATED', `${appName} uchun kunlik limit: ${limitMinutes} daqiqa (${activeChild.name})`);
    showFeedback(`${appName} uchun kunlik limit ${limitMinutes} daqiqaga o‘rnatildi`);
  };

  const handleAddApp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAppName.trim()) return;

    const res = await appsApi.addApp({
      name: newAppName.trim(),
      packageName: newPackageName.trim() || `com.app.${Date.now()}`,
      category: newCategory,
      status: newStatus,
      dailyLimitMinutes: newLimit,
      icon: newIcon,
      scheduleActive: false,
    });

    if (res.success && res.data) {
      setApps((prev) => [...prev, res.data!]);
      addAuditLog('APP_ADDED', `Yangi ilova qo‘shildi: ${res.data.name}`);
      addNotification('Yangi ilova nazoratga olindi', `${res.data.name} ilovasi muvaffaqiyatli qo‘shildi.`, 'SUCCESS');
      setIsAddModalOpen(false);
      setNewAppName('');
      setNewPackageName('');
      showFeedback(`${res.data.name} ilovasi nazorat ro‘yxatiga qo‘shildi`);
    }
  };

  const handleDeleteApp = async (appId: string, appName: string) => {
    if (confirm(`"${appName}" ilovasini nazorat ro‘yxatidan o‘chirmoqchimisiz?`)) {
      setApps((prev) => prev.filter((a) => a.id !== appId));
      await appsApi.deleteApp(appId);
      addAuditLog('APP_DELETED', `Ilova ro‘yxatdan olib tashlandi: ${appName}`);
      showFeedback(`${appName} nazorat ro‘yxatidan o‘chirildi`);
    }
  };

  const showFeedback = (msg: string) => {
    setSavedMessage(msg);
    setTimeout(() => setSavedMessage(null), 3000);
  };

  const filteredApps = apps.filter((a) => {
    const matchesSearch = a.name.toLowerCase().includes(searchQuery.toLowerCase()) || a.packageName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = selectedCategory === 'ALL' || a.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const categories: Array<{ id: AppCategory | 'ALL'; label: string; icon: any }> = [
    { id: 'ALL', label: 'Barchasi', icon: Filter },
    { id: 'GAMES', label: 'O‘yinlar', icon: Gamepad2 },
    { id: 'SOCIAL', label: 'Ijtimoiy Tarmoq', icon: Share2 },
    { id: 'VIDEO', label: 'Video & Media', icon: Tv },
    { id: 'EDUCATION', label: 'Ta’lim', icon: BookOpen },
    { id: 'BROWSER', label: 'Brauzerlar', icon: Globe },
    { id: 'COMMUNICATION', label: 'Messenjerlar', icon: MessageCircle },
  ];

  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-[#0f172a]/70 backdrop-blur-xl border border-slate-800/80 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-black text-white">Ilovalar Nazorati (App Limits & Blocking)</h1>
            <span className="px-2.5 py-0.5 rounded-full bg-blue-500/15 text-blue-300 text-xs font-bold border border-blue-500/30">
              {activeChild.name}
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Har bir o‘yin, ijtimoiy tarmoq va dastur uchun alohida vaqt me’yori va ruxsat darajasini boshqaring
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-extrabold text-xs transition shadow-lg shadow-blue-500/25 flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Ilova Qo‘shish</span>
          </button>
        </div>
      </div>

      {savedMessage && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold flex items-center gap-2 animate-fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{savedMessage}</span>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="p-4 rounded-3xl bg-[#0f172a]/60 backdrop-blur-xl border border-slate-800/80 shadow-2xl flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
          {categories.map((c) => {
            const Icon = c.icon;
            const isSelected = selectedCategory === c.id;
            return (
              <button
                key={c.id}
                onClick={() => setSelectedCategory(c.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition flex items-center gap-1.5 shrink-0 ${
                  isSelected
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                    : 'bg-slate-800/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{c.label}</span>
              </button>
            );
          })}
        </div>

        {/* Search input */}
        <div className="relative min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Ilova nomi bo‘yicha izlash..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:border-blue-500 outline-none"
          />
        </div>
      </div>

      {/* Apps Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredApps.map((app) => {
          const isBlocked = app.status === 'BLOCKED';
          const isRestricted = app.status === 'RESTRICTED';
          const isAllowed = app.status === 'ALLOWED';

          return (
            <div
              key={app.id}
              className={`p-5 rounded-3xl backdrop-blur-xl border transition-all duration-200 shadow-xl flex flex-col justify-between ${
                isBlocked
                  ? 'bg-rose-950/20 border-rose-500/30'
                  : isRestricted
                  ? 'bg-[#0f172a]/70 border-slate-800 hover:border-slate-700'
                  : 'bg-emerald-950/15 border-emerald-500/30'
              }`}
            >
              <div>
                {/* Header */}
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="flex items-center gap-3">
                    <div className="text-2xl p-2.5 rounded-2xl bg-slate-800/80 border border-slate-700/60 shadow-inner">
                      {app.icon}
                    </div>
                    <div>
                      <h3 className="font-extrabold text-white text-sm">{app.name}</h3>
                      <span className="text-[10px] text-slate-400 font-mono block truncate max-w-[150px]">
                        {app.packageName}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleDeleteApp(app.id, app.name)}
                    className="p-1 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-950/40 transition"
                    title="O‘chirish"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Today Used Meter */}
                <div className="p-3 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-1.5 mb-4 text-xs">
                  <div className="flex justify-between items-center text-slate-400">
                    <span>Bugun ishlatildi:</span>
                    <span className="text-white font-mono font-bold">
                      {formatMinutes(app.todayUsedMinutes)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-slate-400">
                    <span>Kunlik limit:</span>
                    <span className="font-mono font-bold text-amber-400">
                      {app.dailyLimitMinutes > 0 ? `${app.dailyLimitMinutes} daqiqa` : 'Cheklovsiz'}
                    </span>
                  </div>
                </div>

                {/* Status Toggles: 3 Pill Buttons */}
                <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-slate-900/80 border border-slate-800 mb-4 text-[11px] font-bold">
                  <button
                    onClick={() => handleStatusChange(app.id, app.name, 'ALLOWED')}
                    className={`py-1.5 rounded-xl transition flex items-center justify-center gap-1 ${
                      isAllowed
                        ? 'bg-emerald-600 text-white shadow-md'
                        : 'text-slate-400 hover:text-emerald-300'
                    }`}
                  >
                    <ShieldCheck className="w-3 h-3" />
                    <span>Ruxsat</span>
                  </button>

                  <button
                    onClick={() => handleStatusChange(app.id, app.name, 'RESTRICTED')}
                    className={`py-1.5 rounded-xl transition flex items-center justify-center gap-1 ${
                      isRestricted
                        ? 'bg-amber-600 text-white shadow-md'
                        : 'text-slate-400 hover:text-amber-300'
                    }`}
                  >
                    <Clock className="w-3 h-3" />
                    <span>Limitli</span>
                  </button>

                  <button
                    onClick={() => handleStatusChange(app.id, app.name, 'BLOCKED')}
                    className={`py-1.5 rounded-xl transition flex items-center justify-center gap-1 ${
                      isBlocked
                        ? 'bg-rose-600 text-white shadow-md'
                        : 'text-slate-400 hover:text-rose-300'
                    }`}
                  >
                    <Ban className="w-3 h-3" />
                    <span>Blok</span>
                  </button>
                </div>
              </div>

              {/* Quick Limit Presets (if Restricted) */}
              {isRestricted && (
                <div className="space-y-2 pt-2 border-t border-slate-800/80">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
                    Tezkor Limit Tanlash:
                  </span>
                  <div className="flex items-center gap-1.5">
                    {[15, 30, 45, 60].map((mins) => (
                      <button
                        key={mins}
                        onClick={() => handleLimitChange(app.id, app.name, mins)}
                        className={`flex-1 py-1 rounded-lg text-[11px] font-bold font-mono transition ${
                          app.dailyLimitMinutes === mins
                            ? 'bg-blue-600 text-white border border-blue-400'
                            : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white'
                        }`}
                      >
                        {mins}m
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* App Activity History Feed & Real-time Simulator */}
      <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
          <div>
            <h3 className="text-sm font-black text-white flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-blue-400" />
              <span>Ilovalar O‘zgarish Jurnali & Yuklash Monitori</span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Farzand tomonidan yangi yuklab olingan, o‘chirilgan yoki bloklangan ilovalar tarixi.
            </p>
          </div>

          {/* Quick Simulation Buttons for Parent/Evaluator Testing */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() =>
                logAppActivity(
                  'Brawl Stars',
                  'com.supercell.brawlstars',
                  'INSTALLED',
                  'O‘yin',
                  '🎮',
                  'Play Market orqali yuklab olindi (180MB)'
                )
              }
              className="px-3 py-1.5 rounded-xl bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/30 text-blue-300 text-xs font-bold transition"
            >
              + Simulyatsiya: Ilova Yuklandi
            </button>
            <button
              onClick={() =>
                logAppActivity(
                  'Roblox',
                  'com.roblox.client',
                  'UNINSTALLED',
                  'O‘yin',
                  '🕹️',
                  'Farzand qurilmasidan o‘chirildi'
                )
              }
              className="px-3 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/30 text-amber-300 text-xs font-bold transition"
            >
              - Simulyatsiya: Ilova O‘chirildi
            </button>
            <button
              onClick={() =>
                logAppActivity(
                  'Instagram',
                  'com.instagram.android',
                  'BLOCKED_ATTEMPT',
                  'Ijtimoiy Tarmoq',
                  '📷',
                  'Ota-ona chegarasi tufayli rad etildi'
                )
              }
              className="px-3 py-1.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/30 text-rose-300 text-xs font-bold transition"
            >
              🚫 Simulyatsiya: Taqiqlangan Ilova
            </button>
          </div>
        </div>

        <div className="space-y-2.5">
          {appActivityLogs.length === 0 ? (
            <p className="text-xs text-slate-500 text-center py-4">Hozircha ilovalar o‘zgarishi qayd etilmadi.</p>
          ) : (
            appActivityLogs.map((log) => (
              <div
                key={log.id}
                className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800 flex items-center justify-between gap-3 text-xs"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl p-2 rounded-xl bg-slate-900 border border-slate-800">
                    {log.icon || '📱'}
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-white">{log.appName}</h4>
                      <span className="text-[10px] text-slate-400 font-mono">({log.packageName})</span>
                      <span
                        className={`text-[9px] font-black px-2 py-0.5 rounded-md uppercase ${
                          log.action === 'INSTALLED'
                            ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                            : log.action === 'UNINSTALLED'
                            ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                            : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                        }`}
                      >
                        {log.action === 'INSTALLED'
                          ? 'Yangi Yuklandi'
                          : log.action === 'UNINSTALLED'
                          ? 'O‘chirib yuborildi'
                          : 'Taqiqlangan Ilova'}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-0.5">{log.details}</p>
                  </div>
                </div>

                <span className="text-[10px] text-slate-500 font-mono shrink-0">{log.timestamp}</span>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Add App Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-[#0f172a] border border-slate-700 rounded-3xl p-6 shadow-2xl animate-scale-up space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-base font-black text-white">Yangi Ilovani Nazoratga Qo‘shish</h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddApp} className="space-y-4 text-xs">
              <div>
                <label className="text-slate-300 font-bold block mb-1">Ilova Nomi:</label>
                <input
                  type="text"
                  required
                  placeholder="Masalan: Minecraft, Clash Royale"
                  value={newAppName}
                  onChange={(e) => setNewAppName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-300 font-bold block mb-1">Kategoriya:</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as AppCategory)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white"
                  >
                    <option value="GAMES">🎮 O‘yinlar</option>
                    <option value="SOCIAL">📱 Ijtimoiy Tarmoq</option>
                    <option value="VIDEO">📺 Video & Media</option>
                    <option value="EDUCATION">🚀 Ta’lim</option>
                    <option value="BROWSER">🌐 Brauzer</option>
                    <option value="COMMUNICATION">✈️ Messenjer</option>
                    <option value="ENTERTAINMENT">🎭 Ko‘ngilochar</option>
                  </select>
                </div>

                <div>
                  <label className="text-slate-300 font-bold block mb-1">Boshlang‘ich Holat:</label>
                  <select
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value as AppStatus)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white"
                  >
                    <option value="RESTRICTED">Limit bilan ruxsat</option>
                    <option value="ALLOWED">Cheklovsiz ruxsat</option>
                    <option value="BLOCKED">To‘liq bloklash</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-slate-300 font-bold block mb-1">Kunlik Limit (daqiqa):</label>
                <input
                  type="number"
                  min="5"
                  max="180"
                  value={newLimit}
                  onChange={(e) => setNewLimit(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white font-mono"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-bold hover:bg-slate-700"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold shadow-lg shadow-blue-500/25"
                >
                  Ilovani Qo‘shish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
