import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';
import { CommandCenterModal } from './CommandCenterModal';
import { OpenCodeApiModal } from './OpenCodeApiModal';
import {
  Globe,
  Clock,
  Shield,
  Gamepad2,
  BrainCircuit,
  Bell,
  Sun,
  Moon,
  Sparkles,
  Search,
  ChevronDown,
  LogOut,
  Settings,
  User,
  Check,
  CheckCircle2,
  Flame,
  AlertTriangle,
} from 'lucide-react';

interface NavbarProps {
  activeTab?: string;
  setActiveTab?: (tab: string) => void;
  onTabChange?: (tab: string) => void;
  currentRole?: UserRole;
  onRoleChange?: (role: UserRole) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab = 'overview',
  setActiveTab,
  onTabChange,
  currentRole: propRole,
  onRoleChange,
}) => {
  const {
    currentUser,
    currentRole: contextRole,
    switchRole,
    theme,
    toggleTheme,
    isDemoMode,
    toggleDemoMode,
    activeChild,
    currentRuleEvaluation,
    notifications,
    markNotificationRead,
  } = useApp();

  const currentRole = propRole || contextRole;

  const handleNavigate = (tab: string) => {
    if (typeof setActiveTab === 'function') {
      setActiveTab(tab);
    } else if (typeof onTabChange === 'function') {
      onTabChange(tab);
    } else {
      window.location.hash = tab;
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('yosh_avlod_parent_token');
    localStorage.removeItem('yosh_avlod_child_token');
    localStorage.removeItem('yosh_avlod_admin_token');
    localStorage.removeItem('yosh_avlod_onboarding_completed');
    window.location.hash = 'onboarding';
    window.location.reload();
  };

  const { language, setLanguage, t, currentLanguageInfo } = useLanguage();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [showNotifMenu, setShowNotifMenu] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showCommandCenter, setShowCommandCenter] = useState(false);
  const [showApiModal, setShowApiModal] = useState(false);

  const langRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  // Live real-time clock
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Outside click & Escape handlers for dropdowns
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowLangMenu(false);
        setShowNotifMenu(false);
        setShowProfileMenu(false);
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setShowCommandCenter(true);
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setShowLangMenu(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setShowNotifMenu(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setShowProfileMenu(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const roleLabel =
    currentRole === 'PARENT'
      ? 'Ota-ona Portali'
      : currentRole === 'CHILD'
      ? 'Farzand Portali'
      : 'Admin Portali';

  return (
    <header
      id="app-navbar"
      className={`sticky top-0 z-50 w-full backdrop-blur-xl border-b transition-colors duration-200 shadow-lg ${
        theme === 'light'
          ? 'bg-white/95 border-slate-200 text-slate-900 shadow-slate-200/50'
          : 'bg-[#0B1328]/90 border-slate-800/80 text-white shadow-black/30'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* 1. YOSH AVLOD LOGO */}
        <div
          id="navbar-logo-btn"
          className="flex items-center gap-3 cursor-pointer group shrink-0"
          onClick={() => handleNavigate(currentRole === 'PARENT' ? 'overview' : currentRole === 'ADMIN' ? 'admin_dash' : 'dashboard')}
          title="Bosh sahifaga qaytish"
        >
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-600 p-0.5 shadow-lg shadow-cyan-500/25 flex items-center justify-center group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-[#070B18] rounded-[14px] flex items-center justify-center backdrop-blur-sm">
              <span className="font-black text-cyan-400 text-lg tracking-tight">Y</span>
            </div>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-black tracking-tight text-base sm:text-lg bg-gradient-to-r from-cyan-400 via-teal-300 to-blue-400 bg-clip-text text-transparent">
                YOSH AVLOD
              </span>
              <span className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30">
                v20.0
              </span>
            </div>
            <span className="text-[10px] text-slate-400 font-medium hidden sm:inline truncate max-w-[200px] md:max-w-xs">
              {roleLabel}
            </span>
          </div>
        </div>

        {/* Center Live Status Banner (for Child view) */}
        {currentRole === 'CHILD' && (
          <div className="hidden xl:flex items-center gap-3 bg-slate-900/60 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-slate-800 text-xs shadow-inner">
            <div className="flex items-center gap-1.5 text-amber-400 font-bold">
              <Flame className="w-4 h-4 fill-amber-400" />
              <span>{activeChild.streakDays} kunlik streak</span>
            </div>
            <div className="w-px h-3.5 bg-slate-700/80" />
            <div className="flex items-center gap-1.5 text-cyan-400 font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{activeChild.currentXP} XP</span>
            </div>
            <div className="w-px h-3.5 bg-slate-700/80" />
            <div
              className={`flex items-center gap-1.5 font-bold px-2 py-0.5 rounded-full ${
                currentRuleEvaluation.status === 'RESTRICTED'
                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                  : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
              }`}
            >
              {currentRuleEvaluation.status === 'RESTRICTED' ? (
                <AlertTriangle className="w-3 h-3" />
              ) : (
                <CheckCircle2 className="w-3 h-3" />
              )}
              <span>
                {currentRuleEvaluation.status === 'RESTRICTED'
                  ? 'Blok'
                  : `${currentRuleEvaluation.remainingMinutes}m o‘yin`}
              </span>
            </div>
          </div>
        )}

        {/* RIGHT CONTROLS IN STRICT REQUIRED ORDER:
            1. Vaqt
            2. Til
            3. OpenCode/API status
            4. Notification
            5. Search
            6. Theme
            7. Profile/Account (with Logout)
        */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          
          {/* 1. VAQT (TIME) */}
          <div
            id="navbar-clock"
            className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-800 text-[11px] font-mono text-slate-300 shadow-sm"
          >
            <Clock className="w-3.5 h-3.5 text-cyan-400" />
            <span>
              {currentTime.toLocaleTimeString('uz-UZ', { hour12: false })}
            </span>
          </div>

          {/* 2. TIL (LANGUAGE) */}
          <div className="relative" ref={langRef}>
            <button
              id="navbar-lang-btn"
              onClick={() => setShowLangMenu(!showLangMenu)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-slate-800 bg-slate-900/80 hover:bg-slate-800 text-slate-200 transition text-xs font-bold shadow-sm"
              title="Tilni tanlash"
            >
              <Globe className="w-3.5 h-3.5 text-cyan-400" />
              <span className="uppercase font-black text-cyan-300">{language}</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>

            {showLangMenu && (
              <div
                id="navbar-lang-dropdown"
                className="absolute right-0 mt-2 w-36 rounded-2xl bg-[#0B1328]/95 backdrop-blur-2xl border border-slate-800 shadow-2xl p-1.5 z-50 flex flex-col gap-1 animate-fade-in"
              >
                {[
                  { code: 'uz', name: 'O‘zbek', flag: '🇺🇿' },
                  { code: 'ru', name: 'Русский', flag: '🇷🇺' },
                  { code: 'en', name: 'English', flag: '🇬🇧' },
                ].map((item) => (
                  <button
                    key={item.code}
                    onClick={() => {
                      setLanguage(item.code as any);
                      setShowLangMenu(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition ${
                      language === item.code
                        ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                        : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span>{item.flag}</span>
                      <span>{item.name}</span>
                    </span>
                    {language === item.code && <Check className="w-3.5 h-3.5 text-cyan-400" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* 3. OPENCODE / API STATUS */}
          <button
            id="navbar-api-status-btn"
            onClick={() => setShowApiModal(true)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-emerald-950/40 hover:bg-emerald-900/40 border border-emerald-500/30 text-emerald-400 text-[11px] font-mono transition shadow-sm"
            title="OpenCode MDM & Telemetry API holati"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="hidden sm:inline">OpenCode API</span>
            <span className="sm:hidden">API</span>
          </button>

          {/* 4. NOTIFICATION */}
          <div className="relative" ref={notifRef}>
            <button
              id="navbar-notif-btn"
              onClick={() => setShowNotifMenu(!showNotifMenu)}
              className="relative p-2 rounded-xl border border-slate-800 bg-slate-900/80 hover:bg-slate-800 text-slate-300 transition shadow-sm"
              title="Bildirishnomalar"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-[9px] font-bold flex items-center justify-center text-white ring-2 ring-slate-900 animate-pulse">
                  {unreadCount}
                </span>
              )}
            </button>

            {showNotifMenu && (
              <div
                id="navbar-notif-dropdown"
                className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl bg-[#0B1328]/95 backdrop-blur-2xl border border-slate-800 shadow-2xl p-3 z-50 flex flex-col gap-2 animate-fade-in"
              >
                <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                  <span className="text-xs font-bold text-slate-200">
                    Bildirishnomalar ({notifications.length})
                  </span>
                  <button
                    onClick={() => notifications.forEach((n) => markNotificationRead(n.id))}
                    className="text-[10px] text-cyan-400 hover:underline font-bold"
                  >
                    Barchasini o‘qilgan qilish
                  </button>
                </div>
                <div className="max-h-80 overflow-y-auto space-y-2 pr-1">
                  {notifications.length === 0 ? (
                    <p className="text-xs text-slate-500 text-center py-4">Yangi bildirishnoma yo‘q</p>
                  ) : (
                    notifications.map((n) => (
                      <div
                        key={n.id}
                        onClick={() => markNotificationRead(n.id)}
                        className={`p-2.5 rounded-xl border text-xs cursor-pointer transition ${
                          n.read
                            ? 'bg-slate-900/40 border-slate-800 text-slate-400'
                            : n.type === 'WARNING' || n.type === 'SOS'
                            ? 'bg-rose-500/10 border-rose-500/30 text-rose-200'
                            : 'bg-cyan-500/10 border-cyan-500/30 text-cyan-200'
                        }`}
                      >
                        <div className="flex items-center justify-between font-semibold">
                          <span>{n.title}</span>
                          <span className="text-[10px] text-slate-500">{n.timestamp}</span>
                        </div>
                        <p className="text-[11px] mt-1 text-slate-300">{n.message}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* 5. SEARCH / COMMAND PALETTE */}
          <button
            id="navbar-search-btn"
            onClick={() => setShowCommandCenter(true)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-slate-800 bg-slate-900/80 hover:bg-slate-800 text-slate-300 text-xs font-bold transition shadow-sm"
            title="Qidiruv (Ctrl + K)"
          >
            <Search className="w-3.5 h-3.5 text-cyan-400" />
            <span className="hidden lg:inline text-[11px]">Qidiruv</span>
            <kbd className="hidden lg:inline text-[9px] font-mono px-1.5 py-0.5 rounded bg-slate-950 text-cyan-400 border border-slate-800">
              Ctrl+K
            </kbd>
          </button>

          {/* 6. THEME TOGGLE */}
          <button
            id="navbar-theme-toggle-btn"
            onClick={toggleTheme}
            className="p-2 rounded-xl border border-slate-800 bg-slate-900/80 hover:bg-slate-800 text-slate-300 transition shadow-sm"
            title={theme === 'dark' ? 'Yorug‘ rejim' : 'Qorong‘u rejim'}
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-indigo-400" />
            )}
          </button>

          {/* 7. PROFILE / ACCOUNT MENU (with Logout) */}
          <div className="relative pl-1 border-l border-slate-800" ref={profileRef}>
            <button
              id="navbar-profile-btn"
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center gap-2 p-1 rounded-xl hover:bg-slate-800/60 transition group"
              title="Profil menyusi"
            >
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-400 via-blue-500 to-indigo-600 flex items-center justify-center text-slate-950 font-black text-xs shadow-md">
                {currentUser.fullName ? currentUser.fullName.charAt(0).toUpperCase() : 'U'}
              </div>
              <span className="text-xs font-bold text-slate-200 hidden xl:inline truncate max-w-[100px]">
                {currentUser.fullName}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:text-cyan-400 transition" />
            </button>

            {showProfileMenu && (
              <div
                id="navbar-profile-dropdown"
                className="absolute right-0 mt-2 w-64 rounded-2xl bg-[#0B1328]/95 backdrop-blur-2xl border border-slate-800 shadow-2xl p-2 z-50 flex flex-col gap-1 animate-fade-in"
              >
                {/* User info card */}
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 mb-1">
                  <p className="text-xs font-black text-white truncate">{currentUser.fullName}</p>
                  <p className="text-[10px] text-slate-400 font-mono truncate">{currentUser.email}</p>
                  <div className="mt-2 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-[10px] font-bold">
                    <Shield className="w-3 h-3 text-cyan-400" />
                    <span>{roleLabel}</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setShowProfileMenu(false);
                    handleNavigate(currentRole === 'PARENT' ? 'family' : currentRole === 'ADMIN' ? 'admin_dash' : 'profile');
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-slate-300 hover:bg-slate-800 transition text-left"
                >
                  <User className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Profil & Sozlamalar</span>
                </button>

                <button
                  onClick={() => {
                    setShowProfileMenu(false);
                    handleNavigate(currentRole === 'PARENT' ? 'security' : 'dashboard');
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-slate-300 hover:bg-slate-800 transition text-left"
                >
                  <Settings className="w-3.5 h-3.5 text-blue-400" />
                  <span>Xavfsizlik & PIN</span>
                </button>

                <button
                  onClick={() => {
                    setShowProfileMenu(false);
                    window.location.hash = 'onboarding';
                    window.location.reload();
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-cyan-300 hover:bg-cyan-500/10 transition text-left"
                >
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Onboarding v20.0 Qayta Boshlash</span>
                </button>

                <div className="my-1 border-t border-slate-800" />

                {/* Logout Button */}
                <button
                  id="navbar-logout-btn"
                  onClick={handleLogout}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-rose-400 hover:bg-rose-950/40 hover:text-rose-300 transition text-left"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Chiqish (Logout)</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Command Center Modal */}
      <CommandCenterModal
        isOpen={showCommandCenter}
        onClose={() => setShowCommandCenter(false)}
        onNavigateTab={handleNavigate}
      />

      {/* OpenCode API Status Modal */}
      <OpenCodeApiModal
        isOpen={showApiModal}
        onClose={() => setShowApiModal(false)}
      />
    </header>
  );
};

