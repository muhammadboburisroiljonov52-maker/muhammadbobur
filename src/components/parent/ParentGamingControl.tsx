import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { GamingRules, OperatingMode } from '../../types';
import {
  Gamepad2,
  Clock,
  ShieldAlert,
  Save,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Sliders,
  Moon,
  Sparkles,
  Lock,
  Smartphone,
  Plus,
  Trash2,
  Flame,
  Zap,
  BookOpen,
  GraduationCap,
  ShieldCheck,
  Bell,
  Eye,
  Info,
} from 'lucide-react';
import { formatMinutes } from '../../utils/formatters';

export const ParentGamingControl: React.FC = () => {
  const {
    gamingRules,
    updateGamingRules,
    activeChild,
    simulateStudyTimeAdd,
    setChildMode,
    addAuditLog,
    addNotification,
  } = useApp();

  const [formRules, setFormRules] = useState<GamingRules>({ ...gamingRules });
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [showSimulatorLockModal, setShowSimulatorLockModal] = useState(false);
  const [activePreset, setActivePreset] = useState<number | 'custom'>(
    [15, 30, 45, 60].includes(gamingRules.dailyGamingLimitMinutes)
      ? gamingRules.dailyGamingLimitMinutes
      : 'custom'
  );

  const handleSave = () => {
    updateGamingRules(formRules);
    setSavedSuccess(true);
    addAuditLog('GAMING_RULES_UPDATED', `O‘yin qoidalari yangilandi: kunlik ${formRules.dailyGamingLimitMinutes} daqiqa (${activeChild.name})`);
    addNotification('Qoidalar saqlandi', `Farzand qurilmasiga yangi limitlar yuborildi.`, 'SUCCESS');
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handlePresetSelect = (mins: number) => {
    setActivePreset(mins);
    setFormRules({
      ...formRules,
      dailyGamingLimitMinutes: mins,
      restrictedAfterMinutes: mins,
      warningThresholdMinutes: Math.max(5, mins - 10),
      finalWarningThresholdMinutes: Math.max(2, mins - 5),
    });
  };

  const handleModeChange = (mode: OperatingMode) => {
    setChildMode(activeChild.id, mode);
    addAuditLog('OPERATING_MODE_CHANGED', `Yangi operatsion rejim: ${mode} (${activeChild.name})`);
    addNotification('Rejim o‘zgartirildi', `Farzand uchun ${mode} rejimi faollashtirildi.`, 'INFO');
  };

  const handleResetDefaults = () => {
    const defaults: GamingRules = {
      id: gamingRules.id || 'rules_default',
      childId: activeChild.id,
      dailyGamingLimitMinutes: 60,
      weeklyGamingLimitMinutes: 360,
      warningThresholdMinutes: 50,
      finalWarningThresholdMinutes: 55,
      restrictedAfterMinutes: 60,
      allowStudyBonusTime: true,
      bonusMinutesPerStudyHour: 15,
      bedtimeLockStart: '22:00',
      bedtimeLockEnd: '07:00',
      blockedCategories: ['Gambling', 'Excessive Violence', 'Adult Content'],
      appSpecificLimits: {
        'PUBG Mobile': 30,
        'Brawl Stars': 20,
        'Roblox': 30,
        'TikTok': 0,
      },
    };
    setFormRules(defaults);
    updateGamingRules(defaults);
    setActivePreset(60);
    setSavedSuccess(true);
  };

  const operatingModes: Array<{
    id: OperatingMode;
    title: string;
    description: string;
    icon: any;
    color: string;
  }> = [
    {
      id: 'NORMAL',
      title: 'Oddiy Rejim (Normal)',
      description: 'Kundalik odatiy foydalanish va rejalashtirilgan limitlar faol.',
      icon: ShieldCheck,
      color: 'from-blue-600 to-indigo-600',
    },
    {
      id: 'STUDY_MODE',
      title: 'Ta’lim Rejimi (Study)',
      description: 'Faqat Yosh Avlod va ta’lim ilovalari ochiq. Barcha o‘yinlar bloklanadi.',
      icon: BookOpen,
      color: 'from-cyan-600 to-blue-600',
    },
    {
      id: 'EXAM_MODE',
      title: 'Imtihon Rejimi (Exam)',
      description: 'O‘yinlar, TikTok, YouTube va barcha chalg‘ituvchi ilovalar to‘liq cheklanadi.',
      icon: GraduationCap,
      color: 'from-amber-600 to-orange-600',
    },
    {
      id: 'SLEEP_MODE',
      title: 'Tungi Uyqu Rejimi (Sleep)',
      description: 'Belgilangan vaqtda barcha ko‘ngilochar ilovalar o‘chiriladi va ekran tinchlantiriladi.',
      icon: Moon,
      color: 'from-purple-600 to-indigo-700',
    },
    {
      id: 'VACATION_MODE',
      title: 'Favqulodda / Dam Olish (Emergency)',
      description: 'Ota-ona tomonidan vaqtincha barcha o‘yinlar darhol bloklanadi yoki ruxsat etiladi.',
      icon: AlertTriangle,
      color: 'from-rose-600 to-red-700',
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-[#0f172a]/70 backdrop-blur-xl border border-slate-800/80 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-rose-500 to-amber-500 p-0.5 shadow-lg shadow-rose-500/20 flex items-center justify-center">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center text-rose-400">
              <Gamepad2 className="w-6 h-6" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-black text-white">O‘yin Nazorati & Cheklov Dvigateli</h1>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-300 text-xs font-bold border border-amber-500/30">
                {formRules.dailyGamingLimitMinutes} daqiqa/kun
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              {activeChild.name} uchun avtomatik ogohlantirish, cheklash va ta’lim bonusi qoidalari
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowSimulatorLockModal(true)}
            className="px-3.5 py-2 rounded-xl bg-purple-600/20 hover:bg-purple-600/30 text-purple-300 border border-purple-500/30 text-xs font-bold transition flex items-center gap-1.5"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Lock Screen Ko‘rish</span>
          </button>

          <button
            onClick={handleResetDefaults}
            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition flex items-center gap-1.5 border border-slate-700"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Standart</span>
          </button>

          <button
            onClick={handleSave}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-black shadow-lg shadow-blue-500/25 transition flex items-center gap-1.5"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Saqlash</span>
          </button>
        </div>
      </div>

      {savedSuccess && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold flex items-center gap-2 animate-fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>Qoidalar muvaffaqiyatli saqlandi va {activeChild.name} qurilmasiga yuborildi!</span>
        </div>
      )}

      {/* 1. Operating Modes Selector */}
      <div className="p-6 rounded-3xl bg-[#0f172a]/70 backdrop-blur-xl border border-slate-800/80 shadow-2xl space-y-4">
        <div>
          <h2 className="text-base font-black text-white flex items-center gap-2">
            <Sliders className="w-4 h-4 text-blue-400" />
            <span>Faol Operatsion Rejimlar</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Rejimni tanlash orqali bolaning qurilmasidagi qoidalarni bir zumda o‘zgartiring
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {operatingModes.map((mode) => {
            const Icon = mode.icon;
            const isCurrent = activeChild.activeMode === mode.id;

            return (
              <button
                key={mode.id}
                onClick={() => handleModeChange(mode.id)}
                className={`p-4 rounded-2xl text-left border transition-all duration-200 flex flex-col justify-between ${
                  isCurrent
                    ? 'bg-gradient-to-tr from-blue-950/60 to-slate-900 border-blue-500 shadow-lg shadow-blue-500/20 ring-1 ring-blue-500/50'
                    : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 text-slate-300'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className={`p-2 rounded-xl bg-gradient-to-tr ${mode.color} text-white shadow-md`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    {isCurrent && (
                      <span className="px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 text-[10px] font-extrabold border border-blue-500/30">
                        FAOL
                      </span>
                    )}
                  </div>
                  <h3 className="font-extrabold text-white text-xs mb-1">{mode.title}</h3>
                  <p className="text-[11px] text-slate-400 leading-relaxed">{mode.description}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Daily Gaming Limit Presets */}
      <div className="p-6 rounded-3xl bg-[#0f172a]/70 backdrop-blur-xl border border-slate-800/80 shadow-2xl space-y-4">
        <div>
          <h2 className="text-base font-black text-white flex items-center gap-2">
            <Clock className="w-4 h-4 text-amber-400" />
            <span>Kunlik O‘yin Vaqti Limitini Sozlash</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Standart tavsiya etilgan me’yorlar yoki o‘zingiz istagan daqiqani tanlang
          </p>
        </div>

        {/* Preset Pills */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {[15, 30, 45, 60].map((mins) => (
            <button
              key={mins}
              onClick={() => handlePresetSelect(mins)}
              className={`p-4 rounded-2xl border text-center transition flex flex-col items-center justify-center ${
                activePreset === mins
                  ? 'bg-blue-600 text-white border-blue-400 shadow-lg shadow-blue-500/25'
                  : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:bg-slate-800'
              }`}
            >
              <span className="text-2xl font-black font-mono">{mins}</span>
              <span className="text-[11px] font-bold mt-0.5">daqiqa / kun</span>
            </button>
          ))}

          <button
            onClick={() => setActivePreset('custom')}
            className={`p-4 rounded-2xl border text-center transition flex flex-col items-center justify-center ${
              activePreset === 'custom'
                ? 'bg-amber-600 text-white border-amber-400 shadow-lg shadow-amber-500/25'
                : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <span className="text-sm font-extrabold">Boshqa Vaqt</span>
            <span className="text-[10px] font-bold mt-1 text-slate-400">Qo‘lda kiritish</span>
          </button>
        </div>

        {activePreset === 'custom' && (
          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center gap-4">
            <label className="text-xs text-slate-300 font-bold">Maxsus kunlik limit (daqiqa):</label>
            <input
              type="number"
              min="5"
              max="240"
              value={formRules.dailyGamingLimitMinutes ?? 60}
              onChange={(e) => {
                const val = Number(e.target.value);
                setFormRules({
                  ...formRules,
                  dailyGamingLimitMinutes: val,
                  restrictedAfterMinutes: val,
                });
              }}
              className="w-32 bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2 text-white font-mono font-bold text-center"
            />
          </div>
        )}
      </div>

      {/* 3. Three-Tier Warning Timeline */}
      <div className="p-6 rounded-3xl bg-[#0f172a]/70 backdrop-blur-xl border border-slate-800/80 shadow-2xl space-y-6">
        <div>
          <h2 className="text-base font-black text-white flex items-center gap-2">
            <Bell className="w-4 h-4 text-amber-400" />
            <span>Bosqichma-bosqich Ogohlantirish & Cheklash Tizimi</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Bola o‘yin o‘ynashni boshlaganidan so‘ng sun’iy intellekt quyidagi oraliqlarda vaziyatni boshqaradi
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Stage 1: Warning (10 min left) */}
          <div className="p-5 rounded-2xl bg-amber-950/20 border border-amber-500/30 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-amber-400 uppercase tracking-wider">
                1-Bosqich: Do‘stona Eslatma
              </span>
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-white font-mono">
                {formRules.warningThresholdMinutes}
              </span>
              <span className="text-xs text-slate-400">daqiqa</span>
            </div>
            <p className="text-[11px] text-slate-300">
              Limit tugashiga 10 daqiqa qolganda do‘stona bildirishnoma ko‘rsatiladi.
            </p>
            <div>
              <label className="text-[10px] text-slate-400 block mb-1">O‘zgartirish (daqiqa):</label>
              <input
                type="number"
                min="5"
                max="120"
                value={formRules.warningThresholdMinutes ?? 45}
                onChange={(e) =>
                  setFormRules({
                    ...formRules,
                    warningThresholdMinutes: Number(e.target.value),
                  })
                }
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-white font-mono focus:border-amber-400 outline-none"
              />
            </div>
          </div>

          {/* Stage 2: Final Warning (5 min left) */}
          <div className="p-5 rounded-2xl bg-orange-950/20 border border-orange-500/30 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-orange-400 uppercase tracking-wider">
                2-Bosqich: So‘nggi Ogohlantirish
              </span>
              <span className="w-2.5 h-2.5 rounded-full bg-orange-400"></span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-white font-mono">
                {formRules.finalWarningThresholdMinutes ?? 55}
              </span>
              <span className="text-xs text-slate-400">daqiqa</span>
            </div>
            <p className="text-[11px] text-slate-300">
              5 daqiqa qolganda o‘yinni saqlash va darsga tayyorlanish so‘raladi.
            </p>
            <div>
              <label className="text-[10px] text-slate-400 block mb-1">O‘zgartirish (daqiqa):</label>
              <input
                type="number"
                min="10"
                max="150"
                value={formRules.finalWarningThresholdMinutes ?? 55}
                onChange={(e) =>
                  setFormRules({
                    ...formRules,
                    finalWarningThresholdMinutes: Number(e.target.value),
                  })
                }
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-white font-mono focus:border-orange-400 outline-none"
              />
            </div>
          </div>

          {/* Stage 3: Full Lockout */}
          <div className="p-5 rounded-2xl bg-rose-950/20 border border-rose-500/30 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-rose-400 uppercase tracking-wider">
                3-Bosqich: To‘liq Cheklash
              </span>
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400"></span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-white font-mono">
                {formRules.restrictedAfterMinutes ?? 60}
              </span>
              <span className="text-xs text-slate-400">daqiqa</span>
            </div>
            <p className="text-[11px] text-slate-300">
              Limit tugaganda o‘yin yopiladi va bolaga do‘stona ekran blokirovkasi ko‘rsatiladi.
            </p>
            <div>
              <label className="text-[10px] text-slate-400 block mb-1">O‘zgartirish (daqiqa):</label>
              <input
                type="number"
                min="15"
                max="240"
                value={formRules.restrictedAfterMinutes ?? 60}
                onChange={(e) =>
                  setFormRules({
                    ...formRules,
                    restrictedAfterMinutes: Number(e.target.value),
                    dailyGamingLimitMinutes: Number(e.target.value),
                  })
                }
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-white font-mono focus:border-rose-400 outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 4. Study Bonus Incentive Engine */}
      <div className="p-6 rounded-3xl bg-[#0f172a]/70 backdrop-blur-xl border border-slate-800/80 shadow-2xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-cyan-400" />
            <div>
              <h2 className="text-base font-black text-white">Ta’lim Orqali Bonus Vaqt Olish Mexanizmi</h2>
              <p className="text-xs text-slate-400">
                Bola 1 soat dars yoki test bajarsa, qonuniy qo‘shimcha o‘yin vaqti beriladi
              </p>
            </div>
          </div>

          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={formRules.allowStudyBonusTime}
              onChange={(e) =>
                setFormRules({
                  ...formRules,
                  allowStudyBonusTime: e.target.checked,
                })
              }
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
          </label>
        </div>

        {formRules.allowStudyBonusTime && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
              <label className="text-xs font-bold text-slate-300 block">
                Har 1 soat dars uchun beriladigan bonus:
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="number"
                  min="5"
                  max="45"
                  value={formRules.bonusMinutesPerStudyHour}
                  onChange={(e) =>
                    setFormRules({
                      ...formRules,
                      bonusMinutesPerStudyHour: Number(e.target.value),
                    })
                  }
                  className="w-24 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white font-mono font-bold"
                />
                <span className="text-xs text-slate-400">daqiqa o‘yin bonusi</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-white block">Sinov Simulyatori</span>
                <span className="text-[11px] text-slate-400">+30 daqiqa dars simulyatsiyasi</span>
              </div>
              <button
                onClick={() => simulateStudyTimeAdd(30)}
                className="px-3.5 py-2 rounded-xl bg-cyan-600/20 hover:bg-cyan-600/30 text-cyan-300 border border-cyan-500/30 text-xs font-bold flex items-center gap-1.5 transition"
              >
                <Zap className="w-3.5 h-3.5" />
                <span>+30 daqiqa dars qo‘shish</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Child Lock Screen Simulator Modal */}
      {showSimulatorLockModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#0b1329] border border-blue-500/40 rounded-3xl p-6 shadow-2xl text-center space-y-4 animate-scale-up">
            <div className="w-16 h-16 rounded-3xl bg-amber-500/10 border border-amber-500/30 text-amber-400 mx-auto flex items-center justify-center text-3xl shadow-lg shadow-amber-500/10">
              ⏳
            </div>

            <div className="space-y-1">
              <span className="text-[10px] font-black uppercase tracking-widest text-amber-400">
                BOLANING QURILMASIDAGI KO‘RINISH
              </span>
              <h3 className="text-lg font-black text-white">Bugungi O‘yin Vaqti Yakunlandi!</h3>
              <p className="text-xs text-slate-400 leading-relaxed max-w-xs mx-auto">
                Bugun uchun belgilangan <strong>{formRules.dailyGamingLimitMinutes} daqiqa</strong> o‘yin vaqti to‘liq ishlatildi. Ko‘zlaringizga dam bering yoki ta’lim darslarini bajarib, bonus vaqt yutib oling!
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2 text-xs text-left">
              <div className="flex items-center gap-2 text-cyan-300 font-bold">
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>Bonus olish usullari:</span>
              </div>
              <ul className="text-slate-400 text-[11px] space-y-1 pl-6 list-disc">
                <li>Yosh Avlod darslaridan 1 ta mavzu o‘qish (+15 daqiqa)</li>
                <li>20-20-20 ko‘z mashqini bajarish (+10 daqiqa)</li>
                <li>Ota-ona bergan vazifani yakunlash</li>
              </ul>
            </div>

            <button
              onClick={() => setShowSimulatorLockModal(false)}
              className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition shadow-lg shadow-blue-500/25"
            >
              Simulyatsiyani Yopish
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
