import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  ShieldAlert,
  Gamepad2,
  BookOpen,
  Moon,
  Lock,
  Unlock,
  AlertTriangle,
  Clock,
  Sparkles,
  CheckCircle2,
  X,
  Zap,
} from 'lucide-react';

export const FamilyControlCenter: React.FC = () => {
  const {
    childrenList,
    pairedDevices,
    addNotification,
    addAuditLog,
    setOperatingMode,
    operatingMode,
  } = useApp();

  const [confirmModal, setConfirmModal] = useState<{
    isOpen: boolean;
    title: string;
    description: string;
    actionType: string;
  }>({
    isOpen: false,
    title: '',
    description: '',
    actionType: '',
  });

  const [isLoading, setIsLoading] = useState(false);

  const handleTriggerAction = (title: string, description: string, actionType: string) => {
    setConfirmModal({
      isOpen: true,
      title,
      description,
      actionType,
    });
  };

  const handleExecuteConfirmedAction = () => {
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      const action = confirmModal.actionType;

      if (action === 'BLOCK_GAMES') {
        setOperatingMode('FOCUS_MODE');
        addNotification('🛑 O‘yinlar Bloklandi', 'Barcha ulangan qurilmalarda o‘yinlar to‘xtatildi!', 'WARNING');
        addAuditLog('FAMILY_CONTROL_BLOCK_GAMES', 'Ota-ona bir klikda o‘yinlarni blokladi');
      } else if (action === 'STUDY_MODE') {
        setOperatingMode('STUDY_MODE');
        addNotification('📚 Study Mode Yoqildi', 'Faqat ta’lim va o‘quv ilovalari ruxsat etildi!', 'SUCCESS');
        addAuditLog('FAMILY_CONTROL_STUDY_MODE', 'Study Mode yoqildi');
      } else if (action === 'SLEEP_MODE') {
        setOperatingMode('SLEEP_MODE');
        addNotification('🌙 Sleep Mode Faollashtirildi', 'Barcha ekranlar tungi uyqu rejimiga o‘tkazildi!', 'INFO');
        addAuditLog('FAMILY_CONTROL_SLEEP_MODE', 'Sleep Mode yoqildi');
      } else if (action === 'EMERGENCY_LOCK') {
        setOperatingMode('FOCUS_MODE');
        addNotification('🚨 EMERGENCY MODE', 'Favqulodda xavfsizlik rejimi: Barcha ekranlar va o‘yinlar qulflandi!', 'SOS');
        addAuditLog('FAMILY_CONTROL_EMERGENCY_LOCK', 'Emergency Mode faollashtirildi');
      } else if (action === 'UNLOCK_ALL') {
        setOperatingMode('NORMAL');
        addNotification('🔓 Qurilmalar Qulfdan Chiqarildi', 'Barcha qurilmalar normal rejimga qaytarildi.', 'SUCCESS');
        addAuditLog('FAMILY_CONTROL_UNLOCK_ALL', 'Qurilmalar unlock qilindi');
      }

      setConfirmModal({ ...confirmModal, isOpen: false });
    }, 700);
  };

  const actions = [
    {
      id: 'BLOCK_GAMES',
      title: 'O‘yinlarni Instant Bloklash',
      description: 'Barcha farzandlar qurilmasida o‘yinlar va ko‘ngilochar kontentni darhol to‘xtatadi.',
      icon: Gamepad2,
      color: 'from-rose-600 to-red-600',
      badge: 'STRICT',
    },
    {
      id: 'STUDY_MODE',
      title: 'Study Mode (Dars Rejimi)',
      description: 'Faqat kitoblar, Python IDE va o‘quv platformalarini ochiq qoldiradi.',
      icon: BookOpen,
      color: 'from-blue-600 to-indigo-600',
      badge: 'EDUCATION',
    },
    {
      id: 'SLEEP_MODE',
      title: 'Uyqu va Tungi Rejim',
      description: 'Ekran yorug‘ligini o‘chiradi va tungi qoidalarni o‘rnatadi.',
      icon: Moon,
      color: 'from-indigo-600 to-purple-600',
      badge: 'WELLBEING',
    },
    {
      id: 'EMERGENCY_LOCK',
      title: '🚨 Emergency Family Mode',
      description: 'Favqulodda xavfsizlik: Barcha qurilmalarga darhol blokirovka qo‘yiladi.',
      icon: ShieldAlert,
      color: 'from-amber-600 to-rose-700',
      badge: 'CRITICAL',
    },
    {
      id: 'UNLOCK_ALL',
      title: 'Barcha Qurilmalarni Ochiqlash',
      description: 'Qurilmalardan barcha vaqtincha cheklov va blokirovlarni olib tashlaydi.',
      icon: Unlock,
      color: 'from-emerald-600 to-teal-600',
      badge: 'RESET',
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl mx-auto">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-rose-500/20 text-rose-400 border border-rose-500/30 flex items-center justify-center shrink-0 shadow-xl shadow-rose-500/10">
            <Zap className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-black text-white">One-Click Family Control Center</h2>
              <span className="px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 text-xs font-bold border border-rose-500/30">
                Live MDM Control
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-1">
              {childrenList.length} ta farzand va {pairedDevices.length} ta qurilmaga 1-klikda birgalikda ta’sir ko‘rsatish.
            </p>
          </div>
        </div>

        <div className="px-4 py-2 rounded-2xl bg-slate-950 border border-slate-800 text-xs font-extrabold text-cyan-400 font-mono">
          Hozirgi Rejim: <span className="text-white uppercase">{operatingMode}</span>
        </div>
      </div>

      {/* Grid of One-Click Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {actions.map((act) => {
          const Icon = act.icon;
          return (
            <div
              key={act.id}
              className="p-5 rounded-3xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className={`p-3 rounded-2xl bg-gradient-to-tr ${act.color} text-white shadow-md`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-slate-950 text-slate-400 border border-slate-800">
                    {act.badge}
                  </span>
                </div>
                <h3 className="text-base font-black text-white">{act.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{act.description}</p>
              </div>

              <button
                onClick={() =>
                  handleTriggerAction(
                    act.title,
                    `Chaqirilayotgan harakat: ${act.description}. ${pairedDevices.length} ta qurilma ushbu buyruqni qabul qiladi.`,
                    act.id
                  )
                }
                className={`w-full py-3 rounded-2xl bg-gradient-to-r ${act.color} hover:opacity-90 text-white font-extrabold text-xs transition shadow-lg flex items-center justify-center gap-2`}
              >
                <span>Harakatni Bajarish</span>
              </button>
            </div>
          );
        })}
      </div>

      {/* Confirmation Dialog Modal */}
      {confirmModal.isOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in">
          <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-5 relative shadow-2xl">
            <button
              onClick={() => setConfirmModal({ ...confirmModal, isOpen: false })}
              className="absolute top-4 right-4 p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-black text-white">{confirmModal.title}</h3>
                <span className="text-[10px] text-amber-400 font-bold uppercase">Tasdiqlash Talab Qilinadi</span>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed bg-slate-950 p-3.5 rounded-2xl border border-slate-800">
              {confirmModal.description}
            </p>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setConfirmModal({ ...confirmModal, isOpen: false })}
                className="flex-1 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-extrabold transition"
              >
                BEKOR QILISH
              </button>

              <button
                type="button"
                onClick={handleExecuteConfirmedAction}
                disabled={isLoading}
                className="flex-1 py-3 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white text-xs font-black transition shadow-lg flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <span>TASDIQLASH</span>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
