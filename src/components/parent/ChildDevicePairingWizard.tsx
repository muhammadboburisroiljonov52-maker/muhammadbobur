import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Smartphone,
  Laptop,
  Tablet,
  QrCode,
  Copy,
  Check,
  RefreshCw,
  ShieldCheck,
  Bell,
  Clock,
  MapPin,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  X,
  CheckCircle2,
  AlertTriangle,
  Lock,
  Cpu,
  Info,
  Radio,
  Share2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useLanguage } from '../../contexts/LanguageContext';

interface ChildDevicePairingWizardProps {
  isOpen: boolean;
  onClose: () => void;
  defaultChildId?: string;
}

export type PairingStep =
  | 'SELECT_CHILD'
  | 'SELECT_DEVICE_TYPE'
  | 'PAIRING_CODE'
  | 'QR_CODE'
  | 'CONFIRM_ON_DEVICE'
  | 'EXPLAIN_PERMISSIONS'
  | 'CHECKING_STATUS'
  | 'SUCCESS';

export const ChildDevicePairingWizard: React.FC<ChildDevicePairingWizardProps> = ({
  isOpen,
  onClose,
  defaultChildId,
}) => {
  const { childrenList, activeChild, setActiveChild, pairedDevices, addNotification, addAuditLog } = useApp();
  const { t } = useLanguage();

  const [step, setStep] = useState<PairingStep>('SELECT_CHILD');
  const [selectedChildId, setSelectedChildId] = useState<string>(defaultChildId || activeChild?.id || 'child_1');
  const [deviceType, setDeviceType] = useState<'ANDROID' | 'IOS' | 'WINDOWS' | 'MACOS' | 'OTHER'>('ANDROID');
  const [deviceName, setDeviceName] = useState('Samsung Galaxy A54');
  
  // Pairing Code Generation & Timer
  const [pairingCode, setPairingCode] = useState('YA-849201');
  const [timerSeconds, setTimerSeconds] = useState(300); // 5 minutes
  const [copied, setCopied] = useState(false);

  // Permission toggles state
  const [permissions, setPermissions] = useState({
    screenTime: true,
    appUsage: true,
    notifications: true,
    location: false,
    eyeCare: true,
  });

  // Simulated sync check
  const [syncProgress, setSyncProgress] = useState(0);
  const [syncState, setSyncState] = useState<'CONNECTING' | 'VERIFYING' | 'PAIRED'>('CONNECTING');

  // Regenerate random 6-digit code
  const regenerateCode = () => {
    const random6 = Math.floor(100000 + Math.random() * 900000);
    setPairingCode(`YA-${random6}`);
    setTimerSeconds(300);
    setCopied(false);
  };

  // Countdown timer
  useEffect(() => {
    if (!isOpen) return;
    const interval = setInterval(() => {
      setTimerSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [isOpen]);

  // Handle Simulated Verification Flow
  useEffect(() => {
    if (step === 'CHECKING_STATUS') {
      setSyncProgress(10);
      setSyncState('CONNECTING');

      const t1 = setTimeout(() => {
        setSyncProgress(55);
        setSyncState('VERIFYING');
      }, 1200);

      const t2 = setTimeout(() => {
        setSyncProgress(100);
        setSyncState('PAIRED');
        setStep('SUCCESS');

        // Add real notification and audit log
        const child = childrenList.find((c) => c.id === selectedChildId);
        addNotification(
          'Yangi Qurilma Ulandi',
          `${child?.name || 'Farzand'} uchun ${deviceName} (${deviceType}) muvaffaqiyatli ulandi.`,
          'SUCCESS'
        );
        addAuditLog(
          'DEVICE_PAIRED',
          `${deviceName} (${pairingCode}) ${child?.name} profiliga biriktirildi.`,
          'INFO'
        );
      }, 2600);

      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }
  }, [step]);

  if (!isOpen) return null;

  const targetChild = childrenList.find((c) => c.id === selectedChildId) || childrenList[0];

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(pairingCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const stepOrder: PairingStep[] = [
    'SELECT_CHILD',
    'SELECT_DEVICE_TYPE',
    'PAIRING_CODE',
    'QR_CODE',
    'CONFIRM_ON_DEVICE',
    'EXPLAIN_PERMISSIONS',
    'CHECKING_STATUS',
    'SUCCESS',
  ];

  const currentStepIndex = stepOrder.indexOf(step) + 1;

  return (
    <div
      id="child-pairing-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in"
    >
      <div
        id="child-pairing-wizard-card"
        className="w-full max-w-2xl bg-[#0B132B] border border-cyan-500/30 rounded-3xl shadow-[0_0_50px_rgba(0,217,255,0.15)] overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-800/80 bg-[#070B18]/90 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-md">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-black text-white flex items-center gap-2">
                <span>Farzand Qurilmasini Ulash</span>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                  QADAM {currentStepIndex} / 8
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Xavfsiz va shaffof usulda qurilmani platformaga bog‘lang
              </p>
            </div>
          </div>
          <button
            id="close-pairing-modal-btn"
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-900 h-1.5 overflow-hidden">
          <div
            className="bg-gradient-to-r from-cyan-500 to-blue-500 h-full transition-all duration-300"
            style={{ width: `${(currentStepIndex / 8) * 100}%` }}
          />
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1 space-y-6">
          <AnimatePresence mode="wait">
            {/* STEP 1: SELECT CHILD */}
            {step === 'SELECT_CHILD' && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <div className="space-y-1">
                  <h3 className="text-lg font-black text-white">1. Qaysi farzandingizning qurilmasini ulamoqchisiz?</h3>
                  <p className="text-xs text-slate-400">
                    Qurilma to‘g‘ri profilga biriktirilishi uchun farzandni tanlang:
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {childrenList.map((child) => (
                    <button
                      key={child.id}
                      onClick={() => setSelectedChildId(child.id)}
                      className={`p-4 rounded-2xl border text-left flex items-center gap-3 transition ${
                        selectedChildId === child.id
                          ? 'bg-cyan-500/15 border-cyan-400 shadow-[0_0_20px_rgba(0,217,255,0.2)]'
                          : 'bg-[#0E162E] border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-2xl">
                        {child.avatar}
                      </div>
                      <div className="flex-1">
                        <span className="text-sm font-black text-white block">{child.name}</span>
                        <span className="text-xs text-slate-400 block">{child.age} yosh • {child.grade}-sinf</span>
                      </div>
                      {selectedChildId === child.id && (
                        <CheckCircle2 className="w-5 h-5 text-cyan-400" />
                      )}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* STEP 2: SELECT DEVICE TYPE */}
            {step === 'SELECT_DEVICE_TYPE' && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <div className="space-y-1">
                  <h3 className="text-lg font-black text-white">2. Qurilma turini tanlang</h3>
                  <p className="text-xs text-slate-400">
                    Farzandingiz {targetChild.name} foydalanayotgan operatsion tizimni belgilang:
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                  {[
                    { id: 'ANDROID', label: 'Android', icon: Smartphone, desc: 'Telefon & Planshet' },
                    { id: 'IOS', label: 'iPhone / iPad', icon: Tablet, desc: 'Apple iOS' },
                    { id: 'WINDOWS', label: 'Windows', icon: Laptop, desc: 'Kompyuter & Noutbuk' },
                    { id: 'MACOS', label: 'macOS', icon: Laptop, desc: 'MacBook / iMac' },
                  ].map((dev) => {
                    const Icon = dev.icon;
                    return (
                      <button
                        key={dev.id}
                        onClick={() => {
                          setDeviceType(dev.id as any);
                          if (dev.id === 'ANDROID') setDeviceName('Samsung Galaxy A54');
                          if (dev.id === 'IOS') setDeviceName('iPad 10.2');
                          if (dev.id === 'WINDOWS') setDeviceName('Lenovo ThinkPad');
                          if (dev.id === 'MACOS') setDeviceName('MacBook Air');
                        }}
                        className={`p-4 rounded-2xl border text-center flex flex-col items-center gap-2 transition ${
                          deviceType === dev.id
                            ? 'bg-cyan-500/15 border-cyan-400 shadow-[0_0_20px_rgba(0,217,255,0.2)]'
                            : 'bg-[#0E162E] border-slate-800 hover:border-slate-700'
                        }`}
                      >
                        <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-cyan-400">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="text-xs font-black text-white block">{dev.label}</span>
                          <span className="text-[10px] text-slate-400">{dev.desc}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="p-4 rounded-2xl bg-[#0E162E] border border-slate-800 space-y-2">
                  <label className="text-xs font-bold text-slate-300 block">Qurilma nomi (ixtiyoriy):</label>
                  <input
                    type="text"
                    value={deviceName}
                    onChange={(e) => setDeviceName(e.target.value)}
                    placeholder="Masalan: Azizbekning telefoni"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#070B18] border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </motion.div>
            )}

            {/* STEP 3: PAIRING CODE */}
            {step === 'PAIRING_CODE' && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-5"
              >
                <div className="space-y-1">
                  <h3 className="text-lg font-black text-white">3. Maxsus 6-xonali ulanish kodi</h3>
                  <p className="text-xs text-slate-400">
                    Farzand qurilmasidagi Yosh Avlod ilovasiga quyidagi kodni kiriting:
                  </p>
                </div>

                <div className="p-6 rounded-3xl bg-[#070B18] border border-cyan-500/40 shadow-[0_0_30px_rgba(0,217,255,0.15)] text-center space-y-4">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                    Bir martalik dinamik kod
                  </span>
                  <div className="text-4xl sm:text-5xl font-mono font-black text-cyan-300 tracking-widest">
                    {pairingCode}
                  </div>
                  
                  <div className="flex items-center justify-center gap-2 text-xs font-mono text-amber-400">
                    <Clock className="w-4 h-4" />
                    <span>Yaroqlilik muddati: {formatTimer(timerSeconds)}</span>
                  </div>

                  <div className="flex items-center justify-center gap-3 pt-2">
                    <button
                      onClick={handleCopy}
                      className="px-4 py-2 rounded-xl bg-cyan-500 text-black text-xs font-bold flex items-center gap-2 hover:bg-cyan-400 transition"
                    >
                      {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      <span>{copied ? 'Nusxalandi!' : 'Kodni nusxalash'}</span>
                    </button>
                    <button
                      onClick={regenerateCode}
                      className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold flex items-center gap-2 hover:bg-slate-700 transition"
                    >
                      <RefreshCw className="w-4 h-4" />
                      <span>Yangilash</span>
                    </button>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-blue-950/40 border border-blue-500/30 text-xs text-blue-200 flex items-start gap-2.5">
                  <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span>
                    Agar farzandingiz yonida bo‘lsangiz, keyingi qadamda QR kod orqali 1 soniyada ulanish ham mumkin.
                  </span>
                </div>
              </motion.div>
            )}

            {/* STEP 4: QR CODE */}
            {step === 'QR_CODE' && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-5"
              >
                <div className="space-y-1">
                  <h3 className="text-lg font-black text-white">4. QR Kod orqali tezkor ulanish</h3>
                  <p className="text-xs text-slate-400">
                    Farzand qurilmasining kamerasi orqali quyidagi QR kodni skaner qiling:
                  </p>
                </div>

                <div className="flex flex-col items-center justify-center p-6 rounded-3xl bg-white text-slate-900 shadow-xl space-y-3 max-w-xs mx-auto">
                  <div className="p-3 bg-slate-100 rounded-2xl border border-slate-300">
                    <QrCode className="w-48 h-48 text-slate-950" />
                  </div>
                  <div className="text-center">
                    <span className="text-xs font-mono font-black text-slate-800">{pairingCode}</span>
                    <p className="text-[10px] text-slate-500">Yosh Avlod v20.0 Secure Handshake</p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* STEP 5: CONFIRM ON DEVICE */}
            {step === 'CONFIRM_ON_DEVICE' && (
              <motion.div
                key="step5"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <div className="space-y-1">
                  <h3 className="text-lg font-black text-white">5. Farzand qurilmasida tasdiqlash</h3>
                  <p className="text-xs text-slate-400">
                    Farzand qurilmasi ekranida quyidagi bildirishnoma chiqqanligini tekshiring:
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#070B18] border border-cyan-500/30 space-y-3">
                  <div className="flex items-center gap-2.5 text-xs font-bold text-cyan-300">
                    <Radio className="w-4 h-4 text-cyan-400 animate-pulse" />
                    <span>Qurilma ekrandagi ko‘rinish:</span>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-center space-y-2">
                    <span className="text-sm font-black text-white block">
                      "Ota-ona (${targetChild.name}) qurilmasiga ulanishni tasdiqlaysizmi?"
                    </span>
                    <p className="text-xs text-slate-400">
                      Bu ulanish orqali dars jadvali, o‘yin taymeri va xavfsizlik sozlamalari sinxronlanadi.
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 text-xs text-emerald-300 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Farzand qurilmasida "Ruxsat berish" tugmasi bosildi.</span>
                </div>
              </motion.div>
            )}

            {/* STEP 6: EXPLAIN PERMISSIONS */}
            {step === 'EXPLAIN_PERMISSIONS' && (
              <motion.div
                key="step6"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <div className="space-y-1">
                  <h3 className="text-lg font-black text-white">6. Shaffof ruxsatnomalar va maxfiylik</h3>
                  <p className="text-xs text-slate-400">
                    Platforma faqat kerakli funksiyalar uchun ruxsat oladi. Hech qanday yashirin josuslik yo‘q:
                  </p>
                </div>

                <div className="space-y-2.5">
                  {[
                    {
                      key: 'screenTime',
                      title: 'Screen Time & Ilova foydalanishi',
                      desc: 'O‘yin va dars vaqtini o‘lchash va avtomatik taymerni boshqarish uchun.',
                      icon: Clock,
                    },
                    {
                      key: 'appUsage',
                      title: 'Ilovalar xavfsizligi',
                      desc: 'Zararli dasturlardan himoya qilish va yoshga mos bo‘lmagan kontentni cheklash.',
                      icon: Lock,
                    },
                    {
                      key: 'notifications',
                      title: 'Ota-ona bildirishnomalari',
                      desc: 'Muhim xavfsizlik va dars vaqtlari haqida eslatmalar yuborish.',
                      icon: Bell,
                    },
                    {
                      key: 'location',
                      title: 'Xavfsiz hudud & Joylashuv',
                      desc: 'Faqat favqulodda vaziyatlarda va ochiq bildirishnoma bilan ishlaydi.',
                      icon: MapPin,
                    },
                    {
                      key: 'eyeCare',
                      title: 'Ko‘z salomatligi & Tana holati (Face & Eye AI)',
                      desc: 'Kamera tasvirlari serverga yuborilmaydi, faqat qurilmaning o‘zida tahlil qilinadi.',
                      icon: Cpu,
                    },
                  ].map((perm) => {
                    const Icon = perm.icon;
                    const isChecked = (permissions as any)[perm.key];
                    return (
                      <div
                        key={perm.key}
                        onClick={() =>
                          setPermissions((prev) => ({
                            ...prev,
                            [perm.key]: !isChecked,
                          }))
                        }
                        className="p-3.5 rounded-2xl bg-[#0E162E] border border-slate-800 hover:border-slate-700 flex items-start gap-3 cursor-pointer transition"
                      >
                        <div className="w-8 h-8 rounded-xl bg-slate-800 flex items-center justify-center text-cyan-400 shrink-0 mt-0.5">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-white">{perm.title}</span>
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                isChecked ? 'bg-cyan-500/20 text-cyan-300' : 'bg-slate-800 text-slate-500'
                              }`}
                            >
                              {isChecked ? 'Faol' : 'O‘chiq'}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-400 mt-0.5">{perm.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* STEP 7: CHECKING STATUS */}
            {step === 'CHECKING_STATUS' && (
              <motion.div
                key="step7"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="py-12 flex flex-col items-center justify-center text-center space-y-6"
              >
                <div className="relative">
                  <div className="w-24 h-24 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 animate-spin">
                    <RefreshCw className="w-10 h-10" />
                  </div>
                  <Sparkles className="w-6 h-6 text-cyan-300 absolute top-0 right-0 animate-bounce" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg font-black text-white">Qurilma bilan sinxronizatsiya qilinmoqda...</h3>
                  <p className="text-xs text-slate-400 max-w-sm font-mono">
                    {syncState === 'CONNECTING' && 'Qurilma bilan xavfsiz SSL/TLS kanal o‘rnatilmoqda...'}
                    {syncState === 'VERIFYING' && 'Ruxsatnomalar va xavfsizlik kalitlari tekshirilmoqda...'}
                    {syncState === 'PAIRED' && 'Muvaffaqiyatli ulandi!'}
                  </p>
                </div>

                <div className="w-64 bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-800">
                  <div
                    className="bg-gradient-to-r from-cyan-500 to-blue-500 h-full transition-all duration-300"
                    style={{ width: `${syncProgress}%` }}
                  />
                </div>
              </motion.div>
            )}

            {/* STEP 8: SUCCESS */}
            {step === 'SUCCESS' && (
              <motion.div
                key="step8"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="py-6 flex flex-col items-center justify-center text-center space-y-5"
              >
                <div className="w-20 h-20 rounded-3xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shadow-[0_0_40px_rgba(0,214,143,0.3)]">
                  <CheckCircle2 className="w-10 h-10" />
                </div>

                <div className="space-y-1">
                  <h3 className="text-xl font-black text-white">Qurilma Muvaffaqiyatli Ulandi! 🎉</h3>
                  <p className="text-xs text-slate-300 max-w-md">
                    <strong className="text-cyan-300">{deviceName}</strong> endi <strong className="text-white">{targetChild.name}</strong>ning profili bilan to‘liq bog‘landi.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#070B18] border border-slate-800 text-left w-full space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">Farzand:</span>
                    <span className="font-bold text-white">{targetChild.avatar} {targetChild.name}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">Qurilma:</span>
                    <span className="font-bold text-cyan-300">{deviceName} ({deviceType})</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">Holat:</span>
                    <span className="font-bold text-emerald-400 flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      Faol & Himoyalangan
                    </span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-slate-800 bg-[#070B18]/90 flex items-center justify-between">
          {step !== 'SUCCESS' && step !== 'CHECKING_STATUS' ? (
            <>
              <button
                onClick={() => {
                  const idx = stepOrder.indexOf(step);
                  if (idx > 0) setStep(stepOrder[idx - 1]);
                }}
                disabled={step === 'SELECT_CHILD'}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition ${
                  step === 'SELECT_CHILD'
                    ? 'opacity-40 cursor-not-allowed text-slate-500'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Orqaga</span>
              </button>

              <button
                onClick={() => {
                  const idx = stepOrder.indexOf(step);
                  if (idx < stepOrder.length - 1) {
                    setStep(stepOrder[idx + 1]);
                  }
                }}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-xs font-bold text-white shadow-lg shadow-cyan-500/25 flex items-center gap-2 transition"
              >
                <span>{step === 'EXPLAIN_PERMISSIONS' ? 'Ulanishni tekshirish' : 'Keyingisi'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </>
          ) : step === 'SUCCESS' ? (
            <div className="w-full flex items-center justify-end gap-3">
              <button
                onClick={onClose}
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-600 text-xs font-black text-white shadow-lg shadow-cyan-500/25 transition hover:scale-[1.01]"
              >
                Tugatish va Dashboardga Qaytish
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};
