import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { useLanguage } from '../../contexts/LanguageContext';
import {
  Star,
  LayoutDashboard,
  Users,
  Smartphone,
  Gamepad2,
  BarChart3,
  BookOpen,
  Target,
  Calendar,
  Bot,
  Bell,
  Home,
  ShieldCheck,
  LogOut,
  ChevronDown,
  Menu,
  X,
  Sparkles,
  Flame,
  Shield,
  Layers,
  MessageSquare,
  Zap,
  Activity,
  History,
  Cpu,
  FileText,
  Search,
  Clock as ClockIcon,
  Sun,
  Moon,
  CheckCircle2,
  Globe,
  Eye,
} from 'lucide-react';
import { CommandSearchModal } from './CommandSearchModal';
import { LanguageSelectorDropdown } from '../common/LanguageSelectorDropdown';
import { OpenCodeApiModal } from '../common/OpenCodeApiModal';
import { ParentProfileDropdown } from '../common/ParentProfileDropdown';

// Parent sub-views
import { ParentOverview } from './ParentOverview';
import { ParentChildrenManager } from './ParentChildrenManager';
import { ParentDevicesManager } from './ParentDevicesManager';
import { ParentGamingControl } from './ParentGamingControl';
import { ParentAppsControl } from './ParentAppsControl';
import { ParentDeviceActivityCenter } from './ParentDeviceActivityCenter';
import { ParentAppHistory } from './ParentAppHistory';
import { ParentSmsMonitoring } from './ParentSmsMonitoring';
import { ParentScreenTimeAnalytics } from './ParentScreenTimeAnalytics';
import { ParentLearningTracker } from './ParentLearningTracker';
import { ParentChallengesHub } from './ParentChallengesHub';
import { ParentScheduleManager } from './ParentScheduleManager';
import { ParentAIAssistant } from './ParentAIAssistant';
import { ParentNotificationCenter } from './ParentNotificationCenter';
import { ParentFamilySettings } from './ParentFamilySettings';
import { ParentSecuritySettings } from './ParentSecuritySettings';
import { ParentFaceEyeWellness } from './ParentFaceEyeWellness';
import { ParentAIInsights } from './ParentAIInsights';
import { GamingRulesEngine } from './GamingRulesEngine';
import { ParentLocationTracker } from './ParentLocationTracker';
import { AuditLogsView } from '../admin/AuditLogsView';

// v15.0 Ultimate Engine Components
import { FamilyControlCenter } from './FamilyControlCenter';
import { SmartBalanceHub } from './SmartBalanceHub';
import { TrustPrivacyCenter } from './TrustPrivacyCenter';
import { FamilyAgreementView } from './FamilyAgreementView';
import { WeeklyFamilyReportView } from './WeeklyFamilyReportView';
import { FutureLabHub } from './FutureLabHub';
import { SubscriptionManager } from './SubscriptionManager';
import { DeviceCapabilityCenter } from './DeviceCapabilityCenter';
import { FamilyReportGenerator } from './FamilyReportGenerator';

interface ParentPortalLayoutProps {
  onLogout: () => void;
  onNavigateToPublic: () => void;
}

export const ParentPortalLayout: React.FC<ParentPortalLayoutProps> = ({
  onLogout,
  onNavigateToPublic,
}) => {
  const {
    childrenList,
    activeChildId,
    setActiveChildId,
    activeChild,
    notifications,
    currentUser,
    parentProfile,
    openUpgradeModal,
    theme,
    toggleTheme,
  } = useApp();

  const { language, setLanguage, t, currentLanguageInfo } = useLanguage();

  // Hash-based route initialization
  const [activeTab, setActiveTabState] = useState<string>(() => {
    const hash = window.location.hash.replace('#', '');
    return hash || 'overview';
  });

  const setActiveTab = (tab: string) => {
    setActiveTabState(tab);
    window.location.hash = tab;
  };

  // Listen to popstate (browser Back/Forward)
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash) {
        setActiveTabState(hash);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [childDropdownOpen, setChildDropdownOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [apiModalOpen, setApiModalOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState<string>('');

  // Live real-time clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      const dateStr = now.toLocaleDateString('uz-UZ', { day: 'numeric', month: 'short' });
      setCurrentTime(`${timeStr} • ${dateStr}`);
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const unreadNotifs = notifications.filter((n) => !n.read).length;

  const navCategories = [
    {
      category: t('nav.cat.home', 'HOME'),
      items: [
        { id: 'overview', label: t('nav.overview', 'Overview & Command Center'), icon: LayoutDashboard },
        { id: 'family-control', label: t('nav.family_control', 'Oila Boshqaruvi'), icon: Home },
      ],
    },
    {
      category: t('nav.cat.children', 'CHILDREN'),
      items: [
        { id: 'children', label: t('nav.children', 'Farzandlar'), icon: Users, badge: childrenList.length },
        { id: 'device-activity', label: t('nav.activity_history', 'Farzand Faoliyati'), icon: Activity },
      ],
    },
    {
      category: t('nav.cat.digital_life', 'DIGITAL LIFE'),
      items: [
        { id: 'devices', label: t('nav.devices', 'Ulangan Qurilmalar'), icon: Smartphone },
        { id: 'apps', label: t('nav.apps', 'Ilovalar Nazorati'), icon: Smartphone },
        { id: 'gaming-control', label: t('nav.games', 'O‘yinlar va Limitlar'), icon: Gamepad2 },
        { id: 'screen-time', label: t('nav.screen_time', 'Ekran Vaqti Tahlili'), icon: BarChart3 },
        { id: 'app-history', label: t('nav.install_history', 'Yuklamalar Tarixi'), icon: History },
      ],
    },
    {
      category: t('nav.cat.growth', 'GROWTH'),
      items: [
        { id: 'learning', label: t('nav.learning', 'O‘qish & Bilim'), icon: BookOpen },
        { id: 'challenges', label: t('nav.challenges', 'Maqsadlar & Qoidalar'), icon: Target },
        { id: 'smart-balance', label: t('nav.smart_balance', 'Smart Balans'), icon: Zap },
        { id: 'future-lab', label: t('nav.future_lab', 'Kelajak Kasblari'), icon: Sparkles },
      ],
    },
    {
      category: t('nav.cat.intelligence', 'AI & INTELLIGENCE'),
      items: [
        { id: 'ai-assistant', label: t('nav.ai_assistant_menu', 'AI Parent Assistant'), icon: Bot, isSparkle: true },
        { id: 'face-eye-wellness', label: t('nav.face_eye_wellness', 'Face & Eye Wellness'), icon: Eye, isSparkle: true },
        { id: 'weekly-report', label: t('nav.ai_analytics', 'AI Tahlillar & Insaytlar'), icon: Sparkles },
      ],
    },
    {
      category: t('nav.cat.family', 'FAMILY'),
      items: [
        { id: 'schedule', label: t('nav.schedule', 'Jadval & Rejim'), icon: Calendar },
        { id: 'sms-calls', label: t('nav.messages', 'Xabarlar & Eslatmalar'), icon: MessageSquare },
        { id: 'notifications', label: t('nav.notifications', 'Bildirishnomalar'), icon: Bell, badge: unreadNotifs > 0 ? unreadNotifs : undefined },
        { id: 'family', label: t('nav.family_settings', 'Oila Sozlamalari'), icon: Home },
        { id: 'subscription', label: 'Tariflar va Obuna', icon: Star },
      ],
    },
    {
      category: t('nav.cat.security', 'SECURITY'),
      items: [
        { id: 'security', label: t('nav.security', 'Xavfsizlik & PIN'), icon: ShieldCheck },
        { id: 'device-capability', label: t('nav.capability_matrix', 'Permissions & Matrix'), icon: Cpu },
        { id: 'audit-log', label: t('nav.audit_log', 'Audit Log & Jurnal'), icon: History },
        { id: 'trust-privacy', label: t('nav.trust_center', 'Trust & Privacy Center'), icon: Shield },
      ],
    },
    {
      category: t('nav.cat.reports', 'REPORTS'),
      items: [
        { id: 'report-generator', label: t('nav.reports', 'Hisobot Generator (PDF)'), icon: FileText },
        { id: 'agreement', label: t('nav.agreement', 'Oila Bitimi'), icon: CheckCircle2 },
      ],
    },
  ];

  return (
    <div className={`min-h-screen flex flex-col lg:flex-row font-sans transition-colors duration-200 selection:bg-cyan-500 selection:text-black ${
      theme === 'light' ? 'bg-slate-100 text-slate-900' : 'bg-[#050816] text-slate-100'
    }`}>
      {/* Background neon ambiance */}
      <div className="fixed top-0 left-1/4 w-[600px] h-[600px] bg-cyan-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="fixed bottom-0 right-1/4 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      {/* Global Command Palette Search Modal */}
      <CommandSearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        onNavigate={(tabId) => setActiveTab(tabId)}
      />

      {/* OpenCode API Status Modal */}
      <OpenCodeApiModal
        isOpen={apiModalOpen}
        onClose={() => setApiModalOpen(false)}
      />

      {/* Sidebar for Desktop */}
      <aside className="hidden lg:flex w-72 flex-col justify-between bg-[#070B18]/90 backdrop-blur-2xl border-r border-slate-800/80 p-5 z-20 shrink-0 sticky top-0 h-screen overflow-y-auto">
        <div className="space-y-5">
          {/* Logo & Portal Branding */}
          <div className="flex items-center gap-3 px-2 py-1">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-[0_0_20px_rgba(0,217,255,0.3)]">
              <span className="font-black text-xl tracking-tighter">Y</span>
            </div>
            <div>
              <h2 className="text-sm font-black tracking-tight text-white flex items-center gap-1.5">
                <span>{t('brand.title', 'YOSH AVLOD')}</span>
                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                  v20.0 PREMIUM
                </span>
              </h2>
              <p className="text-[10px] font-extrabold text-cyan-400 tracking-wider uppercase">
                {t('brand.subtitle', 'AI FAMILY LIFE OS')}
              </p>
            </div>
          </div>

          {/* Active Child Quick Selector */}
          <div className="p-3 rounded-2xl bg-[#0D1428] border border-[rgba(0,217,255,0.15)] relative shadow-lg">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider block">
                {t('dash.active_child', 'Faol Farzand')}
              </span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" title="Online" />
            </div>
            <button
              onClick={() => setChildDropdownOpen(!childDropdownOpen)}
              className="w-full flex items-center justify-between gap-2 p-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 transition text-left"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="text-xl">{activeChild.avatar}</span>
                <div className="truncate">
                  <h4 className="font-extrabold text-white text-xs truncate">{activeChild.name}</h4>
                  <span className="text-[10px] text-slate-400 block font-mono">
                    {activeChild.grade}-sinf • {activeChild.age} yosh
                  </span>
                </div>
              </div>
              <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
            </button>

            {/* Child Dropdown */}
            {childDropdownOpen && (
              <div className="absolute top-full left-0 right-0 mt-2 p-2 rounded-2xl bg-[#0D1428] border border-cyan-500/30 shadow-2xl z-50 space-y-1">
                {childrenList.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => {
                      setActiveChildId(c.id);
                      setChildDropdownOpen(false);
                    }}
  
                    className={`w-full flex items-center gap-2.5 p-2 rounded-xl text-xs transition ${
                      c.id === activeChildId
                        ? 'bg-gradient-to-r from-blue-600/40 to-cyan-600/40 border border-cyan-500/40 text-white font-bold'
                        : 'hover:bg-slate-800 text-slate-300'
                    }`}
                  >
                    <span className="text-base">{c.avatar}</span>
                    <span className="truncate">{c.name}</span>
                    <span className="text-[10px] text-slate-400 ml-auto font-mono">{c.age} yosh</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Navigation Links Grouped by Categories */}
          <nav className="space-y-4">
            {navCategories.map((cat) => (
              <div key={cat.category} className="space-y-1">
                <span className="text-[10px] font-extrabold text-slate-500 uppercase tracking-wider px-3 block">
                  {cat.category}
                </span>
                {cat.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      
                    onClick={() => {
                      if (item.id === 'ai-insights' && parentProfile?.subscription?.plan !== 'PRO' && parentProfile?.subscription?.plan !== 'PRO_MAX') {
                        openUpgradeModal('AI Ota-Ona Tahlili (PRO)');
                        return;
                      }
                      if (item.id === 'future-lab' && parentProfile?.subscription?.plan !== 'PRO_MAX') {
                        openUpgradeModal('Future Lab (PRO MAX)');
                        return;
                      }
                      setActiveTab(item.id);
                      setMobileMenuOpen(false);
                    }}

                      className={`w-full flex items-center justify-between px-3.5 py-2 rounded-2xl text-xs font-bold transition-all ${
                        isActive
                          ? 'bg-gradient-to-r from-cyan-500/20 via-blue-600/30 to-indigo-600/20 text-cyan-300 border border-cyan-500/40 shadow-[0_0_20px_rgba(0,217,255,0.15)]'
                          : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40 border border-transparent'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
                        <span>{item.label}</span>
                      </div>

                      {item.badge !== undefined && (
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            isActive
                              ? 'bg-cyan-500/30 text-cyan-200 border border-cyan-400/40'
                              : 'bg-slate-800 text-slate-400 border border-slate-700'
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                      {item.isSparkle && !isActive && (
                        <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                      )}
                    </button>
                  );
                })}
              </div>
            ))}
          </nav>
        </div>

        {/* User Info & Logout at Bottom */}
        <div className="pt-4 border-t border-slate-800/80 space-y-3">
          <div className="flex items-center justify-between px-2">
            <div className="truncate">
              <span className="text-xs font-bold text-white block truncate">
                
                  {currentUser.fullName}
                  {parentProfile?.subscription?.plan && (
                    <span className="ml-2 px-1.5 py-0.5 rounded text-[9px] font-black uppercase tracking-wider bg-gradient-to-r from-cyan-600 to-blue-600 text-white">
                      {parentProfile.subscription.plan.replace('_', ' ')}
                    </span>
                  )}

              </span>
              <span className="text-[10px] text-slate-500 font-mono block truncate">
                {currentUser.email}
              </span>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={onNavigateToPublic}
              className="flex-1 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 text-[11px] font-bold transition flex items-center justify-center gap-1.5"
            >
              <Home className="w-3.5 h-3.5 text-cyan-400" />
              <span>Bosh Sahifa</span>
            </button>
            <button
              onClick={onLogout}
              className="p-2 rounded-xl bg-slate-900 hover:bg-rose-950/60 border border-slate-800 hover:border-rose-500/40 text-slate-400 hover:text-rose-400 transition"
              title="Chiqish"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Body Area with Top Header */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Desktop Command Center Header */}
        <header className="hidden lg:flex items-center justify-between px-8 py-3.5 bg-[#070B18]/80 backdrop-blur-xl border-b border-slate-800/80 sticky top-0 z-30">
          {/* Left: Global search & OpenCode API trigger */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSearchModalOpen(true)}
              className="flex items-center gap-3 px-4 py-2 rounded-2xl bg-[#0D1428] hover:bg-slate-800 border border-slate-800 hover:border-cyan-500/40 text-slate-400 hover:text-white transition shadow-sm w-72 text-left group"
            >
              <Search className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition" />
              <span className="text-xs font-medium">{t('header.search_placeholder', 'Qidiruv (Ctrl + K)...')}</span>
              <kbd className="ml-auto text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 text-cyan-400 border border-slate-700">
                Ctrl + K
              </kbd>
            </button>

            {/* OpenCode API Status Button (opens modal) */}
            <button
              onClick={() => setApiModalOpen(true)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-950/40 hover:bg-emerald-900/40 border border-emerald-500/30 text-emerald-400 text-xs font-mono transition"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{t('header.api_online', 'OpenCode API: Online')}</span>
            </button>
          </div>

          {/* Right: Clock, Language, Notifications, AI Assistant, Theme, Profile */}
          <div className="flex items-center gap-3 relative">
            {/* Real-time Clock */}
            {currentTime && (
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#0D1428] border border-slate-800 text-xs font-mono text-slate-300">
                <ClockIcon className="w-3.5 h-3.5 text-cyan-400" />
                <span>{currentTime}</span>
              </div>
            )}

            {/* 11-Language Dropdown Trigger */}
            <div className="relative">
              <button
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#0D1428] hover:bg-slate-800 border border-slate-800 hover:border-cyan-500/40 text-xs font-bold text-slate-200 transition"
              >
                <span className="text-base">{currentLanguageInfo.flag}</span>
                <span className="uppercase font-black text-cyan-300">{currentLanguageInfo.code}</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              <LanguageSelectorDropdown
                isOpen={langDropdownOpen}
                onClose={() => setLangDropdownOpen(false)}
              />
            </div>

            {/* AI Assistant Quick Trigger */}
            <button
              onClick={() => setActiveTab('ai-assistant')}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-gradient-to-r from-blue-600/30 to-indigo-600/30 hover:from-blue-600/50 hover:to-indigo-600/50 border border-cyan-500/30 text-cyan-300 text-xs font-bold transition shadow-[0_0_15px_rgba(0,217,255,0.15)]"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span>{t('header.ai_assistant', 'AI Assistant')}</span>
            </button>

            {/* Notifications Trigger */}
            <button
              onClick={() => setActiveTab('notifications')}
              className="p-2 rounded-xl bg-[#0D1428] hover:bg-slate-800 border border-slate-800 text-slate-300 relative transition"
              title="Bildirishnomalar"
            >
              <Bell className="w-4 h-4 text-slate-300" />
              {unreadNotifs > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
              )}
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl bg-[#0D1428] hover:bg-slate-800 border border-slate-800 text-slate-300 transition"
              title="Mavzuni o'zgartirish"
            >
              {theme === 'light' ? <Moon className="w-4 h-4 text-indigo-400" /> : <Sun className="w-4 h-4 text-amber-400" />}
            </button>

            {/* Profile Avatar Pill with Dropdown */}
            <div className="relative pl-2 border-l border-slate-800">
              <button
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                className="flex items-center gap-2 hover:opacity-80 transition"
              >
                <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white font-black text-xs shadow-md">
                  {currentUser.fullName.charAt(0)}
                </div>
                <span className="text-xs font-bold text-white hidden xl:inline">
                  {currentUser.fullName}
                </span>
                <ChevronDown className="w-3 h-3 text-slate-400 hidden xl:inline" />
              </button>

              <ParentProfileDropdown
                isOpen={profileDropdownOpen}
                onClose={() => setProfileDropdownOpen(false)}
                onNavigate={(tabId) => setActiveTab(tabId)}
                onLogout={onLogout}
                user={currentUser}
              />
            </div>
          </div>
        </header>
<button id="btn-nav-subscription" className="hidden" onClick={() => setActiveTab('subscription')}></button>

        {/* Mobile Header */}
        <header className="lg:hidden p-4 bg-[#070B18]/90 backdrop-blur-2xl border-b border-slate-800 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-sm">
              Y
            </div>
            <div>
              <h2 className="text-sm font-black text-white">{t('brand.title', 'YOSH AVLOD')}</h2>
              <span className="text-[10px] text-cyan-400 font-mono">v20.0 Command Center</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setSearchModalOpen(true)}
              className="p-2 rounded-xl bg-slate-800 text-slate-300"
            >
              <Search className="w-4 h-4 text-cyan-400" />
            </button>
            <button
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              className="p-2 rounded-xl bg-slate-800 text-slate-300"
            >
              <span className="text-xs">{currentLanguageInfo.flag}</span>
            </button>
            <button
              onClick={() => setActiveTab('notifications')}
              className="p-2 rounded-xl bg-slate-800 text-slate-300 relative"
            >
              <Bell className="w-4 h-4" />
              {unreadNotifs > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
              )}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-slate-800 text-slate-300"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </header>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden p-4 bg-[#0D1428] border-b border-slate-800 space-y-3 z-30 animate-fade-in max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between p-2 rounded-xl bg-[#090E20] border border-slate-800">
              <span className="text-xs text-slate-400">{t('dash.active_child', 'Faol Farzand')}:</span>
              <span className="text-xs font-bold text-cyan-300">
                {activeChild.avatar} {activeChild.name}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {navCategories.flatMap((c) => c.items).map((item) => (
                <button
                  key={item.id}
                  
                  onClick={() => {
                      if (item.id === 'ai-insights' && parentProfile?.subscription?.plan !== 'PRO' && parentProfile?.subscription?.plan !== 'PRO_MAX') {
                        openUpgradeModal('AI Ota-Ona Tahlili (PRO)');
                        return;
                      }
                      if (item.id === 'future-lab' && parentProfile?.subscription?.plan !== 'PRO_MAX') {
                        openUpgradeModal('Future Lab (PRO MAX)');
                        return;
                      }
                      setActiveTab(item.id);
                      setMobileMenuOpen(false);
                    }}

                  className={`p-2.5 rounded-xl text-xs font-bold text-left flex items-center gap-2 ${
                    activeTab === item.id
                      ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white'
                      : 'bg-slate-900 text-slate-300'
                  }`}
                >
                  <item.icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Main Content Area */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto max-w-full">
          {activeTab === 'overview' && <ParentOverview onNavigateTab={(tab) => setActiveTab(tab)} />}
          {activeTab === 'face-eye-wellness' && <ParentFaceEyeWellness />}
          {activeTab === 'ai-insights' && <ParentAIInsights />}
          {activeTab === 'family-control' && <FamilyControlCenter />}
          {activeTab === 'children' && <ParentChildrenManager />}
          {activeTab === 'devices' && <ParentDevicesManager />}
          {activeTab === 'agreement' && <FamilyAgreementView />}
          {activeTab === 'smart-balance' && <SmartBalanceHub />}
          {activeTab === 'gaming-control' && <ParentGamingControl />}
          {activeTab === 'rules' && <GamingRulesEngine />}
          {activeTab === 'apps' && <ParentAppsControl />}
          {activeTab === 'device-activity' && <ParentDeviceActivityCenter />}
          {activeTab === 'child-activity' && <ParentDeviceActivityCenter />}
          {activeTab === 'app-history' && <ParentAppHistory />}
          {activeTab === 'sms-calls' && <ParentSmsMonitoring />}
          {activeTab === 'screen-time' && <ParentScreenTimeAnalytics />}
          {activeTab === 'learning' && <ParentLearningTracker />}
          {activeTab === 'challenges' && <ParentChallengesHub />}
          {activeTab === 'goals' && <ParentChallengesHub />}
          {activeTab === 'schedule' && <ParentScheduleManager />}
          {activeTab === 'ai-assistant' && <ParentAIAssistant />}
          {activeTab === 'weekly-report' && <WeeklyFamilyReportView />}
          {activeTab === 'device-capability' && <DeviceCapabilityCenter />}
          {activeTab === 'report-generator' && <FamilyReportGenerator />}
          {activeTab === 'daily-report' && <FamilyReportGenerator />}
          {activeTab === 'notifications' && <ParentNotificationCenter />}
          {activeTab === 'family' && <ParentFamilySettings />}
          {activeTab === 'security' && <ParentSecuritySettings />}
          {activeTab === 'audit-log' && <AuditLogsView />}
          {activeTab === 'trust-privacy' && <TrustPrivacyCenter />}
          {activeTab === 'future-lab' && <FutureLabHub />}
          {activeTab === 'gps_location' && <ParentLocationTracker />}
          {activeTab === 'subscription' && <SubscriptionManager />}
        </main>
      </div>
    </div>
  );
};


