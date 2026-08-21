export type UserRole = 'CHILD' | 'PARENT' | 'ADMIN' | 'MENTOR' | 'TEACHER';

export type OperatingMode = 
  | 'NORMAL' 
  | 'SCHOOL_MODE' 
  | 'STUDY_MODE' 
  | 'SLEEP_MODE' 
  | 'FOCUS_MODE' 
  | 'EXAM_MODE' 
  | 'VACATION_MODE';

export type RuleStatus = 'ALLOWED' | 'WARNING' | 'FINAL_WARNING' | 'RESTRICTED';

export interface User {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  avatarUrl?: string;
  familyId?: string;
  createdAt: string;
}

export interface ChildProfile {
  id: string;
  userId: string;
  name: string;
  age: number;
  grade: number;
  avatar: string;
  familyId: string;
  currentLevel: number;
  levelTitle: string;
  currentXP: number;
  nextLevelXP: number;
  streakDays: number;
  lastActive: string;
  interests: string[];
  todayStats: {
    gamingMinutes: number;
    screenTimeMinutes: number;
    learningMinutes: number;
    activityMinutes: number;
  };
  pairedDevicesCount: number;
  activeMode: OperatingMode;
}


export type SubscriptionPlan = 'FREE' | 'STANDARD' | 'PRO' | 'PRO_MAX';
export type SubscriptionStatus = 'ACTIVE' | 'EXPIRED' | 'CANCELLED' | 'PAST_DUE';

export interface SubscriptionInfo {
  plan: SubscriptionPlan;
  status: SubscriptionStatus;
  startedAt: string;
  expiresAt: string;
  paymentProvider?: string;
  subscriptionId?: string;
  limits: {
    children: number;
    devices: number;
    aiInsightsPerMonth: number;
    customRules: number;
    automations: number;
    advancedReportsPerMonth: number;
    familyReports: 'LIMITED' | 'UNLIMITED';
  };
  usage: {
    children: number;
    devices: number;
    aiInsightsUsed: number;
    customRulesUsed: number;
    automationsUsed: number;
    advancedReportsUsed: number;
  };
}

export interface ParentProfile {
  subscription: SubscriptionInfo;
  id: string;
  userId: string;
  name: string;
  phone: string;
  familyId: string;
  childrenIds: string[];
  notificationPreferences: {
    gamingLimitAlerts: boolean;
    educationalMilestones: boolean;
    modeChangeAlerts: boolean;
    emergencySos: boolean;
  };
}

export interface PairedDevice {
  id: string;
  childId: string;
  name: string;
  deviceType: 'ANDROID' | 'IOS' | 'WINDOWS' | 'MACOS' | 'TABLET';
  model: string;
  osVersion: string;
  pairedAt: string;
  lastSync: string;
  status: 'ONLINE' | 'OFFLINE' | 'STUDY_LOCKED';
  batteryLevel: number;
  nativeIntegrationType: 'ANDROID_ACCESSIBILITY_MDM' | 'IOS_SCREEN_TIME_API' | 'DESKTOP_AGENT';
  activeApp?: string;
}

export interface GamingRules {
  id: string;
  childId: string;
  dailyGamingLimitMinutes: number;
  weeklyGamingLimitMinutes: number;
  warningThresholdMinutes: number; // e.g. 45m
  finalWarningThresholdMinutes: number; // e.g. 55m
  restrictedAfterMinutes: number; // e.g. 60m
  allowedTimeWindow?: {
    start: string; // "14:00"
    end: string;   // "20:00"
  };
  sleepModeSchedule?: {
    enabled: boolean;
    start: string; // "22:00"
    end: string;   // "07:00"
  };
  schoolModeSchedule?: {
    enabled: boolean;
    start: string; // "08:00"
    end: string;   // "13:30"
  };
  appLimits?: {
    appName: string;
    packageName: string;
    category: 'GAME' | 'SOCIAL' | 'ENTERTAINMENT';
    dailyLimitMinutes: number;
    isBlocked: boolean;
  }[];
  allowStudyBonusTime?: boolean;
  bonusMinutesPerStudyHour?: number;
  bedtimeLockStart?: string;
  bedtimeLockEnd?: string;
  blockedCategories?: string[];
  appSpecificLimits?: Record<string, number>;
}

export interface DailyMission {
  id: string;
  title: string;
  description: string;
  category: 'LEARNING' | 'CODING' | 'READING' | 'FITNESS' | 'MINDFULNESS';
  targetMinutes: number;
  xpReward: number;
  progress: number;
  completed: boolean;
  iconName: string;
}

export interface WeeklyChallenge {
  id: string;
  title: string;
  description: string;
  category: string;
  targetCount: number;
  currentCount: number;
  xpReward: number;
  badgeReward: string;
  expiresInDays: number;
  completed: boolean;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  category: 'GAMING_CONTROL' | 'STEM' | 'READING' | 'STREAK' | 'STARTUP';
  icon: string;
  unlockedAt?: string;
  isUnlocked: boolean;
  rarity: 'COMMON' | 'RARE' | 'EPIC' | 'LEGENDARY';
  xpValue: number;
}

export interface XPTransaction {
  id: string;
  childId: string;
  amount: number;
  reason: string;
  category: 'EDUCATION' | 'MISSION' | 'STREAK' | 'CHALLENGE' | 'EYE_CARE';
  timestamp: string;
}

export interface SkillTreeNode {
  id: string;
  name: string;
  category: 'IT' | 'LANGUAGES' | 'STEM' | 'BUSINESS' | 'HEALTH';
  level: number;
  maxLevel: number;
  unlocked: boolean;
  xpRequired: number;
  icon: string;
  description: string;
}

export interface SubjectModule {
  id: string;
  title: string;
  slug: string;
  category: 'STEM' | 'HUMANITIES' | 'TECH' | 'FINANCE';
  icon: string;
  color: string;
  description: string;
  lessonCount: number;
  xpRewardTotal: number;
  difficulty: 'Boshlang‘ich' | 'O‘rta' | 'Mukammal';
}

export interface LessonItem {
  id: string;
  subjectId: string;
  title: string;
  durationMinutes: number;
  xpReward: number;
  contentMarkdown: string;
  keyPoints: string[];
  interactiveTask?: string;
  completed: boolean;
}

export interface QuizItem {
  id: string;
  subjectId: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  xpReward: number;
}

export interface FlashcardItem {
  id: string;
  subjectId: string;
  front: string;
  back: string;
  category: string;
}

export interface CareerItem {
  id: string;
  title: string;
  industry: string;
  averageSalaryUzs: string;
  demandLevel: 'Juda Yuqori' | 'Yuqori' | 'O‘sayotgan';
  keySkills: string[];
  roadmapSteps: string[];
  recommendedSubjects: string[];
  topUniversities: string[];
  description: string;
}

export interface StartupIdea {
  id: string;
  title: string;
  tagline: string;
  problem: string;
  solution: string;
  targetMarket: string;
  businessModel: string;
  mvpSteps: string[];
  createdAt: string;
}

export type AdminRole = 'SUPER_ADMIN' | 'ADMIN' | 'MODERATOR' | 'SUPPORT' | 'ANALYST';

export interface AdminUser {
  id: string;
  email: string;
  fullName: string;
  role: AdminRole;
  avatarUrl?: string;
  twoFactorEnabled: boolean;
  lastLogin: string;
  permissions: string[];
}

export interface FamilyGroup {
  id: string;
  name: string;
  createdAt: string;
  parentIds: string[];
  childIds: string[];
  subscriptionPlan: 'FREE' | 'FAMILY_PRO' | 'PREMIUM';
  securityPin: string;
}

export enum DeviceConnectionState {
  DISCONNECTED = 'DISCONNECTED',
  PAIRING = 'PAIRING',
  CODE_GENERATED = 'CODE_GENERATED',
  WAITING_FOR_APPROVAL = 'WAITING_FOR_APPROVAL',
  APPROVED = 'APPROVED',
  CONNECTED = 'CONNECTED',
  REJECTED = 'REJECTED',
  OFFLINE = 'OFFLINE',
  REVOKED = 'REVOKED',
  ERROR = 'ERROR',
}

export interface DevicePairingSession {
  pairingCode: string;
  familyId: string;
  childId?: string;
  childName?: string;
  expiresAt: number;
  expiresInSeconds?: number;
  qrPayload: string;
  status: DeviceConnectionState | 'PENDING' | 'PAIRED' | 'EXPIRED';
  detectedDevice?: {
    deviceId: string;
    deviceName: string;
    deviceType: 'ANDROID' | 'IOS' | 'WINDOWS' | 'MACOS' | 'TABLET';
    model: string;
    platform: string;
    ipAddress?: string;
  };
  errorMessage?: string;
}

export interface ScreenTimeHistoryRecord {
  date: string;
  dayName: string;
  gamingMinutes: number;
  learningMinutes: number;
  screenTimeMinutes: number;
  activityMinutes: number;
  wellbeingScore: number;
}

export interface ParentChallenge {
  id: string;
  childId: string;
  title: string;
  description: string;
  category: 'READING' | 'MATH' | 'HOUSEWORK' | 'FITNESS' | 'CREATIVITY';
  rewardXP: number;
  rewardType?: string;
  completed: boolean;
  dueDate: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  details: string;
  severity: 'INFO' | 'WARNING' | 'CRITICAL';
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'WARNING' | 'SUCCESS' | 'INFO' | 'SOS';
  timestamp: string;
  read: boolean;
}

export interface AppActivityLog {
  id: string;
  childId: string;
  appName: string;
  packageName: string;
  action: 'INSTALLED' | 'UNINSTALLED' | 'BLOCKED_ATTEMPT' | 'UPDATED';
  category?: string;
  icon?: string;
  timestamp: string;
  details?: string;
}

export interface SmsLog {
  id: string;
  childId: string;
  senderOrRecipient: string;
  contactName?: string;
  direction: 'INCOMING' | 'OUTGOING';
  messageText: string;
  timestamp: string;
  isSuspicious: boolean;
  suspiciousReason?: string;
  readByParent: boolean;
}

export interface CallLog {
  id: string;
  childId: string;
  contactNameOrNumber: string;
  direction: 'INCOMING' | 'OUTGOING' | 'MISSED';
  durationSeconds: number;
  timestamp: string;
  isUnknownNumber: boolean;
}

// ==========================================================
// OPENCODE BACKEND CORE DATA MODELS & API CONTRACTS
// ==========================================================

export type Parent = ParentProfile;
export type Family = FamilyGroup;
export type Child = ChildProfile;
export type Device = PairedDevice;
export type PairingCode = DevicePairingSession;
export type GamingRule = GamingRules;
export type ScreenTimeRecord = ScreenTimeHistoryRecord;
export type Challenge = ParentChallenge;
export type Notification = NotificationItem;

export interface LearningRecord {
  id: string;
  childId: string;
  subjectId: string;
  subjectTitle: string;
  lessonId: string;
  lessonTitle: string;
  durationMinutes: number;
  xpEarned: number;
  completedAt: string;
  quizScore?: number;
}

export interface Schedule {
  id: string;
  familyId: string;
  childId: string;
  name: string;
  mode: OperatingMode;
  daysOfWeek: number[]; // 0 = Sunday, 1 = Monday, ...
  startTime: string;    // "08:30"
  endTime: string;      // "13:30"
  isActive: boolean;
  blockGaming: boolean;
  allowedApps?: string[];
}

export interface AIConversation {
  id: string;
  userId: string;
  targetRole: 'CHILD_MENTOR' | 'PARENT_ASSISTANT' | 'STARTUP_COACH' | 'QUIZ_TUTOR';
  messages: Array<{
    id: string;
    sender: 'user' | 'assistant' | 'system';
    text: string;
    timestamp: string;
    suggestions?: string[];
  }>;
  createdAt: string;
  updatedAt: string;
}

export interface DevicePolicy {
  id: string;
  deviceId: string;
  childId: string;
  operatingMode: OperatingMode;
  appLimits: Array<{
    packageName: string;
    appName: string;
    dailyLimitMinutes: number;
    isBlocked: boolean;
  }>;
  cameraPolicy: 'ALLOWED' | 'RESTRICTED' | 'PROMPT';
  webFilterLevel: 'STRICT' | 'MODERATE' | 'OFF';
  screenLockActive: boolean;
  lastPolicySync: string;
  pendingSync: boolean;
}

// Generic API Response Contract
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
  timestamp?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}

export interface DigitalBalanceMetrics {
  score: number; // 0 - 100
  status: 'EXCELLENT' | 'GOOD' | 'NEEDS_ATTENTION' | 'HIGH_RISK';
  gamingMinutes: number;
  learningMinutes: number;
  breakMinutes: number;
  sleepAdherencePercent: number;
  consecutiveScreenMinutes: number;
  bonusEarnedMinutes: number;
}

export interface SkillTreeItem {
  id: string;
  title: string;
  category: 'PROGRAMMING' | 'MATH' | 'ENGLISH' | 'SCIENCE' | 'READING' | 'CREATIVITY' | 'COMMUNICATION' | 'ENTREPRENEURSHIP' | 'AI' | 'CRITICAL_THINKING';
  level: number;
  currentXP: number;
  nextLevelXP: number;
  icon: string;
  description: string;
  unlocked: boolean;
}

export interface FutureSelfProfile {
  careerGoal: string; // e.g. "Dasturchi & AI Muhandis"
  targetYear: string; // e.g. "2028-yil"
  weeklyEduHours: number;
  weeklySkillXP: number;
  milestones: Array<{
    title: string;
    achieved: boolean;
  }>;
}

export interface FamilyDigitalAgreement {
  id: string;
  familyId: string;
  childId: string;
  dailyGamingMinutes: number;
  studyHoursText: string;
  sleepStart: string;
  deviceFreeTimeText: string;
  parentSigned: boolean;
  childSigned: boolean;
  signedAt?: string;
  rulesList: string[];
}

export interface PrivacyLedgerItem {
  id: string;
  sourceName: string;
  purpose: string;
  parentCanAccess: boolean;
  childCanAccess: boolean;
  isPrivateContentHidden: boolean;
  retentionPeriod: string;
  status: 'ACTIVE_TRANSPARENT' | 'OPTIONAL_CONSENT' | 'STRICTLY_BLOCKED';
}

export interface DeviceHealthDetails {
  id: string;
  name: string;
  type: string;
  batteryLevel: number;
  status: 'ONLINE' | 'OFFLINE';
  lastSyncText: string;
  appVersion: string;
  osVersion: string;
  permissionsOk: boolean;
}

export type AppEventType = 'APP_INSTALLED' | 'APP_REMOVED' | 'APP_REINSTALLED' | 'APP_UPDATED' | 'APP_OPENED' | 'APP_CLOSED' | 'USAGE_SESSION';
export type AppRiskLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'REVIEW';
export type AppCategoryType = 'EDUCATION' | 'PROGRAMMING' | 'PRODUCTIVITY' | 'CREATIVITY' | 'COMMUNICATION' | 'SOCIAL' | 'GAME' | 'ENTERTAINMENT' | 'UTILITY' | 'UNKNOWN';

export interface AppEventRecord {
  id: string;
  childId: string;
  appName: string;
  appIcon?: string;
  category: AppCategoryType;
  packageName: string;
  eventType: AppEventType;
  timestamp: string;
  source: string;
  riskLevel: AppRiskLevel;
  aiClassification: string;
  status: 'INSTALLED' | 'NEW' | 'REMOVED' | 'REINSTALLED' | 'UNKNOWN';
}

export interface DeviceHealthSummary {
  deviceId: string;
  deviceName: string;
  platform: 'ANDROID' | 'IOS' | 'MACOS' | 'WINDOWS';
  batteryPercent: number;
  isCharging: boolean;
  networkStatus: 'CONNECTED' | 'DISCONNECTED' | 'WIFI_5G' | 'MOBILE_4G';
  isOnline: boolean;
  lastSync: string;
  storageHealthPercent: number;
  agentStatus: 'ACTIVE' | 'BACKGROUND_RUNNING' | 'SLEEPING';
  appsInstalledToday: number;
  appsRemovedToday: number;
}

export interface AuthorizedDevice {
  deviceId: string;
  userId: string;
  familyId: string;
  childId: string;
  childName?: string;
  deviceName: string;
  deviceType: 'ANDROID' | 'IOS' | 'WINDOWS' | 'MACOS' | 'TABLET';
  platform: string;
  model: string;
  osVersion?: string;
  batteryLevel?: number;
  connectionState: DeviceConnectionState;
  authorizationStatus: 'AUTHORIZED' | 'UNAUTHORIZED' | 'REVOKED';
  approvalStatus: 'APPROVED' | 'PENDING' | 'REJECTED';
  pairingStatus: 'verified' | 'unverified' | 'expired';
  connectionStatus: 'connected' | 'disconnected' | 'offline';
  authorized: boolean;
  approvedByParent: boolean;
  permissionGranted: boolean;
  lastSeen: string;
  pairedAt?: string;
  isDemo?: boolean;
}

export interface DeviceAuthorizationRequest {
  requestId: string;
  deviceId: string;
  deviceName: string;
  platform: string;
  childId: string;
  childName: string;
  requestedAt: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  ipAddress?: string;
}

export interface AvailableDevice {
  deviceId: string;
  deviceName: string;
  deviceType: 'ANDROID' | 'IOS' | 'WINDOWS' | 'MACOS' | 'TABLET';
  platform: string;
  model: string;
  osVersion: string;
  batteryLevel: number;
  ipAddress?: string;
  signalStrength?: string;
  status: 'DISCOVERED' | 'PAIRING_READY' | 'ONLINE';
  recommendedChildId?: string;
  lastSeen?: string;
}


