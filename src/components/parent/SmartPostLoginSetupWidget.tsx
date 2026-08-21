import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CheckCircle2,
  Sparkles,
  Sliders,
  ChevronRight,
  Shield,
  Smartphone,
  Bell,
  Eye,
  Clock,
  X,
  ArrowRight
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface SmartPostLoginSetupWidgetProps {
  onOpenFullSetup: () => void;
  onDismiss?: () => void;
}

export const SmartPostLoginSetupWidget: React.FC<SmartPostLoginSetupWidgetProps> = ({
  onOpenFullSetup,
  onDismiss,
}) => {
  const [isDismissed, setIsDismissed] = useState(false);
  const { parentProfile, authorizedDevices, gamingRules } = useApp();

  if (isDismissed) return null;

  const checklist = [
    { label: 'PROFILE', status: 'COMPLETE', icon: CheckCircle2, text: 'Ota-ona profili' },
    { label: 'CHILD', status: 'COMPLETE', icon: CheckCircle2, text: 'Farzand profili' },
    { label: 'DEVICE', status: authorizedDevices.length > 0 ? 'COMPLETE' : 'IN_PROGRESS', progress: `${authorizedDevices.length} ta`, icon: Smartphone, text: 'Ulangan qurilmalar' },
    { label: 'PERMISSIONS', status: 'IN_PROGRESS', progress: '3/5', icon: Shield, text: 'Xavfsizlik ruxsatlari' },
    { label: 'GOALS', status: 'IN_PROGRESS', progress: '1/3', icon: Sliders, text: 'Ekran va dars maqsadlari' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="p-5 sm:p-6 rounded-3xl bg-gradient-to-br from-[#0B1528] via-[#091020] to-[#040813] border border-cyan-500/30 shadow-2xl relative overflow-hidden space-y-4"
    >
      {/* Glow highlight */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header with dismiss */}
      <div className="flex items-center justify-between relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/15 text-cyan-400 flex items-center justify-center border border-cyan-500/30">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-black text-white">
              Platformani sozlashni davom ettiramizmi?
            </h3>
            <p className="text-xs text-slate-400">
              YOSH AVLOD xavfsizlik va bolangiz dars rejasini to‘liq yakunlang
            </p>
          </div>
        </div>

        <button
          onClick={() => {
            setIsDismissed(true);
            if (onDismiss) onDismiss();
          }}
          className="p-1.5 rounded-lg text-slate-500 hover:text-slate-300 hover:bg-slate-850 transition"
          title="Yopish"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Progress Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 relative z-10">
        {checklist.map((item, idx) => {
          const isDone = item.status === 'COMPLETE';
          return (
            <div
              key={idx}
              className={`p-3 rounded-2xl border text-left transition ${
                isDone
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                  : 'bg-slate-900/80 border-slate-800 text-slate-300'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-black uppercase tracking-wider">
                  {item.label}
                </span>
                {isDone ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <span className="text-[10px] font-mono font-bold text-cyan-400 bg-cyan-500/10 px-1.5 py-0.5 rounded">
                    {item.progress}
                  </span>
                )}
              </div>
              <p className="text-[11px] font-medium text-slate-400 truncate">
                {item.text}
              </p>
            </div>
          );
        })}
      </div>

      {/* Action CTA Buttons */}
      <div className="flex flex-wrap items-center gap-3 pt-1 relative z-10">
        <button
          onClick={onOpenFullSetup}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 font-black text-xs transition shadow-lg shadow-cyan-500/20 flex items-center gap-2"
        >
          <span>Sozlashni davom ettirish</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={() => {
            setIsDismissed(true);
            if (onDismiss) onDismiss();
          }}
          className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-850 text-slate-400 hover:text-slate-200 text-xs font-bold border border-slate-800 transition"
        >
          Keyinroq
        </button>
      </div>
    </motion.div>
  );
};
