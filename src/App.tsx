import React, { useState } from 'react';
import { useApp } from './context/AppContext';
import { UserRole } from './types';

// Layout & Common
import { Navbar } from './components/common/Navbar';
import { ParentConnectionModal } from './components/child/ParentConnectionModal';

// Child Components
import { ChildDashboard } from './components/child/ChildDashboard';
import { ResponsibilityHub } from './components/child/ResponsibilityHub';
import { ChildLocationTracker } from './components/child/ChildLocationTracker';
import { EducationHub } from './components/child/EducationHub';
import { HomeworkScanner } from './components/child/HomeworkScanner';
import { PythonCodePlayground } from './components/child/PythonCodePlayground';
import { VirtualScienceLab } from './components/child/VirtualScienceLab';
import { YouthInvestorHub } from './components/child/YouthInvestorHub';
import { AvatarShopHub } from './components/child/AvatarShopHub';
import { AIVoiceTutor } from './components/child/AIVoiceTutor';
import { FamilyBattlesHub } from './components/child/FamilyBattlesHub';
import { CertificateGenerator } from './components/child/CertificateGenerator';
import { AIMentorChat } from './components/child/AIMentorChat';
import { CareerStartupHub } from './components/child/CareerStartupHub';
import { GamificationHub } from './components/child/GamificationHub';
import { EyeCareTimer } from './components/child/EyeCareTimer';
import { FaceEyeWellness } from './components/child/FaceEyeWellness';
import { ChildProfile } from './components/child/ChildProfile';
import { ChildKioskGuard } from './components/child/ChildKioskGuard';

// Parent Components
import { ParentPortalLayout } from './components/parent/ParentPortalLayout';
import { ParentOverview } from './components/parent/ParentOverview';
import { GamingRulesEngine } from './components/parent/GamingRulesEngine';
import { ParentGamingControl } from './components/parent/ParentGamingControl';
import { ParentLearningTracker } from './components/parent/ParentLearningTracker';
import { ParentAIAssistant } from './components/parent/ParentAIAssistant';
import { ParentAIInsights } from './components/parent/ParentAIInsights';
import { ParentAppsControl } from './components/parent/ParentAppsControl';
import { DevicePairingManager } from './components/parent/DevicePairingManager';
import { ParentChildrenManager } from './components/parent/ParentChildrenManager';
import { ParentLocationTracker } from './components/parent/ParentLocationTracker';

// Admin Components
import { AdminControlLayout } from './components/admin/AdminControlLayout';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { AdminChildrenView } from './components/admin/AdminChildrenView';
import { AdminParentsView } from './components/admin/AdminParentsView';
import { EducationManager } from './components/admin/EducationManager';
import { UserManagement } from './components/admin/UserManagement';
import { AuditLogsView } from './components/admin/AuditLogsView';

// Presentation
import { LandingPage } from './components/landing/LandingPage';
import { MasterOnboardingFlow, OnboardingStep } from './components/onboarding/MasterOnboardingFlow';
import { SmartPostLoginSetupWidget } from './components/parent/SmartPostLoginSetupWidget';

import {
  LayoutDashboard,
  MapPin,
  ShieldCheck,
  BookOpen,
  Scan,
  Code,
  FlaskConical,
  PiggyBank,
  ShoppingBag,
  Mic,
  Swords,
  Award,
  BrainCircuit,
  Rocket,
  Trophy,
  Eye,
  User,
  QrCode,
  Home,
  ShieldAlert,
  Gamepad2,
  Lock,
  Smartphone,
  TrendingUp,
  Brain,
  Users,
  Settings,
} from 'lucide-react';

export function App() {
  const { currentRole, switchRole, theme } = useApp();
  const [activeTab, setActiveTab] = useState<string>(() => {
    // Check if onboarding completed before
    const isCompleted = localStorage.getItem('yosh_avlod_onboarding_completed');
    if (!isCompleted) {
      return 'onboarding';
    }
    return currentRole === 'PARENT' ? 'overview' : currentRole === 'ADMIN' ? 'admin_dash' : 'dashboard';
  });
  const [onboardingInitialStep, setOnboardingInitialStep] = useState<OnboardingStep>('OPENING');
  const [isPairModalOpen, setIsPairModalOpen] = useState(false);

  // Check URL hash triggers on load
  React.useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash === 'onboarding') {
      setOnboardingInitialStep('OPENING');
      setActiveTab('onboarding');
    } else if (hash === 'parent_login') {
      setOnboardingInitialStep('PARENT_LOGIN');
      setActiveTab('onboarding');
    } else if (hash === 'child_login') {
      setOnboardingInitialStep('CHILD_LOGIN');
      setActiveTab('onboarding');
    } else if (hash === 'admin_login') {
      setOnboardingInitialStep('ADMIN_LOGIN');
      setActiveTab('onboarding');
    } else if (hash === 'landing') {
      setActiveTab('landing');
    }
  }, []);

  // Handle Master Onboarding Completion
  const handleOnboardingComplete = (role: UserRole) => {
    switchRole(role);
    setActiveTab(role === 'PARENT' ? 'overview' : role === 'ADMIN' ? 'admin_dash' : 'dashboard');
    window.location.hash = '';
  };

  // Dynamic Navigation Items
  const childNavItems = [
    { id: 'dashboard', label: 'Bosh Sahifa', icon: LayoutDashboard },
    { id: 'responsibility', label: 'Mas’uliyat & Intizom', icon: ShieldCheck },
    { id: 'gps_tracker', label: 'GPS Lokatsiya & Xarita', icon: MapPin },
    { id: 'education', label: '12 Fan & Darslar', icon: BookOpen },
    { id: 'homework_ai', label: 'AI Uy Vazifasi', icon: Scan },
    { id: 'python_ide', label: 'Python Playground', icon: Code },
    { id: 'science_lab', label: 'Virtual Laboratoriya', icon: FlaskConical },
    { id: 'investor', label: 'Yosh Investor Moliya', icon: PiggyBank },
    { id: 'avatar_shop', label: 'XP Do‘koni', icon: ShoppingBag },
    { id: 'voice_tutor', label: 'AI Voice Tutor', icon: Mic },
    { id: 'family_battles', label: 'Family Battles', icon: Swords },
    { id: 'certificates', label: 'Sertifikatlar', icon: Award },
    { id: 'mentor', label: 'AI Mentor', icon: BrainCircuit },
    { id: 'career', label: 'Startap & Karyera', icon: Rocket },
    { id: 'gamification', label: 'Yutuqlar & Skill Tree', icon: Trophy },
    { id: 'eyecare', label: 'AI Ko‘z & Kamera Taymeri', icon: Eye },
    { id: 'profile', label: 'Profilim', icon: User },
    { id: 'pair', label: 'Ota-onaga Ulanish', icon: QrCode, isAction: true },
    { id: 'landing', label: 'Taqdimot', icon: Home },
  ];

  const parentNavItems = [
    { id: 'overview', label: 'Umumiy Holat', icon: LayoutDashboard },
    { id: 'gps_location', label: 'GPS Lokatsiya & Xarita', icon: MapPin },
    { id: 'rules', label: 'O‘yin Qoidalari & Taymer', icon: Gamepad2 },
    { id: 'apps', label: 'Ilovalar & Cheklovlar', icon: Lock },
    { id: 'devices', label: 'Uulangan Qurilmalar', icon: Smartphone },
    { id: 'learning', label: 'O‘qish & Rivojlanish', icon: TrendingUp },
    { id: 'ai_assistant', label: 'AI Parent Assistant', icon: Brain },
    { id: 'ai_insights', label: 'AI Tahlil & Maslahatlar', icon: BrainCircuit },
    { id: 'children', label: 'Farzandlar Boshqaruvi', icon: Users },
  ];

  const adminNavItems = [
    { id: 'admin_dash', label: 'Boshqaruv Paneli', icon: LayoutDashboard },
    { id: 'admin_children', label: 'Farzandlar Ro‘yxati', icon: Users },
    { id: 'admin_parents', label: 'Ota-onalar Ro‘yxati', icon: Users },
    { id: 'admin_curriculum', label: 'O‘quv Dasturi', icon: BookOpen },
    { id: 'admin_audit', label: 'Tizim Audit Jurnali', icon: ShieldAlert },
  ];

  const navItems =
    currentRole === 'CHILD'
      ? childNavItems
      : currentRole === 'PARENT'
      ? parentNavItems
      : adminNavItems;

  const handleNavClick = (id: string) => {
    if (id === 'pair') {
      setIsPairModalOpen(true);
    } else {
      setActiveTab(id);
    }
  };

  if (activeTab === 'onboarding') {
    return (
      <MasterOnboardingFlow
        initialStep={onboardingInitialStep}
        onComplete={handleOnboardingComplete}
        onCancel={() => {
          setActiveTab(currentRole === 'PARENT' ? 'overview' : currentRole === 'ADMIN' ? 'admin_dash' : 'dashboard');
        }}
      />
    );
  }

  if (activeTab === 'landing') {
    return (
      <LandingPage
        onSelectRole={(role) => {
          switchRole(role);
          setActiveTab(role === 'PARENT' ? 'overview' : role === 'ADMIN' ? 'admin_dash' : 'dashboard');
        }}
      />
    );
  }

  return (
    <div className={`min-h-screen flex flex-col font-sans transition-colors duration-200 selection:bg-cyan-500 selection:text-slate-950 ${
      theme === 'light' ? 'bg-slate-100 text-slate-900' : 'bg-[#090d16] text-slate-100'
    }`}>
      {/* Top Navbar */}
      <Navbar
        currentRole={currentRole}
        onRoleChange={(role) => {
          switchRole(role);
          setActiveTab(role === 'PARENT' ? 'overview' : role === 'ADMIN' ? 'admin_dash' : 'dashboard');
        }}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onTabChange={setActiveTab}
      />

      {/* Main Role-Based Workspace */}
      {currentRole === 'PARENT' ? (
        <ParentPortalLayout activeTab={activeTab} onTabChange={setActiveTab}>
          {activeTab === 'overview' && <ParentOverview onNavigate={setActiveTab} onNavigateTab={setActiveTab} />}
          {activeTab === 'gps_location' && <ParentLocationTracker />}
          {activeTab === 'rules' && <GamingRulesEngine />}
          {activeTab === 'apps' && <ParentAppsControl />}
          {activeTab === 'devices' && <DevicePairingManager />}
          {activeTab === 'learning' && <ParentLearningTracker />}
          {activeTab === 'ai_assistant' && <ParentAIAssistant />}
          {activeTab === 'ai_insights' && <ParentAIInsights />}
          {activeTab === 'children' && <ParentChildrenManager />}
        </ParentPortalLayout>
      ) : currentRole === 'ADMIN' ? (
        <AdminControlLayout activeTab={activeTab} onTabChange={setActiveTab}>
          {activeTab === 'admin_dash' && <AdminDashboard />}
          {activeTab === 'admin_children' && <AdminChildrenView />}
          {activeTab === 'admin_parents' && <AdminParentsView />}
          {activeTab === 'admin_curriculum' && <EducationManager />}
          {activeTab === 'admin_audit' && <AuditLogsView />}
        </AdminControlLayout>
      ) : (
        <main className="p-4 sm:p-6 lg:p-8 flex-1 max-w-7xl mx-auto w-full">
          <ChildKioskGuard>
            {activeTab === 'dashboard' && <ChildDashboard onNavigate={setActiveTab} />}
            {activeTab === 'responsibility' && <ResponsibilityHub />}
            {activeTab === 'gps_tracker' && <ChildLocationTracker />}
            {activeTab === 'education' && <EducationHub />}
            {activeTab === 'homework_ai' && <HomeworkScanner />}
            {activeTab === 'python_ide' && <PythonCodePlayground />}
            {activeTab === 'science_lab' && <VirtualScienceLab />}
            {activeTab === 'investor' && <YouthInvestorHub />}
            {activeTab === 'avatar_shop' && <AvatarShopHub />}
            {activeTab === 'voice_tutor' && <AIVoiceTutor />}
            {activeTab === 'family_battles' && <FamilyBattlesHub />}
            {activeTab === 'certificates' && <CertificateGenerator />}
            {activeTab === 'mentor' && <AIMentorChat />}
            {activeTab === 'career' && <CareerStartupHub />}
            {activeTab === 'gamification' && <GamificationHub />}
            {activeTab === 'eyecare' && <FaceEyeWellness />}
            {activeTab === 'face_eye_wellness' && <FaceEyeWellness />}
            {activeTab === 'face-eye-wellness' && <FaceEyeWellness />}
            {activeTab === 'profile' && <ChildProfile />}
          </ChildKioskGuard>
        </main>
      )}

      {/* Child-to-Parent Pairing Modal */}
      <ParentConnectionModal
        isOpen={isPairModalOpen}
        onClose={() => setIsPairModalOpen(false)}
      />
    </div>
  );
}
export default App;
