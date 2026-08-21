import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  X,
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
  Zap,
  Activity,
  History,
  Sparkles,
  Cpu,
  FileText,
  Lock,
  ArrowRight,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface CommandSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate?: (tabId: string) => void;
}

export const CommandSearchModal: React.FC<CommandSearchModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
}) => {
  const { childrenList, setActiveChildId } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const navigate = (tabId: string) => {
    if (typeof onNavigate === 'function') {
      onNavigate(tabId);
    } else {
      window.location.hash = tabId;
    }
  };

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setSearchQuery('');
      setSelectedIndex(0);
    }
  }, [isOpen]);

  // Global Ctrl+K shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          // Open handled by parent or state
        }
      } else if (e.key === 'Escape' && isOpen) {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const navigationCommands = [
    { id: 'overview', title: 'Umumiy Holat & Boshqaruv Markazi', category: 'ASOSIY', icon: LayoutDashboard, keywords: 'overview dashboard kpi stats' },
    { id: 'children', title: 'Farzandlar boshqaruvi', category: 'ASOSIY', icon: Users, keywords: 'children kids farzand bola jasur madina' },
    { id: 'devices', title: 'Ulangan qurilmalar & MDM', category: 'RAQAMLI HAYOT', icon: Smartphone, keywords: 'devices telefon tablet laptop android ios' },
    { id: 'apps', title: 'Ilovalar nazorati', category: 'RAQAMLI HAYOT', icon: Smartphone, keywords: 'apps ilovalar bloklash ruxsat' },
    { id: 'gaming-control', title: 'O‘yinlar va limitlar', category: 'RAQAMLI HAYOT', icon: Gamepad2, keywords: 'games o\'yin pubg brawl stars minecraft limit' },
    { id: 'screen-time', title: 'Ekran vaqti tahlili', category: 'RAQAMLI HAYOT', icon: BarChart3, keywords: 'screen time vaqt grafigi' },
    { id: 'device-activity', title: 'Qurilma faoliyat markazi', category: 'RAQAMLI HAYOT', icon: Activity, keywords: 'activity faoliyat telemetriya jurnali' },
    { id: 'app-history', title: 'Yuklamalar va o‘chirishlar tarixi', category: 'RAQAMLI HAYOT', icon: History, keywords: 'history o\'rnatilgan o\'chirilgan install uninstall' },
    { id: 'learning', title: 'Ta’lim, fanlar va ko‘nikmalar', category: 'RIVOJLANISH', icon: BookOpen, keywords: 'learning ta\'lim matematika dars ingliz tili' },
    { id: 'challenges', title: 'Maqsadlar va Challenge-lar', category: 'RIVOJLANISH', icon: Target, keywords: 'challenges maqsadlar vazifalar mukofot xp' },
    { id: 'schedule', title: 'Kun tartibi va jadval', category: 'RIVOJLANISH', icon: Calendar, keywords: 'schedule jadval dars vaqti uyqu rejim' },
    { id: 'ai-assistant', title: 'AI Ota-Ona Maslahatchisi', category: 'AI & TAHLIL', icon: Bot, keywords: 'ai assistant bot savol javob tavsiya gemini' },
    { id: 'weekly-report', title: 'Haftalik va oylik hisobotlar', category: 'AI & TAHLIL', icon: Sparkles, keywords: 'report haftalik tahlil analytics' },
    { id: 'device-capability', title: 'Qurilma imkoniyatlari matritsasi', category: 'AI & TAHLIL', icon: Cpu, keywords: 'capability adapter android ios windows' },
    { id: 'report-generator', title: 'Hisobot eksport qilish (PDF/CSV)', category: 'AI & TAHLIL', icon: FileText, keywords: 'export pdf csv json hisobot chiqarish' },
    { id: 'notifications', title: 'Bildirishnomalar markazi', category: 'TIZIM', icon: Bell, keywords: 'notifications xabarlar ogohlantirish' },
    { id: 'security', title: 'Xavfsizlik va PIN-kod', category: 'TIZIM', icon: ShieldCheck, keywords: 'security xavfsizlik parol pin lock' },
    { id: 'trust-privacy', title: 'Ishonch va Maxfiylik markazi', category: 'TIZIM', icon: ShieldCheck, keywords: 'trust privacy audit log ruxsatlar' },
  ];

  const filteredCommands = navigationCommands.filter((cmd) => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      cmd.title.toLowerCase().includes(q) ||
      cmd.category.toLowerCase().includes(q) ||
      cmd.keywords.toLowerCase().includes(q)
    );
  });

  const handleSelect = (tabId: string) => {
    navigate(tabId);
    onClose();
  };

  const handleChildSelect = (childId: string) => {
    setActiveChildId(childId);
    navigate('overview');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-black/75 backdrop-blur-md animate-fade-in">
      <div
        className="w-full max-w-2xl bg-[#0D1428] border border-cyan-500/30 rounded-3xl shadow-[0_0_50px_rgba(0,217,255,0.2)] overflow-hidden flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Header */}
        <div className="p-4 border-b border-slate-800/80 flex items-center gap-3 bg-[#0B1024]">
          <Search className="w-5 h-5 text-cyan-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Qidiruv (masalan: ilovalar, dars rejimi, Jasur, hisobot, AI)..."
            className="flex-1 bg-transparent text-white placeholder-slate-500 text-sm font-medium focus:outline-none"
          />
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
              ESC
            </span>
            <button
              onClick={onClose}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Quick Children Selector Pills */}
        <div className="px-4 py-2.5 bg-[#090E20] border-b border-slate-800/60 flex items-center gap-2 overflow-x-auto">
          <span className="text-[11px] font-bold text-slate-400 shrink-0">Farzandlar:</span>
          {childrenList.map((c) => (
            <button
              key={c.id}
              onClick={() => handleChildSelect(c.id)}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-slate-800/80 hover:bg-blue-600/30 text-xs text-slate-300 hover:text-white border border-slate-700/60 transition shrink-0"
            >
              <span>{c.avatar}</span>
              <span className="font-bold">{c.name}</span>
            </button>
          ))}
        </div>

        {/* Results List */}
        <div className="overflow-y-auto p-3 space-y-1 divide-y divide-slate-800/40">
          {filteredCommands.length === 0 ? (
            <div className="py-12 text-center text-slate-400 text-sm">
              <Search className="w-8 h-8 text-slate-600 mx-auto mb-2" />
              Natija topilmadi. Boshqa so‘z bilan izlab ko‘ring.
            </div>
          ) : (
            filteredCommands.map((cmd) => {
              const Icon = cmd.icon;
              return (
                <button
                  key={cmd.id}
                  onClick={() => handleSelect(cmd.id)}
                  className="w-full flex items-center justify-between p-3 rounded-2xl hover:bg-gradient-to-r hover:from-blue-600/20 hover:to-cyan-600/20 hover:border-cyan-500/30 border border-transparent transition text-left group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-slate-800/80 group-hover:bg-blue-600/30 border border-slate-700 group-hover:border-cyan-500/40 flex items-center justify-center text-cyan-400 shrink-0 transition">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="truncate">
                      <span className="text-xs font-bold text-white group-hover:text-cyan-300 block truncate transition">
                        {cmd.title}
                      </span>
                      <span className="text-[10px] text-slate-500 uppercase tracking-wider font-mono">
                        {cmd.category}
                      </span>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-cyan-400 group-hover:translate-x-0.5 transition shrink-0" />
                </button>
              );
            })
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="p-3 bg-[#0B1024] border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
          <div className="flex items-center gap-3">
            <span>Tanlash: <kbd className="px-1.5 py-0.5 bg-slate-800 rounded text-slate-300 font-mono text-[10px]">Enter</kbd></span>
            <span>Yopish: <kbd className="px-1.5 py-0.5 bg-slate-800 rounded text-slate-300 font-mono text-[10px]">ESC</kbd></span>
          </div>
          <span className="text-cyan-400 font-mono font-bold">YOSH AVLOD v20.0 SEARCH</span>
        </div>
      </div>
    </div>
  );
};
