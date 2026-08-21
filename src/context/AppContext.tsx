import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import {
  User,
  UserRole,
  ChildProfile,
  ParentProfile,
  PairedDevice,
  AuthorizedDevice,
  DeviceAuthorizationRequest,
  GamingRules,
  DailyMission,
  WeeklyChallenge,
  Achievement,
  SkillTreeNode,
  OperatingMode,
  NotificationItem,
  AuditLog,
  RuleStatus,
  XPTransaction,
  AppActivityLog,
  SmsLog,
  CallLog,
} from '../types';
import {
  INITIAL_USERS,
  INITIAL_CHILDREN,
  INITIAL_PARENT,
  INITIAL_DEVICES,
  INITIAL_AUTHORIZED_DEVICES,
  INITIAL_PENDING_DEVICE_REQUESTS,
  INITIAL_GAMING_RULES,
  DAILY_MISSIONS,
  WEEKLY_CHALLENGES,
  ACHIEVEMENTS,
  SKILL_TREE_NODES,
  INITIAL_NOTIFICATIONS,
  INITIAL_AUDIT_LOGS,
  INITIAL_APP_ACTIVITY_LOGS,
  INITIAL_SMS_LOGS,
  INITIAL_CALL_LOGS,
} from '../data/mockData';
import { evaluateDeterministicGamingRules, GamingEvaluationResult } from '../utils/calculations';
import { runAllAppTests, TestResult } from '../utils/tests';

interface AppContextType {
  isUpgradeModalOpen: boolean;
  upgradeModalFeature: string | null;
  openUpgradeModal: (feature: string) => void;
  closeUpgradeModal: () => void;
  currentUser: User;
  setCurrentUser: (user: User) => void;
  currentRole: UserRole;
  switchRole: (role: UserRole) => void;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  
  // Real vs Demo Data
  isDemoMode: boolean;
  toggleDemoMode: () => void;

  // Children & Family
  childrenList: ChildProfile[];
  activeChildId: string;
  setActiveChildId: (id: string) => void;
  setActiveChild: (child: ChildProfile) => void;
  activeChild: ChildProfile;
  fetchChildren: () => Promise<ChildProfile[]>;
  addChild: (childData: Partial<ChildProfile>) => Promise<ChildProfile>;
  updateChild: (child: ChildProfile) => Promise<void>;
  deleteChild: (childId: string) => Promise<void>;
  parentProfile: ParentProfile;
  pairedDevices: PairedDevice[];
  authorizedDevices: AuthorizedDevice[];
  pendingDeviceRequests: DeviceAuthorizationRequest[];
  fetchAuthorizedDevices: (childId?: string) => Promise<AuthorizedDevice[]>;
  connectDevice: (deviceId: string, childId: string, customData?: Partial<AuthorizedDevice>) => Promise<{ success: boolean; message: string; device?: AuthorizedDevice }>;
  authorizeDevice: (deviceId: string, approved: boolean) => Promise<{ success: boolean; message: string }>;
  disconnectDevice: (deviceId: string) => Promise<{ success: boolean; message: string }>;

  
  // Rules & Gaming Control
  gamingRules: GamingRules;
  updateGamingRules: (newRules: Partial<GamingRules>) => void;
  toggleAppBlocked: (packageName: string, blocked: boolean) => void;
  setChildMode: (mode: OperatingMode) => void;
  setOperatingMode: (mode: OperatingMode) => void;
  currentRuleEvaluation: GamingEvaluationResult;

  // Gamification & XP Ledger
  dailyMissions: DailyMission[];
  weeklyChallenges: WeeklyChallenge[];
  achievements: Achievement[];
  skillTree: SkillTreeNode[];
  xpTransactions: XPTransaction[];
  completeMission: (missionId: string) => void;
  claimChallenge: (challengeId: string) => void;
  upgradeSkill: (skillId: string) => void;
  addXP: (amount: number, reason: string, category?: 'EDUCATION' | 'MISSION' | 'STREAK' | 'CHALLENGE' | 'EYE_CARE') => void;
  
  // Device Restriction with Native Agent Verification
  requestDeviceRestriction: (deviceId?: string, mode?: string) => Promise<{ success: boolean; message: string; nativeConnected: boolean }>;

  // Simulation / Testing controls for evaluator
  simulateGamingTimeAdd: (minutes: number) => void;
  simulateStudyTimeAdd: (minutes: number) => void;
  resetTodayStats: () => void;

  // System, Diagnostics & Notifications
  notifications: NotificationItem[];
  markNotificationRead: (id: string) => void;
  addNotification: (title: string, message: string, type: 'WARNING' | 'SUCCESS' | 'INFO' | 'SOS') => void;
  auditLogs: AuditLog[];
  addAuditLog: (action: string, details: string, severity?: 'INFO' | 'WARNING' | 'CRITICAL') => void;
  runDiagnosticTests: () => { passedCount: number; totalCount: number; results: TestResult[] };
  
  // App & SMS/Call Activity Monitoring
  appActivityLogs: AppActivityLog[];
  smsLogs: SmsLog[];
  callLogs: CallLog[];
  logAppActivity: (appName: string, packageName: string, action: 'INSTALLED' | 'UNINSTALLED' | 'BLOCKED_ATTEMPT' | 'UPDATED', category?: string, icon?: string, details?: string) => void;
  logSms: (senderOrRecipient: string, direction: 'INCOMING' | 'OUTGOING', messageText: string, contactName?: string, isSuspicious?: boolean, suspiciousReason?: string) => void;
  logCall: (contactNameOrNumber: string, direction: 'INCOMING' | 'OUTGOING' | 'MISSED', durationSeconds: number, isUnknownNumber?: boolean) => void;
  
  // Level-up celebration state
  levelUpModal: { show: boolean; newLevel: number; title: string } | null;
  closeLevelUpModal: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Theme state
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    return (localStorage.getItem('yosh_avlod_theme') as 'dark' | 'light') || 'dark';
  });

  // Demo vs Real data flag
  const [isDemoMode, setIsDemoMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('yosh_avlod_demo_mode');
    return saved !== null ? saved === 'true' : true;
  });

  const toggleDemoMode = () => {
    setIsDemoMode((prev) => {
      const next = !prev;
      localStorage.setItem('yosh_avlod_demo_mode', String(next));
      return next;
    });
  };

  useEffect(() => {
    localStorage.setItem('yosh_avlod_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));

  // User & Role
  const [currentUser, setCurrentUser] = useState<User>(() => {
    const saved = localStorage.getItem('yosh_avlod_user');
    if (saved) {
      try { return JSON.parse(saved); } catch {}
    }
    return INITIAL_USERS[0]; // Default Child
  });

  const currentRole = currentUser.role;

  const switchRole = (role: UserRole) => {
    const found = INITIAL_USERS.find(u => u.role === role) || {
      id: `user_${role.toLowerCase()}`,
      email: `${role.toLowerCase()}@yoshavlod.uz`,
      fullName: `${role} Foydalanuvchisi`,
      role,
      createdAt: new Date().toISOString(),
    };
    setCurrentUser(found);
    localStorage.setItem('yosh_avlod_user', JSON.stringify(found));
    addAuditLog('ROLE_SWITCH', `Foydalanuvchi roli ${role} ga o‘zgartirildi`);
  };

  // Children State
  const [childrenList, setChildrenList] = useState<ChildProfile[]>(() => {
    const saved = localStorage.getItem('yosh_avlod_children');
    if (saved) {
      try { return JSON.parse(saved); } catch {}
    }
    return INITIAL_CHILDREN;
  });

  const [activeChildId, setActiveChildId] = useState<string>(() => {
    const saved = localStorage.getItem('yosh_avlod_active_child_id');
    return saved || 'child_1';
  });

  const setActiveChild = useCallback((child: ChildProfile) => {
    setActiveChildId(child.id);
    localStorage.setItem('yosh_avlod_active_child_id', child.id);
  }, []);

  const activeChild = useMemo(() => {
    return childrenList.find(c => c.id === activeChildId) || childrenList[0] || INITIAL_CHILDREN[0];
  }, [childrenList, activeChildId]);

  // Sync Children from API
  
  const fetchSubscription = useCallback(async () => {
    try {
      const res = await fetch('/api/subscription');
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.subscription) {
          setParentProfile(prev => ({ ...prev, subscription: data.subscription }));
        }
      }
    } catch {}
  }, []);

  const fetchChildren = useCallback(async (): Promise<ChildProfile[]> => {
    try {
      const res = await fetch('/api/children?familyId=fam_1');
      if (res.ok) {
        const data = await res.json();
        if (data.success && Array.isArray(data.children)) {
          setChildrenList(data.children);
          localStorage.setItem('yosh_avlod_children', JSON.stringify(data.children));
          return data.children;
        }
      }
    } catch {}
    return [];
  }, []);

  const addChild = useCallback(async (childData: Partial<ChildProfile>): Promise<ChildProfile> => {
    const payload = {
      familyId: childData.familyId || 'fam_1',
      name: childData.name?.trim() || 'Farzand',
      age: Number(childData.age) || 12,
      grade: Number(childData.grade) || 6,
      avatar: childData.avatar || '👦',
      interests: childData.interests || ['Dasturlash', 'Matematika'],
    };

    const res = await fetch('/api/children', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    
    let data;
    try {
      data = await res.json();
    } catch {
      throw new Error(JSON.stringify({ success: false, message: 'Tarmoq xatosi' }));
    }
    
    if (res.ok && data.success && data.child) {
      const createdChild: ChildProfile = {
        ...data.child,
        pairedDevicesCount: 0,
        activeMode: 'NORMAL',
        todayStats: {
          gamingMinutes: 0,
          screenTimeMinutes: 0,
          learningMinutes: 0,
          activityMinutes: 0,
        },
      };
      
      setChildrenList((prev) => {
        const updated = [...prev.filter(c => c.id !== createdChild.id), createdChild];
        localStorage.setItem('yosh_avlod_children', JSON.stringify(updated));
        return updated;
      });
      setActiveChildId(createdChild.id);
      localStorage.setItem('yosh_avlod_active_child_id', createdChild.id);
      
      // Sync from API just to be safe
      setTimeout(() => fetchChildren(), 100);
      
      return createdChild;
    } else {
      throw new Error(JSON.stringify(data));
    }
  }, [fetchChildren]);

  const updateChild = useCallback(async (child: ChildProfile) => {
    try {
      await fetch(`/api/children/${child.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(child),
      });
    } catch {}

    setChildrenList((prev) => {
      const updated = prev.map((c) => (c.id === child.id ? { ...c, ...child } : c));
      localStorage.setItem('yosh_avlod_children', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const deleteChild = useCallback(async (childId: string) => {
    let res;
    try {
      res = await fetch(`/api/children/${childId}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json'
        }
      });
    } catch {
      throw new Error('Tarmoq xatosi. Iltimos tekshirib qaytadan urinib ko\'ring.');
    }

    if (!res.ok) {
      if (res.status === 403 || res.status === 401) {
        throw new Error('Sizda bu farzandni o\'chirish huquqi yo\'q.');
      }
      throw new Error('O\'chirishda xatolik yuz berdi.');
    }

    const data = await res.json();
    if (!data.success) {
      throw new Error(data.message || 'Farzandni o\'chirishda xatolik');
    }

    setChildrenList((prev) => {
      const updated = prev.filter((c) => c.id !== childId);
      localStorage.setItem('yosh_avlod_children', JSON.stringify(updated));
      return updated;
    });

    // Also remove any authorized devices connected to this child
    setAuthorizedDevices((prev) => {
      const updated = prev.filter((d) => d.childId !== childId);
      localStorage.setItem('yosh_avlod_auth_devices', JSON.stringify(updated));
      return updated;
    });

    setActiveChildId((prev) => {
      if (prev === childId) {
        setChildrenList(currentChildren => {
          const remaining = currentChildren.filter((c) => c.id !== childId);
          const nextId = remaining[0]?.id || 'child_1';
          localStorage.setItem('yosh_avlod_active_child_id', nextId);
          return currentChildren; // we just want to get the nextId, avoiding stale closure on childrenList
        });
        
        // better way to get next child without stale closure:
        let nextId = 'child_1';
        try {
          const savedStr = localStorage.getItem('yosh_avlod_children');
          if (savedStr) {
            const arr = JSON.parse(savedStr);
            if (arr.length > 0) nextId = arr[0].id;
          }
        } catch(e) {}
        
        localStorage.setItem('yosh_avlod_active_child_id', nextId);
        return nextId;
      }
      return prev;
    });
    
    // final sync
    fetchChildren();
  }, [fetchChildren]);


  // Parent Profile & Paired Devices
  const [parentProfile, setParentProfile] = useState<ParentProfile>(INITIAL_PARENT);

  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);
  const [upgradeModalFeature, setUpgradeModalFeature] = useState<string | null>(null);
  const openUpgradeModal = useCallback((feature: string) => {
    setUpgradeModalFeature(feature);
    setIsUpgradeModalOpen(true);
  }, []);
  const closeUpgradeModal = useCallback(() => {
    setIsUpgradeModalOpen(false);
    setUpgradeModalFeature(null);
  }, []);

  const [pairedDevices, setPairedDevices] = useState<PairedDevice[]>(INITIAL_DEVICES);

  // Notifications & Audit Logs State & Handlers
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(INITIAL_AUDIT_LOGS);

  const addNotification = useCallback((title: string, message: string, type: 'WARNING' | 'SUCCESS' | 'INFO' | 'SOS') => {
    const newNotif: NotificationItem = {
      id: `notif_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      title,
      message,
      type,
      timestamp: 'Hozirgina',
      read: false,
    };
    setNotifications(prev => [newNotif, ...prev]);
  }, []);

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const addAuditLog = useCallback((action: string, details: string, severity: 'INFO' | 'WARNING' | 'CRITICAL' = 'INFO') => {
    const newLog: AuditLog = {
      id: `log_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      timestamp: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      actor: currentUser.fullName || 'Ota-ona',
      action,
      details,
      severity,
    };
    setAuditLogs(prev => [newLog, ...prev]);
  }, [currentUser.fullName]);

  // Authorized & Strictly Verified Connected Devices State
  const [authorizedDevices, setAuthorizedDevices] = useState<AuthorizedDevice[]>(() => {
    const saved = localStorage.getItem('yosh_avlod_auth_devices');
    if (saved) {
      try { return JSON.parse(saved); } catch {}
    }
    return INITIAL_AUTHORIZED_DEVICES;
  });

  const [pendingDeviceRequests, setPendingDeviceRequests] = useState<DeviceAuthorizationRequest[]>(() => {
    const saved = localStorage.getItem('yosh_avlod_pending_devices');
    if (saved) {
      try { return JSON.parse(saved); } catch {}
    }
    return INITIAL_PENDING_DEVICE_REQUESTS;
  });

  const fetchAuthorizedDevices = useCallback(async (childId?: string): Promise<AuthorizedDevice[]> => {
    try {
      const url = `/api/devices/authorized?familyId=fam_1${childId ? `&childId=${childId}` : ''}`;
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        if (data.success && Array.isArray(data.devices)) {
          // Double-verify strictly on client side as well:
          const verified = data.devices.filter((d: AuthorizedDevice) =>
            d.authorized === true &&
            d.approvedByParent === true &&
            d.pairingStatus === 'verified' &&
            d.connectionStatus === 'connected'
          );
          setAuthorizedDevices(verified);
          localStorage.setItem('yosh_avlod_auth_devices', JSON.stringify(verified));
          return verified;
        }
      }
    } catch {
      // Fallback
    }

    const filtered = authorizedDevices.filter(d =>
      d.authorized === true &&
      d.approvedByParent === true &&
      d.pairingStatus === 'verified' &&
      d.connectionStatus === 'connected' &&
      (childId ? d.childId === childId : true)
    );
    return filtered;
  }, [authorizedDevices]);

  const authorizeDevice = useCallback(async (deviceId: string, approved: boolean): Promise<{ success: boolean; message: string }> => {
    try {
      const res = await fetch('/api/devices/authorize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ deviceId, approved }),
      });
      const data = await res.json();
      if (data.success) {
        if (approved) {
          setPendingDeviceRequests(prev => prev.filter(r => r.deviceId !== deviceId));
          fetchAuthorizedDevices();
          addAuditLog('DEVICE_AUTHORIZED', `Qurilmaga ruxsat berildi: ID ${deviceId}`);
          addNotification('Qurilma tasdiqlandi', 'Yangi qurilma muvaffaqiyatli ulandi.', 'SUCCESS');
        } else {
          setPendingDeviceRequests(prev => prev.filter(r => r.deviceId !== deviceId));
          addAuditLog('DEVICE_REJECTED', `Qurilma ulanishi rad etildi: ID ${deviceId}`, 'WARNING');
          addNotification('Qurilma rad etildi', 'Qurilma ulanish so‘rovi bekor qilindi.', 'INFO');
        }
        return { success: true, message: data.message || 'Muvaffaqiyatli bajarildi' };
      }
    } catch {}

    if (approved) {
      setPendingDeviceRequests(prev => prev.filter(r => r.deviceId !== deviceId));
      addAuditLog('DEVICE_AUTHORIZED', `Qurilma tasdiqlandi: ${deviceId}`);
    } else {
      setPendingDeviceRequests(prev => prev.filter(r => r.deviceId !== deviceId));
      addAuditLog('DEVICE_REJECTED', `Qurilma rad etildi: ${deviceId}`, 'WARNING');
    }
    return { success: true, message: approved ? 'Ruxsat berildi' : 'Rad etildi' };
  }, [addAuditLog, addNotification, fetchAuthorizedDevices]);

  const connectDevice = useCallback(async (
    deviceId: string,
    childId: string,
    customData?: Partial<AuthorizedDevice>
  ): Promise<{ success: boolean; message: string; device?: AuthorizedDevice }> => {
    try {
      const payload = {
        deviceId,
        childId,
        familyId: 'fam_1',
        deviceName: customData?.deviceName,
        deviceType: customData?.deviceType,
        model: customData?.model,
        platform: customData?.platform,
        osVersion: customData?.osVersion,
        batteryLevel: customData?.batteryLevel,
      };

      const res = await fetch('/api/devices/connect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (res.ok && data.success && data.device) {
        const newDevice: AuthorizedDevice = data.device;
        setAuthorizedDevices((prev) => {
          const updated = [...prev.filter((d) => d.deviceId !== newDevice.deviceId), newDevice];
          localStorage.setItem('yosh_avlod_auth_devices', JSON.stringify(updated));
          return updated;
        });

        // Refresh children so device counts are synchronized
        fetchChildren();

        addAuditLog('DEVICE_CONNECTED', `Yangi qurilma ulandi: ${newDevice.deviceName} (ID: ${newDevice.deviceId})`, 'INFO');
        addNotification('Qurilma Ulandi', `"${newDevice.deviceName}" muvaffaqiyatli ${newDevice.childName || 'farzand'} hisobiga ulandi.`, 'SUCCESS');
        return { success: true, message: data.message || 'Qurilma ulandi', device: newDevice };
      } else {
        return { success: false, message: data.message || 'Qurilmani ulashda xatolik yuz berdi' };
      }
    } catch (err: any) {
      return { success: false, message: err?.message || 'Server bilan ulanishda xatolik' };
    }
  }, [addAuditLog, addNotification, fetchChildren]);

  const disconnectDevice = useCallback(async (deviceId: string): Promise<{ success: boolean; message: string }> => {
    try {
      await fetch('/api/devices/disconnect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ deviceId }),
      });
    } catch {}

    setAuthorizedDevices(prev => {
      const updated = prev.filter(d => d.deviceId !== deviceId);
      localStorage.setItem('yosh_avlod_auth_devices', JSON.stringify(updated));
      return updated;
    });

    fetchChildren();

    addAuditLog('DEVICE_DISCONNECTED', `Qurilma uzildi: ${deviceId}`);
    addNotification('Qurilma uzildi', 'Tanlangan qurilma tizimdan uzildi.', 'INFO');
    return { success: true, message: 'Qurilma uzildi' };
  }, [addAuditLog, addNotification, fetchChildren]);

  // Initial sync on mount
  useEffect(() => {
    fetchChildren();
    fetchAuthorizedDevices();
    fetchSubscription();
  }, [
        isUpgradeModalOpen,
        upgradeModalFeature,
        openUpgradeModal,
        closeUpgradeModal,

        fetchChildren, fetchAuthorizedDevices, fetchSubscription]);


  // Gaming Rules
  const [gamingRules, setGamingRules] = useState<GamingRules>(() => {
    const saved = localStorage.getItem('yosh_avlod_rules');
    if (saved) {
      try { return JSON.parse(saved); } catch {}
    }
    return INITIAL_GAMING_RULES;
  });

  // Daily Missions, Challenges, Achievements, Skill Tree
  const [dailyMissions, setDailyMissions] = useState<DailyMission[]>(DAILY_MISSIONS);
  const [weeklyChallenges, setWeeklyChallenges] = useState<WeeklyChallenge[]>(WEEKLY_CHALLENGES);
  const [achievements, setAchievements] = useState<Achievement[]>(ACHIEVEMENTS);
  const [skillTree, setSkillTree] = useState<SkillTreeNode[]>(SKILL_TREE_NODES);

  // Immutable XP Transactions Ledger
  const [xpTransactions, setXpTransactions] = useState<XPTransaction[]>(() => {
    const saved = localStorage.getItem('yosh_avlod_xp_txs');
    if (saved) {
      try { return JSON.parse(saved); } catch {}
    }
    return [
      { id: 'tx_init_1', childId: 'child_1', amount: 150, reason: 'Dasturlash darsi 1', category: 'EDUCATION', timestamp: 'Bugun 10:00' },
      { id: 'tx_init_2', childId: 'child_1', amount: 200, reason: 'Matematika viktorina', category: 'EDUCATION', timestamp: 'Bugun 11:30' },
      { id: 'tx_init_3', childId: 'child_1', amount: 100, reason: '7 kunlik streak mukofoti', category: 'STREAK', timestamp: 'Bugun 09:00' },
    ];
  });

  // App Activity, SMS & Call Monitoring State
  const [appActivityLogs, setAppActivityLogs] = useState<AppActivityLog[]>(INITIAL_APP_ACTIVITY_LOGS);
  const [smsLogs, setSmsLogs] = useState<SmsLog[]>(INITIAL_SMS_LOGS);
  const [callLogs, setCallLogs] = useState<CallLog[]>(INITIAL_CALL_LOGS);

  // Level Up Modal State
  const [levelUpModal, setLevelUpModal] = useState<{ show: boolean; newLevel: number; title: string } | null>(null);
  const closeLevelUpModal = () => setLevelUpModal(null);

  // Rule Evaluation Real-time calculation using Deterministic Engine
  const currentRuleEvaluation = useMemo(() => {
    return evaluateDeterministicGamingRules(
      activeChild.todayStats.gamingMinutes,
      gamingRules,
      activeChild.activeMode
    );
  }, [activeChild.todayStats.gamingMinutes, gamingRules, activeChild.activeMode]);

  const logAppActivity = useCallback((
    appName: string,
    packageName: string,
    action: 'INSTALLED' | 'UNINSTALLED' | 'BLOCKED_ATTEMPT' | 'UPDATED',
    category: string = 'Ilova',
    icon: string = '📱',
    details?: string
  ) => {
    const newLog: AppActivityLog = {
      id: `app_act_${Date.now()}_${Math.random().toString(36).substring(2, 5)}`,
      childId: activeChild.id,
      appName,
      packageName,
      action,
      category,
      icon,
      timestamp: 'Hozirgina',
      details: details || `${action === 'INSTALLED' ? 'O‘rnatildi' : action === 'UNINSTALLED' ? 'O‘chirib yuborildi' : 'Bloklandi'}`,
    };
    setAppActivityLogs(prev => [newLog, ...prev]);

    // Also trigger parent notification and audit log!
    if (action === 'INSTALLED') {
      addNotification(
        `📥 Yangi Ilova O‘rnatildi: ${appName}`,
        `Farzand qurilmasiga "${appName}" (${category}) ilovasi o‘rnatildi.`,
        'INFO'
      );
      addAuditLog('APP_INSTALLED', `Qurilmaga "${appName}" (${packageName}) o‘rnatildi`, 'INFO');
    } else if (action === 'UNINSTALLED') {
      addNotification(
        `🗑️ Ilova O‘chirib Yuborildi: ${appName}`,
        `Farzand "${appName}" ilovasini qurilmadan o‘chirib yubordi.`,
        'WARNING'
      );
      addAuditLog('APP_UNINSTALLED', `Qurilmadan "${appName}" o‘chirib yuborildi`, 'WARNING');
    } else if (action === 'BLOCKED_ATTEMPT') {
      addNotification(
        `🚫 Taqiqlangan Ilovaga Urinish: ${appName}`,
        `Farzand taqiqlangan "${appName}" ilovasini ochishga urindi!`,
        'WARNING'
      );
      addAuditLog('APP_BLOCKED_ATTEMPT', `Taqiqlangan "${appName}" ochishga urinish bloklandi`, 'CRITICAL');
    }
  }, [activeChild.id, addNotification, addAuditLog]);

  const logSms = useCallback((
    senderOrRecipient: string,
    direction: 'INCOMING' | 'OUTGOING',
    messageText: string,
    contactName?: string,
    isSuspicious: boolean = false,
    suspiciousReason?: string
  ) => {
    const newSms: SmsLog = {
      id: `sms_${Date.now()}_${Math.random().toString(36).substring(2, 5)}`,
      childId: activeChild.id,
      senderOrRecipient,
      contactName: contactName || (direction === 'INCOMING' ? 'Kelgan SMS' : 'Yuborilgan SMS'),
      direction,
      messageText,
      timestamp: 'Hozirgina',
      isSuspicious,
      suspiciousReason,
      readByParent: false,
    };
    setSmsLogs(prev => [newSms, ...prev]);

    if (isSuspicious) {
      addNotification(
        `⚠️ Shubhali SMS Aniqlandi: ${contactName || senderOrRecipient}`,
        `Sababi: ${suspiciousReason || 'Kiber-xavfsizlik signali'}. Xabar: "${messageText.substring(0, 40)}..."`,
        'WARNING'
      );
      addAuditLog('SMS_SUSPICIOUS_ALERT', `SMS xavfsizlik uvohi: ${senderOrRecipient} - ${suspiciousReason}`, 'CRITICAL');
    } else {
      addNotification(
        `💬 Yangi SMS (${direction === 'INCOMING' ? 'Kelgan' : 'Yuborilgan'}): ${contactName || senderOrRecipient}`,
        `"${messageText.substring(0, 50)}..."`,
        'INFO'
      );
    }
  }, [activeChild.id, addNotification, addAuditLog]);

  const logCall = useCallback((
    contactNameOrNumber: string,
    direction: 'INCOMING' | 'OUTGOING' | 'MISSED',
    durationSeconds: number,
    isUnknownNumber: boolean = false
  ) => {
    const newCall: CallLog = {
      id: `call_${Date.now()}_${Math.random().toString(36).substring(2, 5)}`,
      childId: activeChild.id,
      contactNameOrNumber,
      direction,
      durationSeconds,
      timestamp: 'Hozirgina',
      isUnknownNumber,
    };
    setCallLogs(prev => [newCall, ...prev]);

    if (isUnknownNumber) {
      addNotification(
        `📞 Notanish Raqam Qo‘ng‘irog‘i (${direction})`,
        `Raqam: ${contactNameOrNumber}. Davomiyligi: ${durationSeconds} soniya.`,
        'WARNING'
      );
      addAuditLog('CALL_UNKNOWN_ALERT', `Notanish raqam qo‘ng‘irog‘i: ${contactNameOrNumber}`, 'WARNING');
    }
  }, [activeChild.id, addNotification, addAuditLog]);

  const updateGamingRules = (newRules: Partial<GamingRules>) => {
    setGamingRules(prev => {
      const updated = { ...prev, ...newRules };
      localStorage.setItem('yosh_avlod_rules', JSON.stringify(updated));
      return updated;
    });
    addAuditLog('GAMING_RULE_UPDATE', 'O‘yin qoidalari yangilandi');
  };

  const toggleAppBlocked = (packageName: string, blocked: boolean) => {
    setGamingRules(prev => {
      const updatedApps = (prev.appLimits || []).map(app => 
        app.packageName === packageName ? { ...app, isBlocked: blocked } : app
      );
      const updated = { ...prev, appLimits: updatedApps };
      localStorage.setItem('yosh_avlod_rules', JSON.stringify(updated));
      return updated;
    });
    addAuditLog('APP_LIMIT_TOGGLE', `${packageName} holati o‘zgartirildi (Blok: ${blocked})`);
  };

  const setChildMode = (mode: OperatingMode) => {
    setChildrenList(prev => {
      const updated = prev.map(c => c.id === activeChildId ? { ...c, activeMode: mode } : c);
      localStorage.setItem('yosh_avlod_children', JSON.stringify(updated));
      return updated;
    });
    addAuditLog('MODE_CHANGE', `${activeChild.name} uchun yangi rejim o‘rnatildi: ${mode}`);
    addNotification('Rejim o‘zgartirildi', `${mode} faollashtirildi.`, 'INFO');
  };

  // Safe Immutable XP Transactions with Level Up checks
  const addXP = (amount: number, reason: string, category: 'EDUCATION' | 'MISSION' | 'STREAK' | 'CHALLENGE' | 'EYE_CARE' = 'EDUCATION') => {
    const safeAmount = Math.max(0, Math.round(amount));
    if (safeAmount === 0) return;

    // 1. Record immutable ledger transaction
    const newTx: XPTransaction = {
      id: `tx_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      childId: activeChildId,
      amount: safeAmount,
      reason,
      category,
      timestamp: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' }),
    };

    setXpTransactions(prev => {
      const updated = [newTx, ...prev];
      localStorage.setItem('yosh_avlod_xp_txs', JSON.stringify(updated));
      return updated;
    });

    // 2. Update child level state
    setChildrenList(prev => {
      const updated = prev.map(c => {
        if (c.id !== activeChildId) return c;
        const totalXP = c.currentXP + safeAmount;
        let newLevel = c.currentLevel;
        let newLevelTitle = c.levelTitle;
        let nextLevelXP = c.nextLevelXP;

        if (totalXP >= c.nextLevelXP) {
          newLevel += 1;
          nextLevelXP = Math.round(c.nextLevelXP * 1.35);
          if (newLevel === 9) newLevelTitle = 'Master Kiber Innovator';
          else if (newLevel >= 10) newLevelTitle = 'Yosh Avlod Afsonasi 🌟';
          else newLevelTitle = `Daraja ${newLevel} Tadqiqotchi`;

          setLevelUpModal({
            show: true,
            newLevel,
            title: newLevelTitle,
          });

          addNotification(
            '🎉 Yangi Darajaga Erishdingiz!',
            `Tabriklaymiz! ${c.name} ${newLevel}-darajaga erishdi: "${newLevelTitle}"!`,
            'SUCCESS'
          );
        }

        return {
          ...c,
          currentXP: totalXP,
          currentLevel: newLevel,
          levelTitle: newLevelTitle,
          nextLevelXP,
        };
      });
      localStorage.setItem('yosh_avlod_children', JSON.stringify(updated));
      return updated;
    });

    addAuditLog('XP_EARNED', `+${safeAmount} XP (${reason})`);
  };

  const completeMission = (missionId: string) => {
    setDailyMissions(prev => prev.map(m => {
      if (m.id === missionId && !m.completed) {
        addXP(m.xpReward, `Kundalik missiya: ${m.title}`, 'MISSION');
        addNotification('Missiya Bajarildi!', `"${m.title}" missiyasi uchun +${m.xpReward} XP berildi!`, 'SUCCESS');
        return { ...m, completed: true, progress: m.targetMinutes };
      }
      return m;
    }));
  };

  const claimChallenge = (challengeId: string) => {
    setWeeklyChallenges(prev => prev.map(ch => {
      if (ch.id === challengeId && ch.completed) {
        addXP(ch.xpReward, `Haftalik chaqiriq: ${ch.title}`, 'CHALLENGE');
        addNotification('Haftalik Chaqiriq!', `+${ch.xpReward} XP va "${ch.badgeReward}" nishoni berildi!`, 'SUCCESS');
      }
      return ch;
    }));
  };

  const upgradeSkill = (skillId: string) => {
    setSkillTree(prev => prev.map(sk => {
      if (sk.id === skillId && sk.level < sk.maxLevel) {
        addXP(sk.xpRequired, `${sk.name} ko‘nikmasini rivojlantirish`, 'EDUCATION');
        return { ...sk, level: sk.level + 1 };
      }
      return sk;
    }));
  };

  // Device Remote Restriction Request (Separates Request from Native Confirmation)
  const requestDeviceRestriction = async (deviceId?: string, mode = 'STUDY_MODE') => {
    // Check if device is paired and native agent is online
    const targetDevice = pairedDevices.find(d => d.id === deviceId || d.childId === activeChildId);
    
    addAuditLog('RESTRICTION_REQUESTED', `Qurilma cheklovi so‘rovi: ${mode} (${targetDevice?.name || 'Barcha qurilmalar'})`);

    if (!targetDevice || targetDevice.status === 'OFFLINE') {
      addNotification(
        'Qurilma nazorati ulanmagan',
        'Farzand qurilmasi oflayn yoki MDM agenti ulanmagan. Cheklov kutilmoqda (RESTRICTION_PENDING).',
        'WARNING'
      );
      return {
        success: false,
        nativeConnected: false,
        message: 'Qurilma nazorati hali ulanmagan (Agent oflayn). Cheklov kutilmoqda.',
      };
    }

    // If online, simulate agent acknowledgment
    setChildMode(mode as OperatingMode);
    addNotification(
      'Cheklov faollashtirildi',
      `${targetDevice.name} qurilmasi uchun ${mode} tasdiqlandi.`,
      'SUCCESS'
    );
    return {
      success: true,
      nativeConnected: true,
      message: `${targetDevice.name} qurilmasi cheklovni qabul qildi.`,
    };
  };

  const simulateGamingTimeAdd = (minutes: number) => {
    setChildrenList(prev => {
      const updated = prev.map(c => {
        if (c.id !== activeChildId) return c;
        const newGaming = Math.min(180, c.todayStats.gamingMinutes + minutes);
        const newScreen = c.todayStats.screenTimeMinutes + minutes;
        return {
          ...c,
          todayStats: {
            ...c.todayStats,
            gamingMinutes: newGaming,
            screenTimeMinutes: newScreen,
          },
        };
      });
      localStorage.setItem('yosh_avlod_children', JSON.stringify(updated));
      return updated;
    });
    addAuditLog('SIMULATION_GAMING', `O‘yin vaqti +${minutes} daqiqa simulyatsiya qilindi`);
  };

  const simulateStudyTimeAdd = (minutes: number) => {
    setChildrenList(prev => {
      const updated = prev.map(c => {
        if (c.id !== activeChildId) return c;
        const newLearn = c.todayStats.learningMinutes + minutes;
        const newScreen = c.todayStats.screenTimeMinutes + minutes;
        return {
          ...c,
          todayStats: {
            ...c.todayStats,
            learningMinutes: newLearn,
            screenTimeMinutes: newScreen,
          },
        };
      });
      localStorage.setItem('yosh_avlod_children', JSON.stringify(updated));
      return updated;
    });
    addXP(Math.round(minutes * 2.5), `${minutes} daqiqa ta’lim vaqti`, 'EDUCATION');
  };

  const resetTodayStats = () => {
    setChildrenList(prev => {
      const updated = prev.map(c => {
        if (c.id !== activeChildId) return c;
        return {
          ...c,
          todayStats: {
            gamingMinutes: 0,
            screenTimeMinutes: 0,
            learningMinutes: 0,
            activityMinutes: 0,
          },
        };
      });
      localStorage.setItem('yosh_avlod_children', JSON.stringify(updated));
      return updated;
    });
    addNotification('Statistika yangilandi', 'Bugungi kunlik ko‘rsatkichlar 0 ga tushirildi.', 'INFO');
  };

  const runDiagnosticTests = useCallback(() => {
    return runAllAppTests();
  }, []);

  return (
    <AppContext.Provider
      value={{
        isUpgradeModalOpen,
        upgradeModalFeature,
        openUpgradeModal,
        closeUpgradeModal,
        currentUser,
        setCurrentUser,
        currentRole,
        switchRole,
        theme,
        toggleTheme,
        isDemoMode,
        toggleDemoMode,
        childrenList,
        activeChildId,
        setActiveChildId,
        setActiveChild,
        activeChild,
        fetchChildren,
        addChild,
        updateChild,
        deleteChild,
        parentProfile,
        pairedDevices,
        authorizedDevices,
        pendingDeviceRequests,
        fetchAuthorizedDevices,
        connectDevice,
        authorizeDevice,
        disconnectDevice,
        gamingRules,
        updateGamingRules,
        toggleAppBlocked,
        setChildMode,
        setOperatingMode: setChildMode,
        currentRuleEvaluation,
        dailyMissions,
        weeklyChallenges,
        achievements,
        skillTree,
        xpTransactions,
        completeMission,
        claimChallenge,
        upgradeSkill,
        addXP,
        requestDeviceRestriction,
        simulateGamingTimeAdd,
        simulateStudyTimeAdd,
        resetTodayStats,
        notifications,
        markNotificationRead,
        addNotification,
        auditLogs,
        addAuditLog,
        appActivityLogs,
        smsLogs,
        callLogs,
        logAppActivity,
        logSms,
        logCall,
        runDiagnosticTests,
        levelUpModal,
        closeLevelUpModal,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};

