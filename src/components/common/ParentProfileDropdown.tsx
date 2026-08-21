import React, { useEffect, useRef } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import {
  User,
  LayoutDashboard,
  Users,
  Settings,
  ShieldCheck,
  LogOut,
  X,
  ChevronRight,
  Shield,
} from 'lucide-react';

interface ParentProfileDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate?: (tabId: string) => void;
  onLogout: () => void;
  user: {
    fullName: string;
    email: string;
  };
}

export const ParentProfileDropdown: React.FC<ParentProfileDropdownProps> = ({
  isOpen,
  onClose,
  onNavigate,
  onLogout,
  user,
}) => {
  const { t } = useLanguage();
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleNav = (tabId: string) => {
    if (typeof onNavigate === 'function') {
      onNavigate(tabId);
    } else {
      window.location.hash = tabId;
    }
    onClose();
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const menuItems = [
    { id: 'overview', label: 'Boshqaruv Paneli (Dashboard)', icon: LayoutDashboard },
    { id: 'children', label: 'Farzandlar Boshqaruvi (Children)', icon: Users },
    { id: 'family', label: 'Oila Sozlamalari (Settings)', icon: Settings },
    { id: 'security', label: 'Xavfsizlik & PIN (Security)', icon: ShieldCheck },
  ];

  return (
    <div
      ref={dropdownRef}
      className="absolute top-full right-0 mt-2 w-72 rounded-3xl bg-[#0D1428]/95 backdrop-blur-2xl border border-cyan-500/30 shadow-[0_10px_40px_rgba(0,0,0,0.6)] p-3 z-50 animate-fade-in"
    >
      {/* Header Profile Info */}
      <div className="p-3 rounded-2xl bg-[#090E20] border border-slate-800 mb-2 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white font-black text-sm shadow-md">
          {user.fullName.charAt(0)}
        </div>
        <div className="truncate">
          <span className="text-xs font-black text-white block truncate">{user.fullName}</span>
          <span className="text-[10px] text-slate-400 font-mono block truncate">{user.email}</span>
        </div>
      </div>

      {/* Navigation Options */}
      <div className="space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-bold text-slate-300 hover:text-white hover:bg-slate-800/80 transition"
            >
              <div className="flex items-center gap-2.5">
                <Icon className="w-4 h-4 text-cyan-400" />
                <span>{item.label}</span>
              </div>
              <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            </button>
          );
        })}
      </div>

      {/* Logout */}
      <div className="pt-2 mt-2 border-t border-slate-800/80">
        <button
          onClick={() => {
            onClose();
            onLogout();
          }}
          className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl text-xs font-bold text-rose-400 hover:bg-rose-950/40 border border-transparent hover:border-rose-500/30 transition"
        >
          <LogOut className="w-4 h-4" />
          <span>Tizimdan Chiqish (Logout)</span>
        </button>
      </div>
    </div>
  );
};
