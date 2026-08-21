import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useLanguage } from '../../contexts/LanguageContext';
import {
  Shield,
  Clock,
  Smartphone,
  Sparkles,
  Gamepad2,
  BookOpen,
  Lock,
  Unlock,
  AlertTriangle,
  ChevronRight,
  TrendingUp,
  TrendingDown,
  BrainCircuit,
  ShieldCheck,
  Plus,
  Eye,
  Award,
  Flame,
  Activity,
  CheckCircle2,
  Calendar,
  Zap,
  Info,
  ChevronDown,
  ChevronUp,
  MessageSquare,
  Bot,
  Send,
  MapPin,
  FileText,
  Sliders,
  Battery,
  Wifi,
  Bell,
  RefreshCw,
  QrCode,
  Users,
} from 'lucide-react';
import {
  formatMinutes,
  formatPercentage,
  formatDuration,
  formatXP,
  clamp,
  safeDivide,
} from '../../utils/formatters';
import { calculateDigitalWellbeingScore } from '../../utils/calculations';
import { SmartPostLoginSetupWidget } from './SmartPostLoginSetupWidget';
import { DeviceConnectionModal } from './DeviceConnectionModal';

interface ParentOverviewProps {
  onNavigateTab?: (tab: string) => void;
  onNavigate?: (tab: string) => void;
}

export const ParentOverview: React.FC<ParentOverviewProps> = ({ onNavigateTab, onNavigate }) => {
  const {
    childrenList,
    activeChild,
    setActiveChild,
    setActiveChildId,
    gamingRules,
    currentRuleEvaluation,
    setChildMode,
    simulateStudyTimeAdd,
    isDemoMode,
    toggleDemoMode,
    pairedDevices,
    authorizedDevices,
    requestDeviceRestriction,
    notifications,
  } = useApp();

  const { t } = useLanguage();

  const [showScoreExplainer, setShowScoreExplainer] = useState(false);
  const [restrictionPending, setRestrictionPending] = useState(false);
  const [analyticsFilter, setAnalyticsFilter] = useState<'week' | 'month'>('week');
  const [quickActionToast, setQuickActionToast] = useState<string | null>(null);
  const [isDeviceConnectionModalOpen, setIsDeviceConnectionModalOpen] = useState(false);
  const [pairingChildId, setPairingChildId] = useState<string | undefined>(undefined);

  const handleOpenDeviceConnection = (childId?: string) => {
    setPairingChildId(childId || activeChild?.id);
    setIsDeviceConnectionModalOpen(true);
  };

  const navigate = (tab: string) => {
    if (typeof onNavigateTab === 'function') {
      onNavigateTab(tab);
    } else if (typeof onNavigate === 'function') {
      onNavigate(tab);
    } else {
      window.location.hash = tab;
    }
  };

  // AI Assistant Chat interactive state
  const [aiChatInput, setAiChatInput] = useState('');
  const [aiMessages, setAiMessages] = useState<Array<{ sender: 'user' | 'ai'; text: string; time: string }>>([
    {
      sender: 'ai',
      text: `${t('chat.welcome_prefix', 'Salom! Men sizning AI Maslahatchingizman.')} ${activeChild?.name || 'Farzandlaringiz'}${t('chat.welcome_suffix', 'ning bugungi faoliyati va ta’lim ritmi juda yaxshi rivojlanmoqda.')}`,
      time: 'Hozir',
    },
  ]);
  const [isAiTyping, setIsAiTyping] = useState(false);

  // Digital Wellbeing calculation
  const wellbeing = calculateDigitalWellbeingScore(activeChild, gamingRules);

  // Safe Stats derived from active child
  const gamingMinutes = activeChild?.todayStats?.gamingMinutes ?? 0;
  const learningMinutes = activeChild?.todayStats?.learningMinutes ?? 0;
  const activityMinutes = activeChild?.todayStats?.activityMinutes ?? 0;
  const screenTimeMinutes = activeChild?.todayStats?.screenTimeMinutes ?? 0;
  const dailyLimit = gamingRules?.dailyGamingLimitMinutes || 60;
  const remainingMinutes = Math.max(0, dailyLimit - gamingMinutes);
  const gamingPct = clamp(Math.round(safeDivide(gamingMinutes, dailyLimit, 0) * 100), 0, 100);

  const activeDevice = pairedDevices.find((d) => d.childId === activeChild.id) || pairedDevices[0];

  const triggerToast = (msg: string) => {
    setQuickActionToast(msg);
    setTimeout(() => setQuickActionToast(null), 3000);
  };

  const handleOpenPairing = (childId?: string) => {
    setPairingChildId(childId || activeChild.id);
    setIsDeviceConnectionModalOpen(true);
  };

  const handleRemoteLock = async () => {
    setRestrictionPending(true);
    try {
      if (activeDevice) {
        await requestDeviceRestriction(activeDevice.id, 'LOCK_NOW', 'Ota-ona tomonidan tezkor bloklash');
      }
      setChildMode('RESTRICTED' as any);
      triggerToast(t('toast.device_locked', 'Qurilma muvaffaqiyatli bloklandi!'));
    } catch (e) {
      console.error(e);
      triggerToast(t('toast.error_occurred', 'Xatolik yuz berdi'));
    } finally {
      setRestrictionPending(false);
    }
  };

  const handleAiSend = (customPrompt?: string) => {
    const query = customPrompt || aiChatInput;
    if (!query.trim()) return;

    const timeStr = new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' });
    setAiMessages((prev) => [...prev, { sender: 'user', text: query, time: timeStr }]);
    if (!customPrompt) setAiChatInput('');
    setIsAiTyping(true);

    setTimeout(() => {
      let reply = '';
      const q = query.toLowerCase();
      if (q.includes('qanday kun') || q.includes('bugun') || q.includes('today') || q.includes('how')) {
        reply = `${activeChild.name} bugun ${learningMinutes} daqiqa ta’lim bilan shug‘ullandi va ${gamingMinutes} daqiqa o‘yin o‘ynadi. Raqamli salomatlik ko‘rsatkichi: ${wellbeing.totalScore}/100.`;
      } else if (q.includes('ekran vaqti') || q.includes('oshib ketdi') || q.includes('screen')) {
        reply = `Ekran vaqti me’yorda (${Math.round(screenTimeMinutes / 60)} soat ${screenTimeMinutes % 60} daqiqa). O‘yin limiti (${dailyLimit} daq) oshib ketmagan.`;
      } else if (q.includes('ilovalar') || q.includes('o‘rnatildi') || q.includes('apps')) {
        reply = `Oxirgi 24 soat ichida hech qanday xavfli ilova aniqlanmadi. Yosh Avlod va Duolingo eng faol ishlatildi.`;
      } else if (q.includes('hisobot') || q.includes('report')) {
        reply = `Haftalik jamlangan hisobot tayyor. O‘qish vaqti o‘tgan haftaga nisbatan 24% ga oshgan.`;
      } else {
        reply = `Tahlil natijalariga ko‘ra, ${activeChild.name}ning bugungi intizomi a’lo darajada. Dars va o‘yin balansi to‘liq nazoratda!`;
      }

      setAiMessages((prev) => [...prev, { sender: 'ai', text: reply, time: 'Hozir' }]);
      setIsAiTyping(false);
    }, 800);
  };

  // Timeline real-time activities
  const timelineActivities = [
    { time: '08:30', title: 'Matematika darsi', duration: '45 daqiqa', category: t('dash.learning', 'Ta’lim'), icon: BookOpen, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
    { time: '09:45', title: 'Duolingo English', duration: '20 daqiqa', category: t('dash.learning', 'Ta’lim'), icon: Award, color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
    { time: '10:15', title: 'YouTube Edu', duration: '30 daqiqa', category: 'Media', icon: Activity, color: 'text-blue-400', bg: 'bg-blue-500/10' },
    { time: '12:40', title: 'Minecraft (Ta’limiy)', duration: '35 daqiqa', category: t('dash.gaming', 'O‘yin'), icon: Gamepad2, color: 'text-amber-400', bg: 'bg-amber-500/10' },
    { time: '14:20', title: 'Kitob o‘qish (Alpomish)', duration: '25 daqiqa', category: 'Mutolaa', icon: BookOpen, color: 'text-purple-400', bg: 'bg-purple-500/10' },
  ];

  // Quick Action triggers
  const quickActionsList = [
    { id: 'face-eye', title: 'Face & Eye AI', desc: 'Ko‘z & holat tahlili', icon: Eye, color: 'from-cyan-500 to-blue-600', action: () => navigate('face-eye-wellness') },
    { id: 'screen-time', title: t('actions.screen_time', 'Ekran Vaqti'), desc: t('actions.screen_time_desc', 'Vaqtni sozlash'), icon: Clock, color: 'from-blue-600 to-cyan-600', action: () => navigate('screen-time') },
    { id: 'gaming-limit', title: t('actions.gaming_limit', 'O‘yin Cheklovi'), desc: t('actions.gaming_limit_desc', 'Limit belgilash'), icon: Gamepad2, color: 'from-amber-600 to-orange-600', action: () => navigate('gaming-control') },
    { id: 'location', title: t('actions.location', 'Joylashuv'), desc: t('actions.location_desc', 'Xaritada ko‘rish'), icon: MapPin, color: 'from-emerald-600 to-teal-600', action: () => triggerToast(`${activeChild.name}ning joylashuvi: Toshkent, Chilonzor (Maktab zonasi)`) },
    { id: 'study-mode', title: t('actions.study_mode', 'Dars Rejimi'), desc: t('actions.study_mode_desc', 'Darhol yoqish'), icon: BookOpen, color: 'from-indigo-600 to-violet-600', action: () => { setChildMode('STUDY_MODE'); triggerToast('Dars rejimi yoqildi! 🎓'); } },
    { id: 'message', title: t('actions.send_message', 'Xabar Yuborish'), desc: t('actions.send_message_desc', 'Qurilmaga bildirishnoma'), icon: MessageSquare, color: 'from-pink-600 to-rose-600', action: () => triggerToast('Farzand qurilmasiga ota-ona eslatmasi yuborildi') },
    { id: 'report', title: t('actions.report', 'Hisobot'), desc: t('actions.report_desc', 'PDF eksport'), icon: FileText, color: 'from-cyan-600 to-blue-700', action: () => navigate('report-generator') },
    { id: 'ai-analysis', title: t('actions.ai_analysis', 'AI Tahlil'), desc: t('actions.ai_analysis_desc', 'Chuqur insaytlar'), icon: Sparkles, color: 'from-purple-600 to-fuchsia-600', action: () => navigate('weekly-report') },
    { id: 'security', title: t('actions.emergency_lock', 'Xavfsizlik'), desc: t('actions.emergency_lock_desc', 'Tezkor bloklash'), icon: ShieldCheck, color: 'from-red-600 to-rose-700', action: handleRemoteLock },
  ];

  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto pb-12">
      {/* Quick Action Toast notification */}
      {quickActionToast && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-3 rounded-2xl bg-cyan-500 text-black font-extrabold text-xs shadow-[0_0_30px_rgba(0,217,255,0.4)] flex items-center gap-2 animate-bounce">
          <CheckCircle2 className="w-4 h-4" />
          <span>{quickActionToast}</span>
        </div>
      )}

      {/* Demo / Real Status Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 rounded-2xl bg-[#0D1428] border border-[rgba(0,217,255,0.15)] text-xs text-slate-300 shadow-md">
        <div className="flex items-center gap-2">
          <span className={`w-2.5 h-2.5 rounded-full ${isDemoMode ? 'bg-amber-400 animate-pulse' : 'bg-emerald-400'}`} />
          <span className="font-bold">
            {isDemoMode ? t('status.demo_mode', '🟡 Test / Demo Rejimi') : t('status.real_system', '🟢 Real Autentifikatsiyalangan Tizim')}
          </span>
          <span className="text-slate-500 hidden sm:inline">
            — {isDemoMode ? t('status.demo_desc', 'Namuna ko‘rsatkichlari ko‘rsatilmoqda') : t('status.real_desc', 'Jonli telemetriya faol')}
          </span>
        </div>
        <button
          onClick={toggleDemoMode}
          className="px-3 py-1 rounded-xl bg-slate-800 hover:bg-cyan-500/20 text-cyan-300 font-mono text-[11px] font-bold border border-slate-700 hover:border-cyan-500/40 transition"
        >
          {isDemoMode ? t('status.switch_to_real', 'Real Ma’lumotlarga O‘tish') : t('status.switch_to_demo', 'Demo Rejimiga O‘tish')}
        </button>
      </div>

      {/* Smart Setup Progress Checklist Widget */}
      <SmartPostLoginSetupWidget
        onOpenFullSetup={() => {
          window.location.hash = 'onboarding';
          window.location.reload();
        }}
      />

      {/* MAIN HERO WELCOME CARD */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#0D1428] border border-[rgba(0,217,255,0.18)] shadow-[0_0_40px_rgba(0,217,255,0.06)] relative overflow-hidden space-y-5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-cyan-500/10 via-blue-600/10 to-transparent rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5 flex-wrap">
              <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Xayrli kun, Ota-ona 👋
              </h1>
              <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-bold border border-cyan-500/40 flex items-center gap-1.5 shadow-[0_0_15px_rgba(0,217,255,0.2)]">
                <Sparkles className="w-3.5 h-3.5 text-cyan-300 animate-pulse" />
                AI Command Center
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
              Bugun oilangizning raqamli hayoti qanday?
            </p>
          </div>

          {/* Farzand Switcher Pills & Pairing CTA */}
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-2 bg-[#090E20] p-1.5 rounded-2xl border border-slate-800 backdrop-blur-md overflow-x-auto max-w-full">
              {childrenList.map((c) => {
                const isSelected = activeChild.id === c.id;
                return (
                  <button
                    key={c.id}
                    onClick={() => setActiveChild(c)}
                    className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all shrink-0 ${
                      isSelected
                        ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-[0_0_20px_rgba(0,217,255,0.3)] border border-cyan-400/40'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                    }`}
                  >
                    <span className="text-base">{c.avatar}</span>
                    <span>{c.name}</span>
                    <span className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-white' : 'bg-emerald-400'}`} />
                  </button>
                );
              })}
            </div>

            <button
              id="open-connected-devices-modal-btn"
              onClick={() => handleOpenDeviceConnection()}
              className="px-4 py-2.5 rounded-2xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/40 text-cyan-300 text-xs font-bold flex items-center gap-2 transition hover:scale-105 shadow-lg shadow-cyan-500/10"
            >
              <QrCode className="w-4 h-4 text-cyan-400" />
              <span>+ Qurilma ulash</span>
            </button>
          </div>
        </div>

        {/* TOP METRICS SUMMARY BAR / PILLS */}
        <div className="relative z-10 grid grid-cols-2 sm:grid-cols-5 gap-2.5 pt-2 border-t border-slate-800/80">
          <div className="p-2.5 rounded-xl bg-[#070B18]/80 border border-slate-800 flex items-center gap-2">
            <Users className="w-4 h-4 text-cyan-400 shrink-0" />
            <div className="text-[11px] leading-tight">
              <span className="text-slate-400 block text-[10px]">Farzandlar:</span>
              <span className="font-black text-white font-mono">{childrenList.length} ta faol</span>
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-[#070B18]/80 border border-slate-800 flex items-center gap-2">
            <Clock className="w-4 h-4 text-blue-400 shrink-0" />
            <div className="text-[11px] leading-tight">
              <span className="text-slate-400 block text-[10px]">Screen Time:</span>
              <span className="font-black text-cyan-300 font-mono">
                {Math.floor(screenTimeMinutes / 60)}s {screenTimeMinutes % 60}d / 4s
              </span>
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-[#070B18]/80 border border-slate-800 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-emerald-400 shrink-0" />
            <div className="text-[11px] leading-tight">
              <span className="text-slate-400 block text-[10px]">Ta'lim:</span>
              <span className="font-black text-emerald-300 font-mono">
                {Math.floor(learningMinutes / 60)}s {learningMinutes % 60}d
              </span>
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-[#070B18]/80 border border-slate-800 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-green-400 shrink-0" />
            <div className="text-[11px] leading-tight">
              <span className="text-slate-400 block text-[10px]">Xavfsizlik:</span>
              <span className="font-black text-green-300 font-mono">98% Himoyalangan</span>
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-[#070B18]/80 border border-slate-800 flex items-center gap-2 col-span-2 sm:col-span-1">
            <Bot className="w-4 h-4 text-purple-400 shrink-0" />
            <div className="text-[11px] leading-tight">
              <span className="text-slate-400 block text-[10px]">AI Insight:</span>
              <span className="font-black text-purple-300 font-mono">3 ta yangi tavsiya</span>
            </div>
          </div>
        </div>
      </div>

      {/* 4 PREMIUM KPI CARDS WITH SPARKLINES */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {/* KPI 1: Ekran Vaqti */}
        <div className="p-5 rounded-3xl bg-[#0D1428] border border-cyan-500/20 hover:border-cyan-500/50 shadow-[0_0_25px_rgba(0,217,255,0.08)] transition-all hover:scale-[1.01] flex flex-col justify-between group">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{t('dash.screen_time', 'Ekran Vaqti')}</span>
              <div className="w-8 h-8 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-cyan-400">
                <Clock className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-3">
              <span className="text-2xl sm:text-3xl font-black text-white font-mono tracking-tight block">
                {Math.floor(screenTimeMinutes / 60)}s {screenTimeMinutes % 60}d
              </span>
              <div className="flex items-center gap-1 mt-1 text-emerald-400 text-xs font-bold">
                <TrendingDown className="w-3.5 h-3.5" />
                <span>↓ 18% {t('dash.vs_yesterday', 'kechagiga nisbatan')}</span>
              </div>
            </div>
          </div>
          {/* Mini sparkline svg */}
          <div className="mt-4 pt-2 border-t border-slate-800/80 flex items-end justify-between h-8 gap-1">
            {[30, 45, 60, 50, 40, 35, 25].map((val, i) => (
              <div
                key={i}
                className="flex-1 bg-cyan-500/30 group-hover:bg-cyan-400 rounded-t transition-all"
                style={{ height: `${val}%` }}
              />
            ))}
          </div>
        </div>

        {/* KPI 2: O'qish Vaqti */}
        <div className="p-5 rounded-3xl bg-[#0D1428] border border-emerald-500/20 hover:border-emerald-500/50 shadow-[0_0_25px_rgba(0,214,143,0.08)] transition-all hover:scale-[1.01] flex flex-col justify-between group">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{t('dash.learning_time', 'O‘qish Vaqti')}</span>
              <div className="w-8 h-8 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <BookOpen className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-3">
              <span className="text-2xl sm:text-3xl font-black text-white font-mono tracking-tight block">
                {Math.floor(learningMinutes / 60)}s {learningMinutes % 60}d
              </span>
              <div className="flex items-center gap-1 mt-1 text-emerald-400 text-xs font-bold">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>↑ 24% {t('dash.growth', 'o‘sish')}</span>
              </div>
            </div>
          </div>
          <div className="mt-4 pt-2 border-t border-slate-800/80 flex items-end justify-between h-8 gap-1">
            {[20, 35, 40, 60, 75, 80, 95].map((val, i) => (
              <div
                key={i}
                className="flex-1 bg-emerald-500/30 group-hover:bg-emerald-400 rounded-t transition-all"
                style={{ height: `${val}%` }}
              />
            ))}
          </div>
        </div>

        {/* KPI 3: O'yin Vaqti */}
        <div className="p-5 rounded-3xl bg-[#0D1428] border border-amber-500/20 hover:border-amber-500/50 shadow-[0_0_25px_rgba(255,159,28,0.08)] transition-all hover:scale-[1.01] flex flex-col justify-between group">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{t('dash.gaming_time', 'O‘yin Vaqti')}</span>
              <div className="w-8 h-8 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Gamepad2 className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-3">
              <span className="text-2xl sm:text-3xl font-black text-white font-mono tracking-tight block">
                {Math.floor(gamingMinutes / 60)}s {gamingMinutes % 60}d
              </span>
              <div className="flex items-center gap-1 mt-1 text-amber-400 text-xs font-bold">
                <TrendingDown className="w-3.5 h-3.5" />
                <span>↓ 12% limit: {dailyLimit}d</span>
              </div>
            </div>
          </div>
          <div className="mt-4 pt-2 border-t border-slate-800/80 flex items-end justify-between h-8 gap-1">
            {[50, 45, 60, 55, 40, 35, 30].map((val, i) => (
              <div
                key={i}
                className="flex-1 bg-amber-500/30 group-hover:bg-amber-400 rounded-t transition-all"
                style={{ height: `${val}%` }}
              />
            ))}
          </div>
        </div>

        {/* KPI 4: Raqamli Balans */}
        <div className="p-5 rounded-3xl bg-[#0D1428] border border-purple-500/20 hover:border-purple-500/50 shadow-[0_0_25px_rgba(168,85,247,0.08)] transition-all hover:scale-[1.01] flex flex-col justify-between group">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{t('dash.digital_balance', 'Raqamli Balans')}</span>
              <div className="w-8 h-8 rounded-xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-purple-400">
                <BrainCircuit className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-3">
              <span className="text-2xl sm:text-3xl font-black text-white font-mono tracking-tight block">
                {wellbeing.totalScore}/100
              </span>
              <div className="flex items-center gap-1 mt-1 text-cyan-300 text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>{t('dash.great_indicator', 'Ajoyib ko‘rsatkich!')}</span>
              </div>
            </div>
          </div>
          <div className="mt-4 pt-2 border-t border-slate-800/80 flex items-end justify-between h-8 gap-1">
            {[65, 70, 75, 78, 82, 85, 88].map((val, i) => (
              <div
                key={i}
                className="flex-1 bg-purple-500/30 group-hover:bg-purple-400 rounded-t transition-all"
                style={{ height: `${val}%` }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* 8 GLOWING CIRCULAR QUICK ACTIONS ("Tezkor amallar") */}
      <div className="p-6 rounded-3xl bg-[#0D1428] border border-slate-800 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-cyan-400" />
            <h3 className="text-base font-black text-white">{t('overview.quick_actions', 'Tezkor Amallar')}</h3>
          </div>
          <span className="text-xs text-slate-400 font-mono">{t('overview.all_commands_active', 'Barcha buyruqlar faol')}</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {quickActionsList.map((qa) => {
            const Icon = qa.icon;
            return (
              <button
                key={qa.id}
                onClick={qa.action}
                className="p-3.5 rounded-2xl bg-[#090E20] hover:bg-slate-800/90 border border-slate-800 hover:border-cyan-500/40 transition-all flex flex-col items-center text-center gap-2 group hover:scale-105"
              >
                <div className={`w-11 h-11 rounded-2xl bg-gradient-to-tr ${qa.color} p-0.5 flex items-center justify-center text-white shadow-lg group-hover:shadow-[0_0_20px_rgba(0,217,255,0.4)] transition`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold text-white group-hover:text-cyan-300 block transition">
                    {qa.title}
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">
                    {qa.desc}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* MIDDLE SECTION: CHILDREN STATUS & AI INSIGHT */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Children Status Cards ("Farzandlarim holati") */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-black text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-400" />
              {t('overview.children_status', 'Farzandlarim Holati')}
            </h3>
            <button
              onClick={() => navigate('children')}
              className="text-xs font-bold text-cyan-400 hover:underline flex items-center gap-1"
            >
              {t('overview.view_all', 'Barchasini ko‘rish')} <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {childrenList.map((child) => (
              <div
                key={child.id}
                onClick={() => setActiveChild(child)}
                className={`p-5 rounded-3xl bg-[#0D1428] border transition-all cursor-pointer ${
                  activeChild.id === child.id
                    ? 'border-cyan-500/60 shadow-[0_0_30px_rgba(0,217,255,0.15)] bg-gradient-to-b from-[#0D1428] to-[#0A1226]'
                    : 'border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-2xl shadow-md">
                      {child.avatar}
                    </div>
                    <div>
                      <h4 className="text-sm font-black text-white flex items-center gap-1.5">
                        <span>{child.name}</span>
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      </h4>
                      <p className="text-[11px] text-slate-400">
                        {child.grade}-sinf • {child.age} yosh
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                    Lv.{child.currentLevel}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-slate-800/80 text-center">
                  <div className="p-2 rounded-xl bg-slate-900/60">
                    <span className="text-[10px] text-slate-400 block">{t('dash.learning', 'O‘qish')}</span>
                    <span className="text-xs font-black text-emerald-400 font-mono">
                      {child.todayStats?.learningMinutes ?? 45}d
                    </span>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-900/60">
                    <span className="text-[10px] text-slate-400 block">{t('dash.gaming', 'O‘yin')}</span>
                    <span className="text-xs font-black text-amber-400 font-mono">
                      {child.todayStats?.gamingMinutes ?? 25}d
                    </span>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-900/60">
                    <span className="text-[10px] text-slate-400 block">{t('dash.streak', 'Streak')}</span>
                    <span className="text-xs font-black text-cyan-400 font-mono flex items-center justify-center gap-0.5">
                      <Flame className="w-3 h-3 text-amber-400 fill-amber-400" /> {child.streakDays}k
                    </span>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400">
                  {authorizedDevices.some((d) => d.childId === child.id) ? (
                    <>
                      <span className="flex items-center gap-1 text-slate-300">
                        <Smartphone className="w-3 h-3 text-cyan-400" />
                        <span>{authorizedDevices.find((d) => d.childId === child.id)?.deviceName || 'Ulangan Qurilma'}</span>
                      </span>
                      <span className="text-emerald-400 font-bold flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        Faol monitor
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="flex items-center gap-1 text-slate-500">
                        <Smartphone className="w-3 h-3 text-slate-600" />
                        <span>Qurilma ulanmagan</span>
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOpenDeviceConnection(child.id);
                        }}
                        className="text-[10px] text-cyan-400 font-bold hover:underline"
                      >
                        + Ulash
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}

            {/* Add Child Card */}
            <div
              onClick={() => navigate('children')}
              className="p-5 rounded-3xl bg-[#090E20] border border-dashed border-slate-700 hover:border-cyan-500/60 flex flex-col items-center justify-center text-center gap-2 cursor-pointer transition group"
            >
              <div className="w-12 h-12 rounded-2xl bg-slate-800 group-hover:bg-cyan-500/20 flex items-center justify-center text-slate-400 group-hover:text-cyan-300 transition">
                <Plus className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-bold text-white group-hover:text-cyan-300 block">
                  {t('overview.add_child', '+ Yangi Farzand Qo‘shish')}
                </span>
                <span className="text-[10px] text-slate-500">{t('overview.add_child_desc', 'Profil yaratish va qurilma ulash')}</span>
              </div>
            </div>
          </div>
        </div>

        {/* AI TAVSIYA CARD WITH ROBOT ORB */}
        <div className="p-6 rounded-3xl bg-[#0D1428] border border-cyan-500/30 shadow-[0_0_30px_rgba(0,217,255,0.1)] flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-500 to-purple-600 flex items-center justify-center text-white shadow-md">
                  <Bot className="w-4 h-4" />
                </div>
                <h3 className="text-base font-black text-white">{t('overview.ai_recommendation', 'AI Tavsiya')}</h3>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                PRO INSIGHT
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-[#090E20] border border-slate-800 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-cyan-300">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>{activeChild.name}ning bugungi ritmi</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                "{activeChild.name} bugun matematika darsida ajoyib natija ko‘rsatmoqda. O‘qish ritmini shu tarzda davom ettirish va kechki 21:00 dan keyin o‘yin vaqtini cheklash tavsiya qilinadi."
              </p>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center gap-2">
            <button
              onClick={() => navigate('weekly-report')}
              className="flex-1 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 transition"
            >
              {t('ui.view_details', 'Batafsil ko‘rish')}
            </button>
            <button
              onClick={() => triggerToast('Yangi pedagogik tavsiya shakllantirildi')}
              className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 text-xs font-bold text-white shadow-lg shadow-cyan-500/20 transition"
            >
              {t('ui.give_advice', 'Tavsiya ber')}
            </button>
          </div>
        </div>
      </div>

      {/* LOWER SECTION: ACTIVITY TIMELINE & AI ASSISTANT CHAT */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Real-time Activity Timeline ("Bugungi faoliyat") */}
        <div className="p-6 rounded-3xl bg-[#0D1428] border border-slate-800 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-cyan-400" />
              <h3 className="text-base font-black text-white">{t('overview.daily_activity', 'Bugungi Faoliyat')}</h3>
            </div>
            <span className="text-[11px] font-mono text-slate-400">{t('overview.live_timeline', 'Jonli Timeline')}</span>
          </div>

          <div className="space-y-3">
            {timelineActivities.map((act, idx) => {
              const Icon = act.icon;
              return (
                <div
                  key={idx}
                  className="p-3 rounded-2xl bg-[#090E20] border border-slate-800/80 flex items-center justify-between hover:border-cyan-500/30 transition"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-xl ${act.bg} flex items-center justify-center ${act.color}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-white block">{act.title}</span>
                      <span className="text-[10px] text-slate-400 font-mono">{act.time} • {act.duration}</span>
                    </div>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${act.bg} ${act.color} border border-current/20`}>
                    {act.category}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* AI PARENT ASSISTANT CHAT PANEL */}
        <div className="lg:col-span-2 p-6 rounded-3xl bg-[#0D1428] border border-purple-500/20 shadow-xl flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-purple-500/25">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-white flex items-center gap-2">
                    <span>{t('overview.ai_chat_title', 'AI Parent Assistant')}</span>
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/40">
                      BETA
                    </span>
                  </h3>
                  <p className="text-[10px] text-slate-400">OpenCode AI Engine orqali ishlamoqda</p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-bold text-slate-300 font-mono">Online</span>
              </div>
            </div>

            {/* Quick Prompt Suggestions */}
            <div className="flex items-center gap-1.5 py-3 overflow-x-auto">
              {[
                "Bugun farzandlarim qanday kun o'tkazdi?",
                "Kimning ekran vaqti oshib ketdi?",
                "Qaysi ilovalardan ko‘p foydalanildi?",
                "Bugungi oilaviy hisobotni chiqar.",
              ].map((prompt, i) => (
                <button
                  key={i}
                  onClick={() => handleAiSend(prompt)}
                  className="px-2.5 py-1 rounded-xl bg-slate-900 hover:bg-purple-900/40 text-[11px] text-slate-300 hover:text-cyan-300 border border-slate-800 hover:border-purple-500/40 transition shrink-0"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Chat Messages List */}
            <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1">
              {aiMessages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] p-3 rounded-2xl text-xs leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-br-none'
                        : 'bg-[#090E20] text-slate-200 border border-slate-800 rounded-bl-none'
                    }`}
                  >
                    <p>{msg.text}</p>
                    <span className="text-[9px] opacity-60 block text-right mt-1 font-mono">{msg.time}</span>
                  </div>
                </div>
              ))}
              {isAiTyping && (
                <div className="flex items-center gap-1.5 text-xs text-purple-400 font-mono animate-pulse">
                  <Bot className="w-3.5 h-3.5" />
                  <span>{t('chat.ai_typing', 'AI javob yozmoqda...')}</span>
                </div>
              )}
            </div>
          </div>

          {/* Chat Input */}
          <div className="pt-3 border-t border-slate-800 flex items-center gap-2">
            <input
              type="text"
              value={aiChatInput}
              onChange={(e) => setAiChatInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAiSend()}
              placeholder={t('overview.ask_ai_placeholder', 'Oila yoki farzandlar bo‘yicha savol bering...')}
              className="flex-1 px-4 py-2.5 rounded-2xl bg-[#090E20] border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50"
            />
            <button
              onClick={() => handleAiSend()}
              className="p-2.5 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white shadow-lg shadow-purple-500/25 transition"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Device Connection Modal (Strict Real Pairing & Authorization Flow) */}
      <DeviceConnectionModal
        isOpen={isDeviceConnectionModalOpen}
        onClose={() => setIsDeviceConnectionModalOpen(false)}
        defaultChildId={pairingChildId || activeChild?.id}
      />
    </div>
  );
};
