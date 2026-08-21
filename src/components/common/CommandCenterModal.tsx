import React, { useState, useEffect } from 'react';
import {
  Search,
  Command,
  Shield,
  Gamepad2,
  Clock,
  Sparkles,
  Zap,
  Smartphone,
  AlertTriangle,
  BookOpen,
  X,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface CommandCenterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateTab?: (tab: string) => void;
}

export const CommandCenterModal: React.FC<CommandCenterModalProps> = ({
  isOpen,
  onClose,
  onNavigateTab,
}) => {
  const { childrenList, addNotification, addAuditLog, setOperatingMode } = useApp();
  const [query, setQuery] = useState('');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const navigate = (tab: string) => {
    if (typeof onNavigateTab === 'function') {
      onNavigateTab(tab);
    } else {
      window.location.hash = tab;
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          // Open search modal
          const searchBtn = document.getElementById('command-center-trigger');
          if (searchBtn) searchBtn.click();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const quickCommands = [
    {
      id: 'cmd_study',
      title: 'Study Mode (Ta’lim Rejimi) ni Yoqish (/learning)',
      category: 'REJIMLAR',
      icon: BookOpen,
      action: () => {
        setOperatingMode('STUDY_MODE');
        showFeedback('📚 Study Mode faollashtirildi!');
      },
    },
    {
      id: 'cmd_normal',
      title: 'Normal (Odatdiy) Rejimga Qaytish',
      category: 'REJIMLAR',
      icon: Zap,
      action: () => {
        setOperatingMode('NORMAL');
        showFeedback('⚡ Normal rejimga o‘tildi.');
      },
    },
    {
      id: 'cmd_emergency',
      title: '🚨 Emergency Family Mode (Favqulodda Bloklash)',
      category: 'XAVFSIZLIK',
      icon: AlertTriangle,
      action: () => {
        setOperatingMode('FOCUS_MODE');
        showFeedback('🚨 EMERGENCY MODE: Barcha ko‘ngilochar kontentlar qulflandi!');
      },
    },
    {
      id: 'nav_gaming',
      title: 'O‘yin Qoidalari & Vasiylik Taymerini Ochish',
      category: 'NAVIGATSIYA',
      icon: Gamepad2,
      action: () => {
        navigate('gaming-control');
        onClose();
      },
    },
    {
      id: 'nav_devices',
      title: 'Ulangan Qurilmalar & MDM Holatini Ko‘rish (/devices)',
      category: 'NAVIGATSIYA',
      icon: Smartphone,
      action: () => {
        navigate('devices');
        onClose();
      },
    },
    {
      id: 'nav_ai',
      title: 'AI Parent Assistant bilan Muloqot (/ai)',
      category: 'NAVIGATSIYA',
      icon: Sparkles,
      action: () => {
        navigate('ai-assistant');
        onClose();
      },
    },
    {
      id: 'nav_skills',
      title: 'Skill Tree 2.0 & Career Navigator (/skills)',
      category: 'RIVOJLANISH',
      icon: Sparkles,
      action: () => {
        navigate('future-lab');
        onClose();
      },
    },
  ];

  const showFeedback = (msg: string) => {
    setToastMsg(msg);
    addNotification('⚡ Command Executed', msg, 'SUCCESS');
    addAuditLog('COMMAND_CENTER_EXECUTE', msg);
    setTimeout(() => {
      setToastMsg(null);
      onClose();
    }, 1200);
  };

  const filteredCommands = quickCommands.filter(
    (c) =>
      c.title.toLowerCase().includes(query.toLowerCase()) ||
      c.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-start justify-center pt-20 p-4 animate-fade-in">
      <div className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden relative space-y-4 p-6">
        {/* Header Search Bar */}
        <div className="relative flex items-center border-b border-slate-800 pb-4">
          <Search className="w-5 h-5 text-cyan-400 absolute left-3" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buyruq, qidiruv yoki harakatni yozing (Ctrl + K)..."
            className="w-full bg-slate-950 border border-slate-800 rounded-2xl pl-11 pr-12 py-3 text-sm font-bold text-white focus:outline-none focus:border-cyan-500"
            autoFocus
          />
          <button
            onClick={onClose}
            className="absolute right-3 p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Feedback Toast Banner */}
        {toastMsg && (
          <div className="p-3.5 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center gap-2 animate-bounce">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>{toastMsg}</span>
          </div>
        )}

        {/* Shortcut Info */}
        <div className="flex items-center justify-between text-[10px] font-extrabold text-slate-400 uppercase tracking-wider px-1">
          <span>YOSH AVLOD COMMAND CENTER v20.0 PREMIUM</span>
          <span className="flex items-center gap-1 bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
            <Command className="w-3 h-3" /> + K
          </span>
        </div>

        {/* Commands List */}
        <div className="max-h-80 overflow-y-auto space-y-2 pr-1">
          {filteredCommands.length === 0 ? (
            <div className="p-8 text-center text-slate-500 text-xs">
              Bunday buyruq topilmadi. Boshqachasini sinab ko‘ring...
            </div>
          ) : (
            filteredCommands.map((cmd) => {
              const Icon = cmd.icon;
              return (
                <button
                  key={cmd.id}
                  onClick={cmd.action}
                  className="w-full p-3.5 rounded-2xl bg-slate-950 hover:bg-slate-800/80 border border-slate-800 hover:border-cyan-500/40 text-left transition flex items-center justify-between gap-3 group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-cyan-400 group-hover:bg-cyan-500 group-hover:text-slate-950 transition">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-black text-white group-hover:text-cyan-300 transition">
                        {cmd.title}
                      </h4>
                      <span className="text-[10px] font-bold text-slate-400 uppercase">
                        Kategoriya: {cmd.category}
                      </span>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-cyan-400 transition" />
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
