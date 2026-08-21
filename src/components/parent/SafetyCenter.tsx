import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  ShieldAlert,
  ShieldCheck,
  PhoneCall,
  AlertTriangle,
  Lock,
  Eye,
  CheckCircle2,
  Bell,
  HeartHandshake,
  Search,
  Globe,
  Sparkles,
  EyeOff,
  Tv,
} from 'lucide-react';

export const SafetyCenter: React.FC = () => {
  const { activeChild, addNotification, addAuditLog } = useApp();

  const [safeSearchEnabled, setSafeSearchEnabled] = useState(true);
  const [cyberbullyingProtection, setCyberbullyingProtection] = useState(true);
  const [gamblingBlocked, setGamblingBlocked] = useState(true);
  const [aiScreenBlurEnabled, setAiScreenBlurEnabled] = useState(true);

  // Search Query History Mock Logs
  const [searchLogs, setSearchLogs] = useState([
    { id: 's1', query: 'Matematika 6-sinf kasrlar darsi', status: 'SAFE', timestamp: '10 daqiqa oldin' },
    { id: 's2', query: 'Python dasturlash bepul darslik', status: 'SAFE', timestamp: '1 soat oldin' },
    { id: 's3', query: 'Bepul GTA 5 yuklab olish virusiz', status: 'SUSPICIOUS', timestamp: 'Bugun 11:20' },
  ]);

  // Screen Blur Safety Logs Mock
  const [screenBlurLogs, setScreenBlurLogs] = useState([
    { id: 'b1', reason: 'Taqiqlangan 18+ kontent va zo‘ravonlik rasmi aniqlandi', action: 'AUTO_BLURRED', timestamp: 'Kecha 21:15' },
    { id: 'b2', reason: 'Onlayn kazino reklama banneri avto-yashirildi', action: 'BANNER_REMOVED', timestamp: 'Bugun 09:40' },
  ]);

  const handleSendSOSAlert = () => {
    addNotification('🚨 SOS Favqulodda Eslatma', `${activeChild.name} ga xavfsizlik eslatmasi yuborildi`, 'SOS');
    addAuditLog('SOS_ALERT_SENT', `Ota-ona ${activeChild.name} ga shoshilinch SOS xabarnoma yubordi`, 'CRITICAL');
    alert(`Favqulodda ogohlantirish ${activeChild.name} ning barcha qurilmalariga yuborildi!`);
  };

  const triggerScreenBlurSimulation = () => {
    const newLog = {
      id: `b_${Date.now()}`,
      reason: 'AI Screen Vision: Ekran sohasida nomaqbul tasvir bloklandi',
      action: 'AUTO_BLURRED',
      timestamp: 'Hozirgina',
    };
    setScreenBlurLogs([newLog, ...screenBlurLogs]);
    addNotification('👁️ AI Screen Blur Ishga Tushdi', 'Ekranda xavfli kontent aniqlandi va lahzada xiralashtirildi!', 'WARNING');
    addAuditLog('AI_SCREEN_BLUR', 'Ekranda xavfli kontent aniqlandi va avto-xiralashtirildi', 'WARNING');
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl mx-auto">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-rose-500 to-red-600 p-0.5 shadow-lg shadow-rose-500/20 flex items-center justify-center">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
              <ShieldAlert className="w-6 h-6 text-rose-400" />
            </div>
          </div>
          <div>
            <h1 className="text-xl font-black text-white">Xavfsizlik, AI Screen Blur & Veb-Filtr</h1>
            <p className="text-xs text-slate-400">
              Kiberbulling, AI ekran xiralashtirish, SafeSearch va onlayn xavflardan 24/7 himoyalash tizimi.
            </p>
          </div>
        </div>

        <button
          onClick={handleSendSOSAlert}
          className="px-5 py-2.5 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-black text-xs transition flex items-center gap-2 shadow-lg shadow-rose-600/30"
        >
          <PhoneCall className="w-4 h-4" />
          <span>Favqulodda SOS Xabar</span>
        </button>
      </div>

      {/* Security Shields Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Cyberbullying Protection */}
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-extrabold text-white text-xs">Kiberbulling Himoyasi</span>
            <input
              type="checkbox"
              checked={cyberbullyingProtection}
              onChange={(e) => setCyberbullyingProtection(e.target.checked)}
              className="w-4 h-4 accent-emerald-500 rounded cursor-pointer"
            />
          </div>
          <p className="text-[11px] text-slate-400">Zaharli so‘zlar va haqoratli chatlarni aniqlash.</p>
          <span className="text-[10px] text-emerald-400 font-bold block">
            {cyberbullyingProtection ? '✅ Faol' : '❌ O‘chirilgan'}
          </span>
        </div>

        {/* SafeSearch */}
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-extrabold text-white text-xs">SafeSearch (Google/YT)</span>
            <input
              type="checkbox"
              checked={safeSearchEnabled}
              onChange={(e) => setSafeSearchEnabled(e.target.checked)}
              className="w-4 h-4 accent-emerald-500 rounded cursor-pointer"
            />
          </div>
          <p className="text-[11px] text-slate-400">Noma’qul qidiruv natijalarini to‘liq filtrlash.</p>
          <span className="text-[10px] text-emerald-400 font-bold block">
            {safeSearchEnabled ? '✅ Qat’iy filtr' : '❌ O‘chirilgan'}
          </span>
        </div>

        {/* AI Screen Vision Blur */}
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-extrabold text-white text-xs">AI Screen Vision Blur</span>
            <input
              type="checkbox"
              checked={aiScreenBlurEnabled}
              onChange={(e) => setAiScreenBlurEnabled(e.target.checked)}
              className="w-4 h-4 accent-emerald-500 rounded cursor-pointer"
            />
          </div>
          <p className="text-[11px] text-slate-400">Ekranda xavfli kadr paydo bo‘lsa xiralashtiradi.</p>
          <span className="text-[10px] text-emerald-400 font-bold block">
            {aiScreenBlurEnabled ? '✅ Avto-Blur Faol' : '❌ O‘chirilgan'}
          </span>
        </div>

        {/* Gambling / Casino Block */}
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-extrabold text-white text-xs">Bukmeker & Kazino Bloki</span>
            <input
              type="checkbox"
              checked={gamblingBlocked}
              onChange={(e) => setGamblingBlocked(e.target.checked)}
              className="w-4 h-4 accent-emerald-500 rounded cursor-pointer"
            />
          </div>
          <p className="text-[11px] text-slate-400">Qimor va tavakkalchilik saytlarini avto-bloklash.</p>
          <span className="text-[10px] text-emerald-400 font-bold block">
            {gamblingBlocked ? '✅ Avto-Bloklangan' : '❌ O‘chirilgan'}
          </span>
        </div>
      </div>

      {/* AI Screen Blur Activity & Web Search Logs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* AI Screen Blur Feed */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <EyeOff className="w-4 h-4 text-rose-400" />
              <h3 className="text-sm font-bold text-white">AI Screen Blur Himoya Jurnali</h3>
            </div>
            <button
              onClick={triggerScreenBlurSimulation}
              className="px-2.5 py-1 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 text-[11px] font-bold border border-rose-500/30 transition"
            >
              + Simulyatsiya qilish
            </button>
          </div>

          <div className="space-y-2">
            {screenBlurLogs.map((log) => (
              <div key={log.id} className="p-3 rounded-2xl bg-slate-950 border border-slate-800 space-y-1 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-extrabold text-rose-400 flex items-center gap-1">
                    <ShieldAlert className="w-3.5 h-3.5" />
                    <span>{log.action}</span>
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono">{log.timestamp}</span>
                </div>
                <p className="text-slate-300">{log.reason}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Web Search Query History */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
            <Search className="w-4 h-4 text-blue-400" />
            <h3 className="text-sm font-bold text-white">Qidiruv Sorovlari Monitori (SafeSearch)</h3>
          </div>

          <div className="space-y-2">
            {searchLogs.map((s) => (
              <div key={s.id} className="p-3 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-2 text-xs">
                <div>
                  <span className="font-bold text-white">"{s.query}"</span>
                  <span className="text-[10px] text-slate-400 block font-mono">{s.timestamp}</span>
                </div>
                <span
                  className={`text-[9px] font-extrabold px-2 py-0.5 rounded uppercase ${
                    s.status === 'SAFE'
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                  }`}
                >
                  {s.status === 'SAFE' ? 'Xavfsiz Sorov' : 'Shubhali Sorov'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
