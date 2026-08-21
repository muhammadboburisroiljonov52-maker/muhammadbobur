import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Shield,
  Gamepad2,
  BrainCircuit,
  Lock,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  CheckCircle2,
  Smartphone,
  Laptop,
  Tablet,
  Globe,
  Bell,
  Bot,
  QrCode,
  Copy,
  Check,
  Eye,
  User,
  Info,
  Clock,
  ShieldCheck,
  AlertTriangle,
  Flame,
  KeyRound,
  Mail,
  Phone,
  HelpCircle,
  X,
  RefreshCw,
  Layers,
  ChevronRight,
  Sliders,
  Moon,
  BookOpen,
  Award,
  Zap,
  MapPin,
  Compass,
  Cpu,
  GraduationCap,
  HeartHandshake,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';

export type OnboardingStep =
  | 'OPENING'
  | 'HOW_IT_WORKS'
  | 'ROLE_CHOOSER'
  | 'PARENT_LOGIN'
  | 'PARENT_FORGOT_PASS'
  | 'CHILD_LOGIN'
  | 'ADMIN_LOGIN'
  // 15 SEQUENTIAL ONBOARDING QUESTIONS
  | 'Q1_USER_ROLE'
  | 'Q2_MAIN_GOAL'
  | 'Q3_CHILD_COUNT'
  | 'Q4_CHILD_AGE'
  | 'Q5_DEVICES'
  | 'Q6_PAIRING_CONSENT'
  | 'Q7_DATA_CONTROL'
  | 'Q8_LOCATION_CONSENT'
  | 'Q9_NOTIFICATION_TRIGGERS'
  | 'Q10_GAMING_LIMIT'
  | 'Q11_STUDY_TIME'
  | 'Q12_SLEEP_SCHEDULE'
  | 'Q13_SCHOOL_MODE'
  | 'Q14_AI_ASSISTANT'
  | 'Q15_FINAL_CONFIRMATION';

interface MasterOnboardingFlowProps {
  initialStep?: OnboardingStep;
  onComplete: (role: UserRole) => void;
  onCancel?: () => void;
}

export const MasterOnboardingFlow: React.FC<MasterOnboardingFlowProps> = ({
  initialStep = 'OPENING',
  onComplete,
  onCancel,
}) => {
  const { setCurrentUser, switchRole, addChild, updateGamingRules, addNotification, addAuditLog } = useApp();

  // Navigation History Stack
  const [history, setHistory] = useState<OnboardingStep[]>([initialStep]);
  const currentStep = history[history.length - 1] || 'OPENING';

  const navigateTo = (step: OnboardingStep) => {
    setHistory((prev) => [...prev, step]);
  };

  const goBack = () => {
    if (history.length > 1) {
      setHistory((prev) => prev.slice(0, -1));
    } else if (onCancel) {
      onCancel();
    }
  };

  // --- 15 QUESTIONS STATE ---
  // Q1: User Role in Family
  const [userRoleType, setUserRoleType] = useState<'OTA' | 'ONA' | 'VASIY' | 'FARZAND' | 'ADMIN'>('OTA');

  // Q2: Main Platform Goal
  const [mainGoal, setMainGoal] = useState<string>('Barchasi');

  // Q3: Number of Children
  const [childCount, setChildCount] = useState<string>('2');

  // Q4: Age Group of Children
  const [childAgeGroup, setChildAgeGroup] = useState<string>('8–10 yosh');

  // Q5: Devices used
  const [selectedDevices, setSelectedDevices] = useState<string[]>(['Android', 'Windows']);

  // Q6: Pairing Consent
  const [pairingConsent, setPairingConsent] = useState<'HA' | 'KEYINROQ'>('HA');

  // Q7: Data to Control
  const [dataControlItems, setDataControlItems] = useState<string[]>([
    'Screen Time',
    'O‘yinlar',
    'Ilovalar',
    'Ta\'lim faoliyati',
    'Qurilma xavfsizligi',
  ]);

  // Q8: Location Consent
  const [locationConsent, setLocationConsent] = useState<'HA' | 'YOQ' | 'KEYINROQ'>('HA');

  // Q9: Notification Triggers
  const [selectedNotifTriggers, setSelectedNotifTriggers] = useState<string[]>([
    'Muhim xavfsizlik holatlarida',
    'Screen-time limitiga yaqinlashganda',
    'O‘quv faoliyati pasayganda',
  ]);

  // Q10: Daily Gaming & Media Limit (minutes)
  const [gamingLimitMinutes, setGamingLimitMinutes] = useState<number>(60);

  // Q11: Daily Study Time (minutes)
  const [studyTimeMinutes, setStudyTimeMinutes] = useState<number>(60);

  // Q12: Sleep Schedule
  const [sleepScheduleActive, setSleepScheduleActive] = useState<boolean>(true);
  const [sleepStartTime, setSleepStartTime] = useState<string>('21:30');
  const [wakeEndTime, setWakeEndTime] = useState<string>('07:00');

  // Q13: School Mode
  const [schoolModeType, setSchoolModeType] = useState<'STRICT' | 'NORMAL' | 'FLEXIBLE'>('NORMAL');

  // Q14: AI Parent Assistant
  const [aiAssistantActive, setAiAssistantActive] = useState<boolean>(true);

  // Q15: Terms & Privacy Confirmation
  const [confirmedSettings, setConfirmedSettings] = useState<boolean>(true);
  const [acceptedPrivacyTerms, setAcceptedPrivacyTerms] = useState<boolean>(true);

  // --- AUTH STATES ---
  // Parent Login Form
  const [parentLoginEmail, setParentLoginEmail] = useState('ota@yoshavlod.uz');
  const [parentLoginPass, setParentLoginPass] = useState('parol12345');
  const [parent2FAToggle, setParent2FAToggle] = useState(false);
  const [parent2FACode, setParent2FACode] = useState('');
  const [parentRememberMe, setParentRememberMe] = useState(true);
  const [parentLoginError, setParentLoginError] = useState('');
  const [parentLoginLoading, setParentLoginLoading] = useState(false);

  // Child Login Form
  const [childFamilyCode, setChildFamilyCode] = useState('YA-849201');
  const [selectedChildAccount, setSelectedChildAccount] = useState('Azizbek');
  const [childPinInput, setChildPinInput] = useState('1234');
  const [childLoginLoading, setChildLoginLoading] = useState(false);

  // Admin Login Form
  const [adminEmailInput, setAdminEmailInput] = useState('admin@yoshavlod.uz');
  const [adminPassInput, setAdminPassInput] = useState('admin999');
  const [admin2FAInput, setAdmin2FAInput] = useState('849201');
  const [adminLoginLoading, setAdminLoginLoading] = useState(false);

  // Forgot password modal state
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSuccess, setForgotSuccess] = useState(false);

  // Helper for question numbering
  const questionSteps: OnboardingStep[] = [
    'Q1_USER_ROLE',
    'Q2_MAIN_GOAL',
    'Q3_CHILD_COUNT',
    'Q4_CHILD_AGE',
    'Q5_DEVICES',
    'Q6_PAIRING_CONSENT',
    'Q7_DATA_CONTROL',
    'Q8_LOCATION_CONSENT',
    'Q9_NOTIFICATION_TRIGGERS',
    'Q10_GAMING_LIMIT',
    'Q11_STUDY_TIME',
    'Q12_SLEEP_SCHEDULE',
    'Q13_SCHOOL_MODE',
    'Q14_AI_ASSISTANT',
    'Q15_FINAL_CONFIRMATION',
  ];

  const currentQIndex = questionSteps.indexOf(currentStep);
  const isQuestionStep = currentQIndex !== -1;

  // Handle Parent Authentication Submission
  const handleParentLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setParentLoginLoading(true);
    setParentLoginError('');

    setTimeout(() => {
      setParentLoginLoading(false);
      localStorage.setItem('yosh_avlod_parent_token', 'token_parent_verified');
      localStorage.setItem('yosh_avlod_onboarding_completed', 'true');
      
      setCurrentUser({
        id: 'user_parent',
        role: 'PARENT',
        email: parentLoginEmail,
        fullName: 'Anvar Karimov (Ota)',
      });
      switchRole('PARENT');
      addNotification('Xush Kelibsiz!', 'Ota-ona portaliga muvaffaqiyatli kirdingiz.', 'SUCCESS');
      addAuditLog('PARENT_LOGIN', `${parentLoginEmail} tizimga kirdi`, 'INFO');
      onComplete('PARENT');
    }, 600);
  };

  // Handle Child Authentication Submission
  const handleChildLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setChildLoginLoading(true);

    setTimeout(() => {
      setChildLoginLoading(false);
      localStorage.setItem('yosh_avlod_child_token', 'token_child_verified');
      localStorage.setItem('yosh_avlod_onboarding_completed', 'true');

      setCurrentUser({
        id: 'user_child',
        role: 'CHILD',
        email: 'azizbek@yoshavlod.uz',
        fullName: `${selectedChildAccount} (Farzand)`,
      });
      switchRole('CHILD');
      addNotification('Salom Azizbek!', 'Farzand portaliga kirdingiz. Bugungi topshiriqlaringiz tayyor!', 'SUCCESS');
      addAuditLog('CHILD_LOGIN', `${selectedChildAccount} tizimga kirdi (Oila kodi: ${childFamilyCode})`, 'INFO');
      onComplete('CHILD');
    }, 600);
  };

  // Handle Admin Authentication Submission
  const handleAdminLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAdminLoginLoading(true);

    setTimeout(() => {
      setAdminLoginLoading(false);
      localStorage.setItem('yosh_avlod_admin_token', 'token_admin_verified');
      localStorage.setItem('yosh_avlod_onboarding_completed', 'true');

      setCurrentUser({
        id: 'user_admin',
        role: 'ADMIN',
        email: adminEmailInput,
        fullName: 'Super Administrator',
      });
      switchRole('ADMIN');
      addNotification('Admin Rejimi', 'Boshqaruv va audit tizimiga kirdingiz.', 'INFO');
      addAuditLog('ADMIN_LOGIN', `Admin ${adminEmailInput} tizimga kirdi`, 'CRITICAL');
      onComplete('ADMIN');
    }, 600);
  };

  // Handle Final Onboarding Save & Finish
  const handleFinalOnboardingFinish = () => {
    // 1. Save rules to AppContext
    updateGamingRules({
      dailyGamingLimitMinutes: gamingLimitMinutes,
      studyScheduleEnabled: true,
      studyStartTime: '14:00',
      studyEndTime: '18:00',
      sleepRestrictionEnabled: sleepScheduleActive,
      sleepStartTime: sleepStartTime,
      sleepEndTime: wakeEndTime,
    });

    // 2. Persist to LocalStorage
    localStorage.setItem('yosh_avlod_onboarding_completed', 'true');
    localStorage.setItem(
      'yosh_avlod_user_preferences',
      JSON.stringify({
        userRoleType,
        mainGoal,
        childCount,
        childAgeGroup,
        selectedDevices,
        pairingConsent,
        dataControlItems,
        locationConsent,
        selectedNotifTriggers,
        gamingLimitMinutes,
        studyTimeMinutes,
        sleepScheduleActive,
        sleepStartTime,
        wakeEndTime,
        schoolModeType,
        aiAssistantActive,
      })
    );

    // 3. Route according to role
    if (userRoleType === 'ADMIN') {
      setCurrentUser({
        id: 'user_admin',
        role: 'ADMIN',
        email: 'admin@yoshavlod.uz',
        fullName: 'Administrator',
      });
      switchRole('ADMIN');
      onComplete('ADMIN');
    } else if (userRoleType === 'FARZAND') {
      setCurrentUser({
        id: 'user_child',
        role: 'CHILD',
        email: 'farzand@yoshavlod.uz',
        fullName: 'Azizbek (Farzand)',
      });
      switchRole('CHILD');
      onComplete('CHILD');
    } else {
      setCurrentUser({
        id: 'user_parent',
        role: 'PARENT',
        email: 'ota.ona@yoshavlod.uz',
        fullName: userRoleType === 'ONA' ? 'Ona (Karimova)' : 'Ota (Karimov)',
      });
      switchRole('PARENT');
      addNotification(
        'Onboarding Yakunlandi!',
        'Barcha 15 ta parametr saqlandi va profilingiz tayyorlandi.',
        'SUCCESS'
      );
      addAuditLog('ONBOARDING_COMPLETED', 'Foydalanuvchi 15-savolli tizim sozlashini yakunladi.', 'INFO');
      onComplete('PARENT');
    }
  };

  return (
    <div className="min-h-screen bg-[#070B18] text-white flex flex-col justify-between selection:bg-cyan-500 selection:text-black relative overflow-hidden font-sans">
      {/* Background ambient lighting */}
      <div className="fixed top-0 left-1/4 w-[700px] h-[700px] bg-cyan-600/10 rounded-full blur-[160px] pointer-events-none -z-10" />
      <div className="fixed bottom-0 right-1/4 w-[700px] h-[700px] bg-blue-600/10 rounded-full blur-[160px] pointer-events-none -z-10" />

      {/* Top Navbar Header */}
      <header className="px-6 sm:px-12 py-5 border-b border-slate-800/80 bg-[#070B18]/80 backdrop-blur-xl flex items-center justify-between z-20">
        <div
          onClick={() => navigateTo('OPENING')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/25 group-hover:scale-105 transition-transform">
            <span className="font-black text-xl">Y</span>
          </div>
          <div>
            <h1 className="text-base font-black tracking-tight text-white flex items-center gap-2">
              <span>YOSH AVLOD</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                v20.0 PREMIUM
              </span>
            </h1>
            <p className="text-[10px] text-slate-400 font-mono tracking-wider uppercase">
              AI Family Life OS
            </p>
          </div>
        </div>

        {/* Header Right Actions */}
        <div className="flex items-center gap-3">
          {currentStep !== 'OPENING' && (
            <button
              onClick={() => navigateTo('OPENING')}
              className="text-xs text-slate-400 hover:text-white px-3 py-1.5 rounded-xl hover:bg-slate-800 transition"
            >
              Bosh sahifaga
            </button>
          )}
          <button
            onClick={() => navigateTo('ROLE_CHOOSER')}
            className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 border border-slate-700 transition"
          >
            Kirish portallari
          </button>
        </div>
      </header>

      {/* Main Flow Container */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-8 z-10">
        <AnimatePresence mode="wait">
          {/* =========================================================================
              1. OPENING WELCOME SCREEN
             ========================================================================= */}
          {currentStep === 'OPENING' && (
            <motion.div
              key="opening"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full max-w-4xl space-y-8 text-center py-6"
            >
              {/* Hero Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500/15 via-blue-500/15 to-indigo-500/15 border border-cyan-500/30 text-cyan-300 text-xs font-black shadow-[0_0_20px_rgba(0,217,255,0.2)]">
                <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
                <span>O‘zbekistonda 1-raqamli AI Oila va Farzand Salomatligi Tizimi</span>
              </div>

              {/* Title & Subtitle */}
              <div className="space-y-4 max-w-2xl mx-auto">
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
                  Farzandingizning raqamli hayotini{' '}
                  <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                    xavfsizroq, sog‘lomroq va foydaliroq
                  </span>{' '}
                  boshqaring.
                </h1>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  Ekran vaqti, ta’lim balansi, o‘yinlar intizomi va AI maslahatchi — barchasi ota-ona va farzand o‘rtasidagi ishonchga asoslangan yagona platformada.
                </p>
              </div>

              {/* 3 Main Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 max-w-xl mx-auto">
                {/* 1. Boshlash (Triggers 15-question wizard) */}
                <button
                  id="welcome-start-wizard-btn"
                  onClick={() => navigateTo('Q1_USER_ROLE')}
                  className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-400 hover:from-blue-500 hover:to-cyan-400 text-black font-black text-sm shadow-[0_0_35px_rgba(0,217,255,0.4)] flex items-center justify-center gap-3 transition-all hover:scale-105 group"
                >
                  <Sparkles className="w-4 h-4 text-black group-hover:rotate-12 transition" />
                  <span>Boshlash</span>
                  <ArrowRight className="w-4 h-4 text-black group-hover:translate-x-1 transition" />
                </button>

                {/* 2. Akkauntim bor (Opens Role Portal Chooser) */}
                <button
                  id="welcome-login-chooser-btn"
                  onClick={() => navigateTo('ROLE_CHOOSER')}
                  className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-[#0D1428] hover:bg-slate-800/90 text-white font-bold text-sm border border-slate-700 hover:border-cyan-500/50 flex items-center justify-center gap-2 transition"
                >
                  <KeyRound className="w-4 h-4 text-cyan-400" />
                  <span>Men allaqachon akkauntim bor</span>
                </button>

                {/* 3. Platforma qanday ishlaydi? */}
                <button
                  id="welcome-how-it-works-btn"
                  onClick={() => navigateTo('HOW_IT_WORKS')}
                  className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-slate-900/60 hover:bg-slate-800 text-slate-300 hover:text-white font-bold text-sm border border-slate-800 hover:border-slate-700 flex items-center justify-center gap-2 transition"
                >
                  <HelpCircle className="w-4 h-4 text-indigo-400" />
                  <span>Platforma qanday ishlaydi?</span>
                </button>
              </div>

              {/* 4 Core Pillars Preview */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-10 text-left">
                {[
                  {
                    title: 'Smart Screen Time',
                    desc: 'O‘yin va dars vaqtini avtomatik muvozanatlash',
                    icon: Clock,
                    color: 'text-cyan-400',
                    border: 'border-cyan-500/20',
                  },
                  {
                    title: '12 Fan & Darslar',
                    desc: 'O‘zbekiston maktab darsliklariga mos testlar',
                    icon: BookOpen,
                    color: 'text-emerald-400',
                    border: 'border-emerald-500/20',
                  },
                  {
                    title: 'Face & Eye AI',
                    desc: 'Ko‘z masofasi va gavda holatini xavfsiz nazorat qilish',
                    icon: Eye,
                    color: 'text-purple-400',
                    border: 'border-purple-500/20',
                  },
                  {
                    title: 'AI Parent Assistant',
                    desc: 'Pedagogik tahlillar va individual maslahatlar',
                    icon: Bot,
                    color: 'text-amber-400',
                    border: 'border-amber-500/20',
                  },
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={idx}
                      className={`p-4 rounded-3xl bg-[#0D1428]/90 border ${item.border} space-y-2 shadow-lg backdrop-blur-md`}
                    >
                      <div className={`w-9 h-9 rounded-xl bg-slate-900 flex items-center justify-center ${item.color}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <h4 className="text-xs font-black text-white">{item.title}</h4>
                      <p className="text-[11px] text-slate-400 leading-snug">{item.desc}</p>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* =========================================================================
              2. PLATFORMA QANDAY ISHLAYDI? (HOW IT WORKS MODAL/VIEW)
             ========================================================================= */}
          {currentStep === 'HOW_IT_WORKS' && (
            <motion.div
              key="how-it-works"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-3xl bg-[#0D1428] border border-cyan-500/30 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center">
                    <Compass className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-black text-white">YOSH AVLOD qanday ishlaydi?</h2>
                    <p className="text-xs text-slate-400">4 ta asosiy ustun bo‘yicha ekotizim tushuntirishi</p>
                  </div>
                </div>
                <button
                  onClick={goBack}
                  className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-[#070B18] border border-slate-800 space-y-2">
                  <div className="flex items-center gap-2 text-cyan-400 font-bold text-xs">
                    <Clock className="w-4 h-4" />
                    <span>1. Screen Time & Dinamik Qoidalar</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Farzand dars bilan shug‘ullangan sari, o‘yin vaqti qonuniy va adolatli tarzda ochiladi. Hech qanday janjalsiz raqamli intizom shakllanadi.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#070B18] border border-slate-800 space-y-2">
                  <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs">
                    <GraduationCap className="w-4 h-4" />
                    <span>2. Gamifikatsiyalashgan Ta’lim</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Matematika, Dasturlash, Ingliz tili va fanlar bo‘yicha XP to‘plash, sertifikatlar olish va qiziqarli missiyalar.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#070B18] border border-slate-800 space-y-2">
                  <div className="flex items-center gap-2 text-purple-400 font-bold text-xs">
                    <Eye className="w-4 h-4" />
                    <span>3. Face & Eye Wellness AI</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Kamera tasvirlari serverga yuborilmaydi (100% lokal). Faqat ko‘zning ekranga yaqinligi va charchoq darajasi tahlil qilinadi.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#070B18] border border-slate-800 space-y-2">
                  <div className="flex items-center gap-2 text-amber-400 font-bold text-xs">
                    <Bot className="w-4 h-4" />
                    <span>4. AI Parent Assistant</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Ota-onaga farzandning kunlik kayfiyati, o‘quv faolligi va psixologik holati bo‘yicha tushunarli xulosalar taqdim etadi.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-between">
                <span className="text-xs font-bold text-cyan-200">Hoziroq 15 ta savolli qulay sozlashni boshlang!</span>
                <button
                  onClick={() => navigateTo('Q1_USER_ROLE')}
                  className="px-4 py-2 rounded-xl bg-cyan-500 text-black text-xs font-black hover:bg-cyan-400 transition"
                >
                  Sozlashni boshlash
                </button>
              </div>
            </motion.div>
          )}

          {/* =========================================================================
              3. ROLE CHOOSER PORTAL
             ========================================================================= */}
          {currentStep === 'ROLE_CHOOSER' && (
            <motion.div
              key="role-chooser"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-2xl bg-[#0D1428] border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl"
            >
              <div className="text-center space-y-2">
                <h2 className="text-2xl font-black text-white">Kirish portalini tanlang</h2>
                <p className="text-xs text-slate-400">
                  Har bir rol uchun alohida, xavfsiz va maxsus interfeys mavjud:
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                {/* Parent Portal */}
                <button
                  onClick={() => navigateTo('PARENT_LOGIN')}
                  className="p-5 rounded-3xl bg-[#070B18] border border-cyan-500/30 hover:border-cyan-400 text-left space-y-3 transition group hover:scale-105"
                >
                  <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center group-hover:bg-cyan-500 group-hover:text-black transition">
                    <Shield className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-white">Ota-ona Portali</h3>
                    <p className="text-[11px] text-slate-400 mt-1">
                      Nazorat, limitlar, AI tavsiyalar va hisobotlar
                    </p>
                  </div>
                  <span className="text-xs font-bold text-cyan-400 flex items-center gap-1">
                    Kirish <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </button>

                {/* Child Portal */}
                <button
                  onClick={() => navigateTo('CHILD_LOGIN')}
                  className="p-5 rounded-3xl bg-[#070B18] border border-emerald-500/30 hover:border-emerald-400 text-left space-y-3 transition group hover:scale-105"
                >
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-black transition">
                    <Gamepad2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-white">Farzand Portali</h3>
                    <p className="text-[11px] text-slate-400 mt-1">
                      Darslar, o‘yinlar, AI Tutor va XP do‘koni
                    </p>
                  </div>
                  <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                    Kirish <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </button>

                {/* Admin Console */}
                <button
                  onClick={() => navigateTo('ADMIN_LOGIN')}
                  className="p-5 rounded-3xl bg-[#070B18] border border-purple-500/30 hover:border-purple-400 text-left space-y-3 transition group hover:scale-105"
                >
                  <div className="w-12 h-12 rounded-2xl bg-purple-500/20 text-purple-400 flex items-center justify-center group-hover:bg-purple-500 group-hover:text-black transition">
                    <Lock className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-white">Admin Portali</h3>
                    <p className="text-[11px] text-slate-400 mt-1">
                      Tizim monitoringi, audit va o‘quv bazasi
                    </p>
                  </div>
                  <span className="text-xs font-bold text-purple-400 flex items-center gap-1">
                    Kirish <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </button>
              </div>

              <div className="pt-2 text-center">
                <button
                  onClick={goBack}
                  className="text-xs text-slate-400 hover:text-white flex items-center justify-center gap-1.5 mx-auto"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Orqaga qaytish
                </button>
              </div>
            </motion.div>
          )}

          {/* =========================================================================
              4. PARENT DEDICATED LOGIN (/login/parent)
             ========================================================================= */}
          {currentStep === 'PARENT_LOGIN' && (
            <motion.div
              key="parent-login"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full max-w-md bg-[#0D1428] border border-cyan-500/30 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl"
            >
              <div className="text-center space-y-1">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white mx-auto shadow-lg shadow-cyan-500/25">
                  <Shield className="w-6 h-6" />
                </div>
                <h2 className="text-xl font-black text-white pt-2">Ota-ona Portali Kirish</h2>
                <p className="text-xs text-slate-400">Xavfsiz va shifrlangan boshqaruv tizimi</p>
              </div>

              <form onSubmit={handleParentLoginSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-300">Email yoki Telefon raqam:</label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={parentLoginEmail}
                      onChange={(e) => setParentLoginEmail(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#070B18] border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 pl-10"
                    />
                    <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-slate-300">Parol:</label>
                    <button
                      type="button"
                      onClick={() => navigateTo('PARENT_FORGOT_PASS')}
                      className="text-[11px] text-cyan-400 hover:underline"
                    >
                      Parolni unutdingizmi?
                    </button>
                  </div>
                  <div className="relative">
                    <input
                      type="password"
                      required
                      value={parentLoginPass}
                      onChange={(e) => setParentLoginPass(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#070B18] border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 pl-10"
                    />
                    <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                  </div>
                </div>

                {/* 2FA Code Toggle */}
                <div className="p-3 rounded-2xl bg-[#070B18] border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-cyan-400" />
                      2FA Ikki bosqichli tasdiq
                    </span>
                    <button
                      type="button"
                      onClick={() => setParent2FAToggle(!parent2FAToggle)}
                      className={`w-9 h-5 rounded-full transition-colors flex items-center px-0.5 ${
                        parent2FAToggle ? 'bg-cyan-500 justify-end' : 'bg-slate-700 justify-start'
                      }`}
                    >
                      <span className="w-4 h-4 rounded-full bg-white block" />
                    </button>
                  </div>
                  {parent2FAToggle && (
                    <input
                      type="text"
                      placeholder="6-xonali SMS kod (masalan: 849201)"
                      value={parent2FACode}
                      onChange={(e) => setParent2FACode(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-cyan-300 placeholder-slate-500 focus:outline-none focus:border-cyan-400 font-mono"
                    />
                  )}
                </div>

                {/* Remember device checkbox */}
                <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-400">
                  <input
                    type="checkbox"
                    checked={parentRememberMe}
                    onChange={(e) => setParentRememberMe(e.target.checked)}
                    className="rounded bg-slate-900 border-slate-700 text-cyan-500 focus:ring-0"
                  />
                  <span>Ushbu qurilmani eslab qolish (30 kun)</span>
                </label>

                {/* Security Verification Indicator */}
                <div className="p-2.5 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-[11px] text-emerald-300 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
                  <span>Xavfsizlik tekshiruvi: 256-bit Shifrlash faol</span>
                </div>

                <button
                  type="submit"
                  disabled={parentLoginLoading}
                  className="w-full py-3 rounded-2xl bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-400 text-black font-black text-xs shadow-lg shadow-cyan-500/25 hover:opacity-95 transition flex items-center justify-center gap-2"
                >
                  {parentLoginLoading ? (
                    <RefreshCw className="w-4 h-4 animate-spin text-black" />
                  ) : (
                    <>
                      <span>Ota-ona Kabinetiga Kirish</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

              <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800">
                <button onClick={goBack} className="hover:text-white flex items-center gap-1">
                  <ArrowLeft className="w-3.5 h-3.5" /> Orqaga
                </button>
                <button
                  onClick={() => navigateTo('Q1_USER_ROLE')}
                  className="text-cyan-400 font-bold hover:underline"
                >
                  Yangi akkaunt ochish
                </button>
              </div>
            </motion.div>
          )}

          {/* =========================================================================
              5. CHILD DEDICATED LOGIN (/login/child)
             ========================================================================= */}
          {currentStep === 'CHILD_LOGIN' && (
            <motion.div
              key="child-login"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full max-w-md bg-[#0D1428] border border-emerald-500/30 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl"
            >
              <div className="text-center space-y-1">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-600 flex items-center justify-center text-white mx-auto shadow-lg shadow-emerald-500/25">
                  <Gamepad2 className="w-6 h-6" />
                </div>
                <h2 className="text-xl font-black text-white pt-2">Farzand Portali Kirish 🚀</h2>
                <p className="text-xs text-slate-400">Oila kodi yoki 4-xonali PIN bilan kiring</p>
              </div>

              <form onSubmit={handleChildLoginSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-300">Oila kodi (Family Code):</label>
                  <input
                    type="text"
                    required
                    value={childFamilyCode}
                    onChange={(e) => setChildFamilyCode(e.target.value)}
                    placeholder="Masalan: YA-849201"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#070B18] border border-slate-700 text-xs text-cyan-300 font-mono focus:outline-none focus:border-emerald-400"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-300">Farzand hisobi:</label>
                  <div className="grid grid-cols-2 gap-2">
                    {['Azizbek', 'Madina'].map((name) => (
                      <button
                        type="button"
                        key={name}
                        onClick={() => setSelectedChildAccount(name)}
                        className={`p-2.5 rounded-xl border text-xs font-bold transition flex items-center justify-center gap-2 ${
                          selectedChildAccount === name
                            ? 'bg-emerald-500/20 border-emerald-400 text-white'
                            : 'bg-[#070B18] border-slate-700 text-slate-400'
                        }`}
                      >
                        <span>{name === 'Azizbek' ? '👦' : '👧'}</span>
                        <span>{name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-300">4-xonali PIN:</label>
                  <input
                    type="password"
                    maxLength={4}
                    value={childPinInput}
                    onChange={(e) => setChildPinInput(e.target.value)}
                    placeholder="••••"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#070B18] border border-slate-700 text-center tracking-[1em] text-lg font-mono text-white focus:outline-none focus:border-emerald-400"
                  />
                </div>

                <div className="p-2.5 rounded-xl bg-blue-950/40 border border-blue-500/30 text-[11px] text-blue-300 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 shrink-0 text-cyan-400" />
                  <span>Ota-ona ruxsati tasdiqlangan qurilma</span>
                </div>

                <button
                  type="submit"
                  disabled={childLoginLoading}
                  className="w-full py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-black font-black text-xs shadow-lg shadow-emerald-500/25 hover:opacity-95 transition flex items-center justify-center gap-2"
                >
                  {childLoginLoading ? (
                    <RefreshCw className="w-4 h-4 animate-spin text-black" />
                  ) : (
                    <>
                      <span>Farzand Portaliga Kirish</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

              <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800">
                <button onClick={goBack} className="hover:text-white flex items-center gap-1">
                  <ArrowLeft className="w-3.5 h-3.5" /> Orqaga
                </button>
                <button
                  onClick={() => navigateTo('OPENING')}
                  className="text-emerald-400 font-bold hover:underline"
                >
                  Bosh sahifaga
                </button>
              </div>
            </motion.div>
          )}

          {/* =========================================================================
              6. ADMIN DEDICATED LOGIN (/login/admin)
             ========================================================================= */}
          {currentStep === 'ADMIN_LOGIN' && (
            <motion.div
              key="admin-login"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full max-w-md bg-[#0D1428] border border-purple-500/30 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl"
            >
              <div className="text-center space-y-1">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white mx-auto shadow-lg shadow-purple-500/25">
                  <Lock className="w-6 h-6" />
                </div>
                <h2 className="text-xl font-black text-white pt-2">Tizim Administratori Kirish</h2>
                <p className="text-xs text-slate-400">Yuksak xavfsizlik darajasi & Tizim auditi</p>
              </div>

              <form onSubmit={handleAdminLoginSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-300">Admin Email:</label>
                  <input
                    type="email"
                    required
                    value={adminEmailInput}
                    onChange={(e) => setAdminEmailInput(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#070B18] border border-slate-700 text-xs text-white focus:outline-none focus:border-purple-400"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-300">Admin Parol:</label>
                  <input
                    type="password"
                    required
                    value={adminPassInput}
                    onChange={(e) => setAdminPassInput(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#070B18] border border-slate-700 text-xs text-white focus:outline-none focus:border-purple-400"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-300">2FA Xavfsizlik kodi:</label>
                  <input
                    type="text"
                    required
                    value={admin2FAInput}
                    onChange={(e) => setAdmin2FAInput(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#070B18] border border-slate-700 text-xs text-purple-300 font-mono tracking-widest focus:outline-none focus:border-purple-400"
                  />
                </div>

                <div className="p-2.5 rounded-xl bg-purple-950/40 border border-purple-500/30 text-[11px] text-purple-300 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 shrink-0 text-purple-400" />
                  <span>Vakolatli kirish & Faoliyat jurnali yozilmoqda</span>
                </div>

                <button
                  type="submit"
                  disabled={adminLoginLoading}
                  className="w-full py-3 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-black text-xs shadow-lg shadow-purple-500/25 hover:opacity-95 transition flex items-center justify-center gap-2"
                >
                  {adminLoginLoading ? (
                    <RefreshCw className="w-4 h-4 animate-spin text-white" />
                  ) : (
                    <>
                      <span>Admin Boshqaruv Paneliga Kirish</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

              <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800">
                <button onClick={goBack} className="hover:text-white flex items-center gap-1">
                  <ArrowLeft className="w-3.5 h-3.5" /> Orqaga
                </button>
                <button
                  onClick={() => navigateTo('OPENING')}
                  className="text-purple-400 font-bold hover:underline"
                >
                  Bosh sahifaga
                </button>
              </div>
            </motion.div>
          )}

          {/* =========================================================================
              7. FORGOT PASSWORD MODAL/VIEW
             ========================================================================= */}
          {currentStep === 'PARENT_FORGOT_PASS' && (
            <motion.div
              key="forgot-pass"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md bg-[#0D1428] border border-cyan-500/30 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl"
            >
              <div className="text-center space-y-1">
                <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center mx-auto">
                  <KeyRound className="w-6 h-6" />
                </div>
                <h2 className="text-xl font-black text-white pt-2">Parolni Tiklash</h2>
                <p className="text-xs text-slate-400">
                  Ro‘yxatdan o‘tgan email yoki telefoningizga tasdiq havolasi yuboriladi
                </p>
              </div>

              {!forgotSuccess ? (
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300">Email manzilingiz:</label>
                    <input
                      type="email"
                      value={forgotEmail}
                      onChange={(e) => setForgotEmail(e.target.value)}
                      placeholder="ota@yoshavlod.uz"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#070B18] border border-slate-700 text-xs text-white focus:outline-none focus:border-cyan-400"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => setForgotSuccess(true)}
                    className="w-full py-3 rounded-2xl bg-cyan-500 text-black font-black text-xs hover:bg-cyan-400 transition"
                  >
                    Tiklash havolasini yuborish
                  </button>
                </div>
              ) : (
                <div className="p-4 rounded-2xl bg-emerald-950/50 border border-emerald-500/40 text-center space-y-3">
                  <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                  <p className="text-xs text-emerald-200">
                    Havola email manzilingizga yuborildi! Iltimos, pochtangizni tekshiring.
                  </p>
                  <button
                    onClick={() => navigateTo('PARENT_LOGIN')}
                    className="px-4 py-2 rounded-xl bg-slate-800 text-xs font-bold text-white hover:bg-slate-700"
                  >
                    Kirishga qaytish
                  </button>
                </div>
              )}

              <div className="text-center pt-2">
                <button onClick={goBack} className="text-xs text-slate-400 hover:text-white">
                  Orqaga qaytish
                </button>
              </div>
            </motion.div>
          )}

          {/* =========================================================================
              8. 15-STEP SEQUENTIAL ONBOARDING WIZARD
             ========================================================================= */}
          {isQuestionStep && (
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full max-w-2xl bg-[#0D1428] border border-cyan-500/30 rounded-3xl p-6 sm:p-8 space-y-6 shadow-[0_0_50px_rgba(0,217,255,0.1)] flex flex-col"
            >
              {/* Question Step Header with Progress */}
              <div className="space-y-3 border-b border-slate-800 pb-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono font-bold text-cyan-400 uppercase tracking-wider">
                    Savol {currentQIndex + 1} / 15
                  </span>
                  <span className="text-slate-400 font-mono">
                    {Math.round(((currentQIndex + 1) / 15) * 100)}% yakunlandi
                  </span>
                </div>

                <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-800">
                  <div
                    className="bg-gradient-to-r from-blue-600 via-cyan-400 to-teal-400 h-full transition-all duration-300"
                    style={{ width: `${((currentQIndex + 1) / 15) * 100}%` }}
                  />
                </div>
              </div>

              {/* Question Body Content */}
              <div className="flex-1 space-y-5">
                {/* Q1: Siz platformadan kim sifatida foydalanasiz? */}
                {currentStep === 'Q1_USER_ROLE' && (
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <h2 className="text-xl font-black text-white">
                        1. Siz platformadan kim sifatida foydalanasiz?
                      </h2>
                      <p className="text-xs text-slate-400">
                        Sizning rolingizga qarab platforma interfeysi moslashtiriladi:
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                      {[
                        { id: 'OTA', label: 'Ota', desc: 'To‘liq ota-ona boshqaruvi', icon: '👨‍💼' },
                        { id: 'ONA', label: 'Ona', desc: 'To‘liq ota-ona boshqaruvi', icon: '👩‍💼' },
                        { id: 'VASIY', label: 'Vasiy / Murabbiy', desc: 'Vasiylik va xavfsizlik nazorati', icon: '🤝' },
                        { id: 'FARZAND', label: 'Farzand', desc: 'Darslar, o‘yinlar va topshiriqlar', icon: '🧒' },
                        { id: 'ADMIN', label: 'Administrator', desc: 'Tizim auditi va o‘quv boshqaruvi', icon: '⚙️' },
                      ].map((item) => (
                        <button
                          key={item.id}
                          onClick={() => setUserRoleType(item.id as any)}
                          className={`p-4 rounded-2xl border text-left flex items-center gap-3 transition ${
                            userRoleType === item.id
                              ? 'bg-cyan-500/15 border-cyan-400 shadow-[0_0_20px_rgba(0,217,255,0.2)]'
                              : 'bg-[#070B18] border-slate-800 hover:border-slate-700'
                          }`}
                        >
                          <span className="text-2xl">{item.icon}</span>
                          <div className="flex-1">
                            <span className="text-sm font-bold text-white block">{item.label}</span>
                            <span className="text-[11px] text-slate-400 block">{item.desc}</span>
                          </div>
                          {userRoleType === item.id && (
                            <CheckCircle2 className="w-5 h-5 text-cyan-400" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Q2: Platformadan asosiy maqsadingiz nima? */}
                {currentStep === 'Q2_MAIN_GOAL' && (
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <h2 className="text-xl font-black text-white">
                        2. Platformadan asosiy maqsadingiz nima?
                      </h2>
                      <p className="text-xs text-slate-400">
                        Eng muhim ustuvor yo‘nalishingizni belgilang:
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                      {[
                        'Farzand xavfsizligi',
                        'Ekran vaqtini boshqarish',
                        'Ta\'limni nazorat qilish',
                        'O‘yin vaqtini boshqarish',
                        'Raqamli odatlarni yaxshilash',
                        'Barchasi',
                      ].map((goal) => (
                        <button
                          key={goal}
                          onClick={() => setMainGoal(goal)}
                          className={`p-3.5 rounded-2xl border text-left flex items-center justify-between transition ${
                            mainGoal === goal
                              ? 'bg-cyan-500/15 border-cyan-400 text-white font-bold'
                              : 'bg-[#070B18] border-slate-800 text-slate-300 hover:border-slate-700'
                          }`}
                        >
                          <span className="text-xs">{goal}</span>
                          {mainGoal === goal && <Check className="w-4 h-4 text-cyan-400" />}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Q3: Nechta farzandingiz bor? */}
                {currentStep === 'Q3_CHILD_COUNT' && (
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <h2 className="text-xl font-black text-white">
                        3. Nechta farzandingiz bor?
                      </h2>
                      <p className="text-xs text-slate-400">
                        Har bir farzand uchun alohida profil yaratiladi:
                      </p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                      {['1', '2', '3', '4+'].map((cnt) => (
                        <button
                          key={cnt}
                          onClick={() => setChildCount(cnt)}
                          className={`p-6 rounded-2xl border text-center transition ${
                            childCount === cnt
                              ? 'bg-cyan-500/15 border-cyan-400 shadow-[0_0_20px_rgba(0,217,255,0.2)]'
                              : 'bg-[#070B18] border-slate-800 hover:border-slate-700'
                          }`}
                        >
                          <span className="text-3xl font-black text-white font-mono block">{cnt}</span>
                          <span className="text-xs text-slate-400 mt-1 block">farzand</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Q4: Farzandingizning yosh guruhi */}
                {currentStep === 'Q4_CHILD_AGE' && (
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <h2 className="text-xl font-black text-white">
                        4. Farzandingizning yosh guruhi:
                      </h2>
                      <p className="text-xs text-slate-400">
                        Yoshga qarab pedagogik maslahatlar va filtrlar moslashtiriladi:
                      </p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                      {[
                        { group: '5–7 yosh', desc: 'Boshlang‘ich / Maktabgacha' },
                        { group: '8–10 yosh', desc: 'Kichik maktab yoshi' },
                        { group: '11–13 yosh', desc: 'O‘rta maktab' },
                        { group: '14–16 yosh', desc: 'O‘smirlik davri' },
                        { group: '17+ yosh', desc: 'Katta sinf / Talabalik' },
                      ].map((item) => (
                        <button
                          key={item.group}
                          onClick={() => setChildAgeGroup(item.group)}
                          className={`p-4 rounded-2xl border text-left transition ${
                            childAgeGroup === item.group
                              ? 'bg-cyan-500/15 border-cyan-400 shadow-[0_0_20px_rgba(0,217,255,0.2)]'
                              : 'bg-[#070B18] border-slate-800 hover:border-slate-700'
                          }`}
                        >
                          <span className="text-sm font-black text-white block">{item.group}</span>
                          <span className="text-[10px] text-slate-400 block mt-0.5">{item.desc}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Q5: Farzandingiz qaysi qurilmalardan foydalanadi? */}
                {currentStep === 'Q5_DEVICES' && (
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <h2 className="text-xl font-black text-white">
                        5. Farzandingiz qaysi qurilmalardan foydalanadi?
                      </h2>
                      <p className="text-xs text-slate-400">
                        Bir nechta qurilmani tanlashingiz mumkin:
                      </p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                      {[
                        { id: 'Android', label: 'Android', icon: Smartphone },
                        { id: 'iOS', label: 'iPhone / iPad', icon: Tablet },
                        { id: 'Windows', label: 'Windows PC', icon: Laptop },
                        { id: 'macOS', label: 'macOS (MacBook)', icon: Laptop },
                        { id: 'Boshqa', label: 'Boshqa qurilmalar', icon: Cpu },
                      ].map((dev) => {
                        const Icon = dev.icon;
                        const isSelected = selectedDevices.includes(dev.id);
                        return (
                          <button
                            key={dev.id}
                            onClick={() => {
                              if (isSelected) {
                                setSelectedDevices(selectedDevices.filter((d) => d !== dev.id));
                              } else {
                                setSelectedDevices([...selectedDevices, dev.id]);
                              }
                            }}
                            className={`p-4 rounded-2xl border text-left flex flex-col gap-2 transition ${
                              isSelected
                                ? 'bg-cyan-500/15 border-cyan-400 text-white'
                                : 'bg-[#070B18] border-slate-800 text-slate-400 hover:border-slate-700'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <Icon className="w-5 h-5 text-cyan-400" />
                              {isSelected && <Check className="w-4 h-4 text-cyan-400" />}
                            </div>
                            <span className="text-xs font-bold text-white">{dev.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Q6: Farzandingiz qurilmasini platformaga ulashga rozimisiz? */}
                {currentStep === 'Q6_PAIRING_CONSENT' && (
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <h2 className="text-xl font-black text-white">
                        6. Farzandingiz qurilmasini platformaga ulashga rozimisiz?
                      </h2>
                      <p className="text-xs text-slate-400">
                        Ulanish orqali barcha qoidalar va darslar avtomatik sinxronlanadi:
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      <button
                        onClick={() => setPairingConsent('HA')}
                        className={`p-5 rounded-2xl border text-left space-y-2 transition ${
                          pairingConsent === 'HA'
                            ? 'bg-cyan-500/15 border-cyan-400 shadow-[0_0_20px_rgba(0,217,255,0.2)]'
                            : 'bg-[#070B18] border-slate-800 hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-black text-white">Ha, roziman</span>
                          <CheckCircle2 className="w-5 h-5 text-cyan-400" />
                        </div>
                        <p className="text-xs text-slate-400">
                          Qurilma bilan xavfsiz ulanish o‘rnatiladi va to‘liq nazorat imkoniyati yaratiladi.
                        </p>
                      </button>

                      <button
                        onClick={() => setPairingConsent('KEYINROQ')}
                        className={`p-5 rounded-2xl border text-left space-y-2 transition ${
                          pairingConsent === 'KEYINROQ'
                            ? 'bg-cyan-500/15 border-cyan-400 shadow-[0_0_20px_rgba(0,217,255,0.2)]'
                            : 'bg-[#070B18] border-slate-800 hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-black text-white">Hozir emas</span>
                          <Clock className="w-5 h-5 text-slate-400" />
                        </div>
                        <p className="text-xs text-slate-400">
                          Keyinroq dashboard orqali istalgan vaqtda ulash mumkin bo‘ladi.
                        </p>
                      </button>
                    </div>
                  </div>
                )}

                {/* Q7: Qaysi ma'lumotlarni nazorat qilishni xohlaysiz? */}
                {currentStep === 'Q7_DATA_CONTROL' && (
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <h2 className="text-xl font-black text-white">
                        7. Qaysi ma'lumotlarni nazorat qilishni xohlaysiz?
                      </h2>
                      <p className="text-xs text-slate-400">
                        O‘zingizga kerakli bo‘lgan barcha punktlarni belgilang:
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                      {[
                        'Screen Time',
                        'O‘yinlar',
                        'Ilovalar',
                        'Ta\'lim faoliyati',
                        'Qurilma xavfsizligi',
                        'Joylashuv (faqat alohida ruxsat bilan)',
                        'Bildirishnomalar',
                        'Barchasi',
                      ].map((item) => {
                        const isSelected =
                          dataControlItems.includes(item) || (item === 'Barchasi' && dataControlItems.length >= 6);
                        return (
                          <button
                            key={item}
                            onClick={() => {
                              if (item === 'Barchasi') {
                                setDataControlItems([
                                  'Screen Time',
                                  'O‘yinlar',
                                  'Ilovalar',
                                  'Ta\'lim faoliyati',
                                  'Qurilma xavfsizligi',
                                  'Joylashuv (faqat alohida ruxsat bilan)',
                                  'Bildirishnomalar',
                                ]);
                              } else if (dataControlItems.includes(item)) {
                                setDataControlItems(dataControlItems.filter((x) => x !== item));
                              } else {
                                setDataControlItems([...dataControlItems, item]);
                              }
                            }}
                            className={`p-3 rounded-2xl border text-left flex items-center justify-between transition ${
                              isSelected
                                ? 'bg-cyan-500/15 border-cyan-400 text-white font-bold'
                                : 'bg-[#070B18] border-slate-800 text-slate-300 hover:border-slate-700'
                            }`}
                          >
                            <span className="text-xs">{item}</span>
                            {isSelected && <Check className="w-4 h-4 text-cyan-400" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Q8: Joylashuv funksiyasidan foydalanishni xohlaysizmi? */}
                {currentStep === 'Q8_LOCATION_CONSENT' && (
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <h2 className="text-xl font-black text-white">
                        8. Joylashuv funksiyasidan foydalanishni xohlaysizmi?
                      </h2>
                      <p className="text-xs text-slate-400">
                        Maktab va xavfsiz hududlarni xaritada belgilash uchun:
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-3 pt-2">
                      {['HA', 'YOQ', 'KEYINROQ'].map((opt) => (
                        <button
                          key={opt}
                          onClick={() => setLocationConsent(opt as any)}
                          className={`p-4 rounded-2xl border text-center transition ${
                            locationConsent === opt
                              ? 'bg-cyan-500/15 border-cyan-400 text-white font-black'
                              : 'bg-[#070B18] border-slate-800 text-slate-400 hover:border-slate-700'
                          }`}
                        >
                          <span className="text-sm block">
                            {opt === 'HA' ? 'Ha' : opt === 'YOQ' ? 'Yo‘q' : 'Keyinroq'}
                          </span>
                        </button>
                      ))}
                    </div>

                    {/* Privacy Warning */}
                    <div className="p-4 rounded-2xl bg-amber-950/30 border border-amber-500/30 text-xs text-amber-200 flex items-start gap-3">
                      <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                      <div>
                        <strong className="block text-amber-300">Maxfiylik kafolati:</strong>
                        <span>
                          Joylashuv ma'lumotlari faqat tegishli qurilma va foydalanuvchi ruxsati mavjud bo‘lganda olinadi. Hech qanday yashirin yoki noqonuniy kuzatuv olib borilmaydi.
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Q9: Qaysi paytda bildirishnoma olishni xohlaysiz? */}
                {currentStep === 'Q9_NOTIFICATION_TRIGGERS' && (
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <h2 className="text-xl font-black text-white">
                        9. Qaysi paytda bildirishnoma olishni xohlaysiz?
                      </h2>
                      <p className="text-xs text-slate-400">
                        Ota-ona telefoniga yuboriladigan muhim signallar:
                      </p>
                    </div>

                    <div className="space-y-2.5 pt-2">
                      {[
                        'Muhim xavfsizlik holatlarida',
                        'Screen-time limitiga yaqinlashganda',
                        'O‘quv faoliyati pasayganda',
                        'Qurilma offline bo‘lganda',
                        'Barchasi',
                      ].map((item) => {
                        const isSelected = selectedNotifTriggers.includes(item);
                        return (
                          <button
                            key={item}
                            onClick={() => {
                              if (item === 'Barchasi') {
                                setSelectedNotifTriggers([
                                  'Muhim xavfsizlik holatlarida',
                                  'Screen-time limitiga yaqinlashganda',
                                  'O‘quv faoliyati pasayganda',
                                  'Qurilma offline bo‘lganda',
                                ]);
                              } else if (selectedNotifTriggers.includes(item)) {
                                setSelectedNotifTriggers(selectedNotifTriggers.filter((x) => x !== item));
                              } else {
                                setSelectedNotifTriggers([...selectedNotifTriggers, item]);
                              }
                            }}
                            className={`w-full p-3.5 rounded-2xl border text-left flex items-center justify-between transition ${
                              isSelected
                                ? 'bg-cyan-500/15 border-cyan-400 text-white font-bold'
                                : 'bg-[#070B18] border-slate-800 text-slate-300 hover:border-slate-700'
                            }`}
                          >
                            <span className="text-xs">{item}</span>
                            {isSelected && <Check className="w-4 h-4 text-cyan-400" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Q10: O‘yin va media uchun kunlik limit */}
                {currentStep === 'Q10_GAMING_LIMIT' && (
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <h2 className="text-xl font-black text-white">
                        10. O‘yin va media uchun kunlik limit:
                      </h2>
                      <p className="text-xs text-slate-400">
                        Belgilangan vaqt tugagach, o‘yinlar avtomatik pauzaga o‘tadi:
                      </p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                      {[30, 60, 90, 120].map((mins) => (
                        <button
                          key={mins}
                          onClick={() => setGamingLimitMinutes(mins)}
                          className={`p-4 rounded-2xl border text-center transition ${
                            gamingLimitMinutes === mins
                              ? 'bg-cyan-500/15 border-cyan-400 shadow-[0_0_20px_rgba(0,217,255,0.2)]'
                              : 'bg-[#070B18] border-slate-800 hover:border-slate-700'
                          }`}
                        >
                          <span className="text-xl font-black text-white font-mono block">{mins}</span>
                          <span className="text-xs text-slate-400 block">daqiqa</span>
                        </button>
                      ))}
                    </div>

                    <div className="p-4 rounded-2xl bg-[#070B18] border border-slate-800 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-400">Boshqa vaqtni tanlash:</span>
                        <span className="font-bold text-cyan-300 font-mono">{gamingLimitMinutes} daqiqa</span>
                      </div>
                      <input
                        type="range"
                        min={15}
                        max={240}
                        step={15}
                        value={gamingLimitMinutes}
                        onChange={(e) => setGamingLimitMinutes(Number(e.target.value))}
                        className="w-full accent-cyan-400"
                      />
                    </div>
                  </div>
                )}

                {/* Q11: Ta'lim uchun ajratilgan vaqt */}
                {currentStep === 'Q11_STUDY_TIME' && (
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <h2 className="text-xl font-black text-white">
                        11. Ta'lim uchun ajratilgan kunlik vaqt:
                      </h2>
                      <p className="text-xs text-slate-400">
                        Dars va testlar bajarilganda o‘yin vaqti uchun bonus XP beriladi:
                      </p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                      {[30, 60, 90, 120].map((mins) => (
                        <button
                          key={mins}
                          onClick={() => setStudyTimeMinutes(mins)}
                          className={`p-4 rounded-2xl border text-center transition ${
                            studyTimeMinutes === mins
                              ? 'bg-emerald-500/15 border-emerald-400 shadow-[0_0_20px_rgba(0,214,143,0.2)]'
                              : 'bg-[#070B18] border-slate-800 hover:border-slate-700'
                          }`}
                        >
                          <span className="text-xl font-black text-white font-mono block">{mins}</span>
                          <span className="text-xs text-slate-400 block">daqiqa</span>
                        </button>
                      ))}
                    </div>

                    <div className="p-4 rounded-2xl bg-[#070B18] border border-slate-800 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-400">Boshqa vaqtni tanlash:</span>
                        <span className="font-bold text-emerald-300 font-mono">{studyTimeMinutes} daqiqa</span>
                      </div>
                      <input
                        type="range"
                        min={15}
                        max={180}
                        step={15}
                        value={studyTimeMinutes}
                        onChange={(e) => setStudyTimeMinutes(Number(e.target.value))}
                        className="w-full accent-emerald-400"
                      />
                    </div>
                  </div>
                )}

                {/* Q12: Uyqu vaqtini belgilashni xohlaysizmi? */}
                {currentStep === 'Q12_SLEEP_SCHEDULE' && (
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <h2 className="text-xl font-black text-white">
                        12. Uyqu vaqtini belgilashni xohlaysizmi?
                      </h2>
                      <p className="text-xs text-slate-400">
                        Kechki vaqtda ko‘k nur kamaytiriladi va qurilma avtomatik qulflanadi:
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3 pt-2">
                      <button
                        onClick={() => setSleepScheduleActive(true)}
                        className={`p-4 rounded-2xl border text-center transition ${
                          sleepScheduleActive
                            ? 'bg-cyan-500/15 border-cyan-400 text-white font-black'
                            : 'bg-[#070B18] border-slate-800 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        <Moon className="w-5 h-5 text-indigo-400 mx-auto mb-1" />
                        <span>Ha, belgilash</span>
                      </button>

                      <button
                        onClick={() => setSleepScheduleActive(false)}
                        className={`p-4 rounded-2xl border text-center transition ${
                          !sleepScheduleActive
                            ? 'bg-cyan-500/15 border-cyan-400 text-white font-black'
                            : 'bg-[#070B18] border-slate-800 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        <X className="w-5 h-5 text-slate-400 mx-auto mb-1" />
                        <span>Yo‘q / Kerak emas</span>
                      </button>
                    </div>

                    {sleepScheduleActive && (
                      <div className="grid grid-cols-2 gap-3 p-4 rounded-2xl bg-[#070B18] border border-slate-800">
                        <div className="space-y-1">
                          <label className="text-xs text-slate-400">Uyquga ketish:</label>
                          <input
                            type="time"
                            value={sleepStartTime}
                            onChange={(e) => setSleepStartTime(e.target.value)}
                            className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-cyan-300 font-mono"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs text-slate-400">Uyg‘onish vaqti:</label>
                          <input
                            type="time"
                            value={wakeEndTime}
                            onChange={(e) => setWakeEndTime(e.target.value)}
                            className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-cyan-300 font-mono"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Q13: Maktab vaqtida qanday rejim ishlasin? */}
                {currentStep === 'Q13_SCHOOL_MODE' && (
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <h2 className="text-xl font-black text-white">
                        13. Maktab vaqtida qanday rejim ishlasin?
                      </h2>
                      <p className="text-xs text-slate-400">
                        08:00 dan 13:00 gacha dars rejimini tanlang:
                      </p>
                    </div>

                    <div className="space-y-3 pt-2">
                      {[
                        {
                          id: 'STRICT',
                          title: 'Qat’iy rejim (Strict)',
                          desc: 'Faqat ta’lim ilovalari va favqulodda qo‘ng‘iroqlar ruxsat etiladi.',
                        },
                        {
                          id: 'NORMAL',
                          title: 'O‘rtacha rejim (Normal)',
                          desc: 'O‘yinlar bloklanadi, messenjerlar cheklangan holda ishlaydi.',
                        },
                        {
                          id: 'FLEXIBLE',
                          title: 'Moslashuvchan rejim (Flexible)',
                          desc: 'Cheklovsiz, lekin ota-onaga foydalanish statistikasi yuboriladi.',
                        },
                      ].map((m) => (
                        <button
                          key={m.id}
                          onClick={() => setSchoolModeType(m.id as any)}
                          className={`w-full p-4 rounded-2xl border text-left space-y-1 transition ${
                            schoolModeType === m.id
                              ? 'bg-cyan-500/15 border-cyan-400 shadow-[0_0_20px_rgba(0,217,255,0.2)]'
                              : 'bg-[#070B18] border-slate-800 hover:border-slate-700'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-black text-white">{m.title}</span>
                            {schoolModeType === m.id && <CheckCircle2 className="w-5 h-5 text-cyan-400" />}
                          </div>
                          <p className="text-xs text-slate-400">{m.desc}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Q14: AI Parent Assistant'dan foydalanishni xohlaysizmi? */}
                {currentStep === 'Q14_AI_ASSISTANT' && (
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <h2 className="text-xl font-black text-white">
                        14. AI Parent Assistant'dan foydalanishni xohlaysizmi?
                      </h2>
                      <p className="text-xs text-slate-400">
                        Sun’iy intellekt farzandingizning dars va rivojlanish ritmini tahlil qilib maslahat beradi:
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      <button
                        onClick={() => setAiAssistantActive(true)}
                        className={`p-5 rounded-2xl border text-left space-y-2 transition ${
                          aiAssistantActive
                            ? 'bg-purple-500/15 border-purple-400 shadow-[0_0_20px_rgba(168,85,247,0.2)]'
                            : 'bg-[#070B18] border-slate-800 hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-black text-white">Ha, albatta</span>
                          <Bot className="w-5 h-5 text-purple-400" />
                        </div>
                        <p className="text-xs text-slate-400">
                          Har kuni ertalab va kechqurun qisqa pedagogik tahlillar olasiz.
                        </p>
                      </button>

                      <button
                        onClick={() => setAiAssistantActive(false)}
                        className={`p-5 rounded-2xl border text-left space-y-2 transition ${
                          !aiAssistantActive
                            ? 'bg-cyan-500/15 border-cyan-400 shadow-[0_0_20px_rgba(0,217,255,0.2)]'
                            : 'bg-[#070B18] border-slate-800 hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-black text-white">Yo‘q / Keyinroq</span>
                          <X className="w-5 h-5 text-slate-400" />
                        </div>
                        <p className="text-xs text-slate-400">
                          Faqat standart taymer va hisobotlar ishlatiladi.
                        </p>
                      </button>
                    </div>
                  </div>
                )}

                {/* Q15: Yakuniy tasdiq va sozlamalar jamlanmasi */}
                {currentStep === 'Q15_FINAL_CONFIRMATION' && (
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <h2 className="text-xl font-black text-white">
                        15. Yakuniy tasdiq va hisob faollashtirish
                      </h2>
                      <p className="text-xs text-slate-400">
                        Barcha sozlamalar muvaffaqiyatli belgilandi:
                      </p>
                    </div>

                    {/* Summary Card */}
                    <div className="p-4 rounded-2xl bg-[#070B18] border border-cyan-500/30 space-y-2.5 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400">Rol & Foydalanuvchi:</span>
                        <span className="font-bold text-white">{userRoleType}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400">Asosiy maqsad:</span>
                        <span className="font-bold text-cyan-300">{mainGoal}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400">O‘yin limiti:</span>
                        <span className="font-bold text-amber-400">{gamingLimitMinutes} daqiqa/kun</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400">Ta’lim vaqti:</span>
                        <span className="font-bold text-emerald-400">{studyTimeMinutes} daqiqa/kun</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400">AI Parent Assistant:</span>
                        <span className="font-bold text-purple-400">{aiAssistantActive ? 'Faol' : 'O‘chiq'}</span>
                      </div>
                    </div>

                    {/* Checkboxes */}
                    <div className="space-y-2 pt-1">
                      <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={confirmedSettings}
                          onChange={(e) => setConfirmedSettings(e.target.checked)}
                          className="rounded bg-slate-900 border-slate-700 text-cyan-500"
                        />
                        <span>Sozlamalarimni tasdiqlayman</span>
                      </label>

                      <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={acceptedPrivacyTerms}
                          onChange={(e) => setAcceptedPrivacyTerms(e.target.checked)}
                          className="rounded bg-slate-900 border-slate-700 text-cyan-500"
                        />
                        <span>Maxfiylik va ma'lumotlardan foydalanish qoidalarini o‘qidim</span>
                      </label>
                    </div>
                  </div>
                )}
              </div>

              {/* Wizard Footer Navigation */}
              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <button
                  onClick={goBack}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-300 flex items-center gap-2 transition"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Orqaga</span>
                </button>

                {currentStep !== 'Q15_FINAL_CONFIRMATION' ? (
                  <button
                    onClick={() => {
                      if (currentQIndex < questionSteps.length - 1) {
                        navigateTo(questionSteps[currentQIndex + 1]);
                      }
                    }}
                    className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-black font-black text-xs shadow-lg shadow-cyan-500/25 flex items-center gap-2 transition"
                  >
                    <span>Keyingi savol</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    disabled={!confirmedSettings || !acceptedPrivacyTerms}
                    onClick={handleFinalOnboardingFinish}
                    className={`px-8 py-3 rounded-xl font-black text-xs shadow-lg transition flex items-center gap-2 ${
                      confirmedSettings && acceptedPrivacyTerms
                        ? 'bg-gradient-to-r from-emerald-500 to-teal-400 text-black shadow-emerald-500/25 hover:scale-105'
                        : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                    }`}
                  >
                    <span>Platformaga Kirish & Saqlash</span>
                    <Sparkles className="w-4 h-4" />
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer Branding */}
      <footer className="px-6 py-4 border-t border-slate-800/60 text-center text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2 max-w-7xl mx-auto w-full">
        <span>© 2026 YOSH AVLOD v20.0 — Barcha huquqlar himoyalangan.</span>
        <span className="font-mono text-[11px] text-slate-400">
          Shifrlangan va xavfsiz oilaviy muhit
        </span>
      </footer>
    </div>
  );
};
