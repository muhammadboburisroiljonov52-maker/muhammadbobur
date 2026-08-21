import { isDemoMode } from '../../config';
import { httpClient } from './client';
import { ApiResponse } from '../../types';

export type AppCategory = 'GAMES' | 'SOCIAL' | 'VIDEO' | 'EDUCATION' | 'BROWSER' | 'COMMUNICATION' | 'ENTERTAINMENT';
export type AppStatus = 'ALLOWED' | 'RESTRICTED' | 'BLOCKED';

export interface ControlledApp {
  id: string;
  name: string;
  packageName: string;
  category: AppCategory;
  status: AppStatus;
  dailyLimitMinutes: number;
  todayUsedMinutes: number;
  icon: string;
  scheduleActive: boolean;
}

const DEFAULT_APPS: ControlledApp[] = [
  {
    id: 'app_yosh_avlod',
    name: 'Yosh Avlod (Ta’lim & AI)',
    packageName: 'uz.yoshavlod.app',
    category: 'EDUCATION',
    status: 'ALLOWED',
    dailyLimitMinutes: 0, // 0 = unlimited
    todayUsedMinutes: 55,
    icon: '🚀',
    scheduleActive: false,
  },
  {
    id: 'app_pubg',
    name: 'PUBG Mobile',
    packageName: 'com.tencent.ig',
    category: 'GAMES',
    status: 'RESTRICTED',
    dailyLimitMinutes: 30,
    todayUsedMinutes: 28,
    icon: '🎮',
    scheduleActive: true,
  },
  {
    id: 'app_brawl_stars',
    name: 'Brawl Stars',
    packageName: 'com.supercell.brawlstars',
    category: 'GAMES',
    status: 'RESTRICTED',
    dailyLimitMinutes: 20,
    todayUsedMinutes: 15,
    icon: '👾',
    scheduleActive: true,
  },
  {
    id: 'app_roblox',
    name: 'Roblox',
    packageName: 'com.roblox.client',
    category: 'GAMES',
    status: 'RESTRICTED',
    dailyLimitMinutes: 30,
    todayUsedMinutes: 5,
    icon: '🕹️',
    scheduleActive: true,
  },
  {
    id: 'app_youtube',
    name: 'YouTube Kids / Video',
    packageName: 'com.google.android.youtube',
    category: 'VIDEO',
    status: 'RESTRICTED',
    dailyLimitMinutes: 45,
    todayUsedMinutes: 32,
    icon: '📺',
    scheduleActive: true,
  },
  {
    id: 'app_tiktok',
    name: 'TikTok',
    packageName: 'com.zhiliaoapp.musically',
    category: 'SOCIAL',
    status: 'BLOCKED',
    dailyLimitMinutes: 0,
    todayUsedMinutes: 0,
    icon: '📱',
    scheduleActive: false,
  },
  {
    id: 'app_instagram',
    name: 'Instagram',
    packageName: 'com.instagram.android',
    category: 'SOCIAL',
    status: 'RESTRICTED',
    dailyLimitMinutes: 15,
    todayUsedMinutes: 10,
    icon: '📸',
    scheduleActive: true,
  },
  {
    id: 'app_telegram',
    name: 'Telegram Messenger',
    packageName: 'org.telegram.messenger',
    category: 'COMMUNICATION',
    status: 'ALLOWED',
    dailyLimitMinutes: 60,
    todayUsedMinutes: 20,
    icon: '✈️',
    scheduleActive: false,
  },
  {
    id: 'app_duolingo',
    name: 'Duolingo English',
    packageName: 'com.duolingo',
    category: 'EDUCATION',
    status: 'ALLOWED',
    dailyLimitMinutes: 0,
    todayUsedMinutes: 25,
    icon: '🦉',
    scheduleActive: false,
  },
  {
    id: 'app_khan',
    name: 'Khan Academy',
    packageName: 'org.khanacademy.android',
    category: 'EDUCATION',
    status: 'ALLOWED',
    dailyLimitMinutes: 0,
    todayUsedMinutes: 20,
    icon: '📐',
    scheduleActive: false,
  },
  {
    id: 'app_chrome',
    name: 'Chrome Brauzer',
    packageName: 'com.android.chrome',
    category: 'BROWSER',
    status: 'RESTRICTED',
    dailyLimitMinutes: 45,
    todayUsedMinutes: 18,
    icon: '🌐',
    scheduleActive: true,
  },
];

const LOCAL_STORAGE_KEY = 'yosh_avlod_controlled_apps';

const getStoredApps = (): ControlledApp[] => {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    return raw ? JSON.parse(raw) : DEFAULT_APPS;
  } catch {
    return DEFAULT_APPS;
  }
};

const saveStoredApps = (apps: ControlledApp[]) => {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(apps));
  } catch {
    // Ignore in read-only env
  }
};

export const appsApi = {
  async getApps(childId?: string): Promise<ApiResponse<ControlledApp[]>> {
    if (isDemoMode()) {
      return { success: true, data: getStoredApps() };
    }
    return httpClient.get<ApiResponse<ControlledApp[]>>(`/api/apps${childId ? `?childId=${childId}` : ''}`);
  },

  async updateAppStatus(appId: string, status: AppStatus): Promise<ApiResponse<ControlledApp>> {
    if (isDemoMode()) {
      const apps = getStoredApps();
      const idx = apps.findIndex((a) => a.id === appId);
      if (idx !== -1) {
        apps[idx].status = status;
        saveStoredApps(apps);
        return { success: true, data: apps[idx] };
      }
      return { success: false, message: 'Ilova topilmadi' };
    }
    return httpClient.put<ApiResponse<ControlledApp>>(`/api/apps/${appId}/status`, { status });
  },

  async updateAppLimit(appId: string, dailyLimitMinutes: number): Promise<ApiResponse<ControlledApp>> {
    if (isDemoMode()) {
      const apps = getStoredApps();
      const idx = apps.findIndex((a) => a.id === appId);
      if (idx !== -1) {
        apps[idx].dailyLimitMinutes = dailyLimitMinutes;
        saveStoredApps(apps);
        return { success: true, data: apps[idx] };
      }
      return { success: false, message: 'Ilova topilmadi' };
    }
    return httpClient.put<ApiResponse<ControlledApp>>(`/api/apps/${appId}/limit`, { dailyLimitMinutes });
  },

  async addApp(app: Omit<ControlledApp, 'id' | 'todayUsedMinutes'>): Promise<ApiResponse<ControlledApp>> {
    if (isDemoMode()) {
      const apps = getStoredApps();
      const newApp: ControlledApp = {
        ...app,
        id: `app_${Date.now()}`,
        todayUsedMinutes: 0,
      };
      apps.push(newApp);
      saveStoredApps(apps);
      return { success: true, data: newApp };
    }
    return httpClient.post<ApiResponse<ControlledApp>>('/api/apps', app);
  },

  async deleteApp(appId: string): Promise<ApiResponse<{ deletedId: string }>> {
    if (isDemoMode()) {
      const apps = getStoredApps().filter((a) => a.id !== appId);
      saveStoredApps(apps);
      return { success: true, data: { deletedId: appId } };
    }
    return httpClient.delete<ApiResponse<{ deletedId: string }>>(`/api/apps/${appId}`);
  },
};
