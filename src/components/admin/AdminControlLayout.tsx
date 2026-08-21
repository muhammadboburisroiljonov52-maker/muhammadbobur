import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useLanguage } from '../../contexts/LanguageContext';
import {
  LayoutDashboard,
  Users,
  UserCheck,
  Smartphone,
  Home,
  BrainCircuit,
  History,
  ShieldAlert,
  LogOut,
  Menu,
  X,
  ArrowLeft,
} from 'lucide-react';

import { AdminDashboard } from './AdminDashboard';
import { AdminUserManager } from './AdminUserManager';
import { AdminParentsView } from './AdminParentsView';
import { AdminChildrenView } from './AdminChildrenView';
import { AdminFamiliesView } from './AdminFamiliesView';
import { AdminAITelemetry } from './AdminAITelemetry';
import { AdminAuditLogsView } from './AdminAuditLogsView';
import { EducationManager } from './EducationManager';
import { PlatformQualityCenter } from './PlatformQualityCenter';

interface AdminControlLayoutProps {
  onLogout: () => void;
  onNavigateToPublic: () => void;
}

export const AdminControlLayout: React.FC<AdminControlLayoutProps> = ({
  onLogout,
  onNavigateToPublic,
}) => {
  const { theme } = useApp();
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<string>('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'overview', label: t('admin.nav.dash', 'Umumiy Holat'), icon: LayoutDashboard },
    { id: 'quality', label: 'Platform Quality & Audit', icon: ShieldAlert },
    { id: 'users', label: 'Foydalanuvchilar & RBAC', icon: Users },
    { id: 'parents', label: t('admin.nav.parents', 'Ota-onalar Reestri'), icon: UserCheck },
    { id: 'children', label: t('admin.nav.children', 'Farzandlar Reestri'), icon: Smartphone },
    { id: 'families', label: 'Oilaviy Guruhlar', icon: Home },
    { id: 'ai-telemetry', label: 'AI Telemetriyasi', icon: BrainCircuit },
    { id: 'audit-logs', label: t('admin.nav.audit', 'Tizim Audit Jurnali'), icon: History },
  ];

  return (
    <div className={`min-h-screen flex flex-col lg:flex-row font-sans transition-colors duration-200 selection:bg-purple-500 selection:text-white ${
      theme === 'light' ? 'bg-slate-100 text-slate-900' : 'bg-[#020617] text-slate-100'
    }`}>
      {/* Red/Purple Glow Ambiance */}
      <div className="fixed top-1/4 left-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="fixed bottom-1/4 right-1/4 w-[500px] h-[500px] bg-rose-600/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-72 flex-col justify-between bg-[#0b0f1f]/90 backdrop-blur-2xl border-r border-purple-500/20 p-5 z-20 shrink-0 sticky top-0 h-screen overflow-y-auto">
        <div className="space-y-6">
          {/* Logo & Admin Branding */}
          <div className="flex items-center gap-3 px-2 py-1">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-purple-600 to-rose-600 flex items-center justify-center text-white shadow-lg shadow-purple-500/25">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base font-black tracking-tight text-white flex items-center gap-1.5">
                <span>YOSH AVLOD</span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
                  ADMIN
                </span>
              </h2>
              <p className="text-[11px] font-extrabold text-purple-400 tracking-wider uppercase">
                CONTROL CENTER
              </p>
            </div>
          </div>

          {/* Admin Clearance Box */}
          <div className="p-3 rounded-2xl bg-purple-950/30 border border-purple-500/30 space-y-1">
            <span className="text-[10px] text-purple-300 font-bold uppercase tracking-wider block">
              Operator Huquqi:
            </span>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-black text-white">SUPER_ADMIN (2FA Active)</span>
            </div>
          </div>

          {/* Navigation */}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-purple-600 to-rose-600 text-white shadow-lg shadow-purple-500/20'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-850/60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </div>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-slate-800 space-y-3">
          <div className="flex gap-2">
            <button
              onClick={onNavigateToPublic}
              className="flex-1 py-2 rounded-xl bg-slate-850 hover:bg-slate-800 border border-slate-750 text-slate-300 text-[11px] font-bold transition flex items-center justify-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-purple-400" />
              <span>Platforma</span>
            </button>
            <button
              onClick={onLogout}
              className="p-2 rounded-xl bg-slate-850 hover:bg-rose-950/60 border border-slate-750 hover:border-rose-500/40 text-slate-400 hover:text-rose-400 transition"
              title="Admin chiqish"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Header */}
      <header className="lg:hidden p-4 bg-[#0b0f1f]/90 backdrop-blur-2xl border-b border-purple-500/20 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-purple-600 flex items-center justify-center text-white">
            <ShieldAlert className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-black text-white">ADMIN CONTROL</h2>
            <span className="text-[10px] text-purple-400 font-mono">Yosh Avlod v20.0</span>
          </div>
        </div>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 rounded-xl bg-slate-800 text-slate-300"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden p-4 bg-[#0f172a] border-b border-slate-800 space-y-2 z-30">
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`p-2.5 rounded-xl text-xs font-bold text-left flex items-center gap-2 ${
                  activeTab === item.id
                    ? 'bg-purple-600 text-white'
                    : 'bg-slate-850 text-slate-300'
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
        {activeTab === 'overview' && <AdminDashboard onNavigate={setActiveTab} />}
        {activeTab === 'quality' && <PlatformQualityCenter />}
        {activeTab === 'users' && <AdminUserManager />}
        {activeTab === 'parents' && <AdminParentsView />}
        {activeTab === 'children' && <AdminChildrenView />}
        {activeTab === 'families' && <AdminFamiliesView />}
        {activeTab === 'ai-telemetry' && <AdminAITelemetry />}
        {activeTab === 'audit-logs' && <AdminAuditLogsView />}
        {activeTab === 'logs' && <AdminAuditLogsView />}
        {activeTab === 'curriculum' && <EducationManager />}
      </main>
    </div>
  );
};
