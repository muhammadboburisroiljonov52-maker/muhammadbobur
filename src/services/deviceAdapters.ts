export type PlatformType = 'ANDROID' | 'IOS' | 'WINDOWS' | 'MACOS' | 'LINUX';

export interface CapabilityStatus {
  capability: string;
  supported: boolean;
  permissionGranted: boolean;
  status: 'ACTIVE' | 'UNAVAILABLE' | 'RESTRICTED' | 'PERMISSION_REQUIRED';
  lastUpdated: string;
}

export interface DeviceAdapter {
  platform: PlatformType;
  getInstalledApps(): Promise<any[]>;
  getAppUsage(appId: string): Promise<{ usageMinutes: number; dailyAverage: number }>;
  getInstallationEvents(): Promise<any[]>;
  getRemovalEvents(): Promise<any[]>;
  getDeviceStatus(): Promise<{ battery: number; isCharging: boolean; network: string; online: boolean }>;
  getLocation(): Promise<{ lat: number; lng: number; accuracy: number; timestamp: string } | 'CAPABILITY_UNAVAILABLE'>;
  getCapabilityMatrix(): CapabilityStatus[];
}

export class AndroidDeviceAdapter implements DeviceAdapter {
  platform: PlatformType = 'ANDROID';

  async getInstalledApps() {
    return [
      { name: 'Minecraft', packageName: 'com.mojang.minecraftedu', category: 'GAMES', installedAt: '2026-08-18 14:32', source: 'Google Play Store', status: 'ALLOWED' },
      { name: 'Python Learning Pro', packageName: 'com.yoshavlod.python', category: 'EDUCATION', installedAt: '2026-08-19 09:12', source: 'Google Play Store', status: 'ALLOWED' },
      { name: 'YouTube Kids', packageName: 'com.google.android.youtube', category: 'VIDEO', installedAt: '2026-08-10 11:00', source: 'Google Play Store', status: 'RESTRICTED' }
    ];
  }

  async getAppUsage(appId: string) {
    return { usageMinutes: 38, dailyAverage: 45 };
  }

  async getInstallationEvents() {
    return [
      { id: 'ev_1', appName: 'Minecraft', category: 'GAME', installedAt: 'Bugun 14:32', device: 'Android', source: 'Google Play', policy: 'Allowed' },
      { id: 'ev_2', appName: 'Python Learning Pro', category: 'EDUCATION', installedAt: 'Bugun 09:12', device: 'Android', source: 'Google Play', policy: 'Allowed' }
    ];
  }

  async getRemovalEvents() {
    return [
      { id: 'rem_1', appName: 'Old Game XYZ', category: 'GAME', removedAt: 'Kecha 18:03', device: 'Android', previousUsage: '12 min', reason: 'User Uninstall' }
    ];
  }

  async getDeviceStatus() {
    return { battery: 74, isCharging: false, network: 'WIFI_5G', online: true };
  }

  async getLocation() {
    return { lat: 41.3111, lng: 69.2401, accuracy: 5, timestamp: 'Hozirgina' };
  }

  getCapabilityMatrix(): CapabilityStatus[] {
    return [
      { capability: 'App Usage', supported: true, permissionGranted: true, status: 'ACTIVE', lastUpdated: 'Hozirgina' },
      { capability: 'Location (GPS)', supported: true, permissionGranted: true, status: 'ACTIVE', lastUpdated: '2 min oldin' },
      { capability: 'Screen Time', supported: true, permissionGranted: true, status: 'ACTIVE', lastUpdated: 'Hozirgina' },
      { capability: 'App Install Events', supported: true, permissionGranted: true, status: 'ACTIVE', lastUpdated: 'Hozirgina' },
      { capability: 'Device Status', supported: true, permissionGranted: true, status: 'ACTIVE', lastUpdated: 'Hozirgina' },
      { capability: 'Notifications', supported: true, permissionGranted: true, status: 'ACTIVE', lastUpdated: 'Hozirgina' },
      { capability: 'Remote Restrictions', supported: true, permissionGranted: true, status: 'ACTIVE', lastUpdated: 'Hozirgina' }
    ];
  }
}

export class IOSDeviceAdapter implements DeviceAdapter {
  platform: PlatformType = 'IOS';

  async getInstalledApps() { return []; }
  async getAppUsage() { return { usageMinutes: 0, dailyAverage: 0 }; }
  async getInstallationEvents() { return []; }
  async getRemovalEvents() { return []; }
  async getDeviceStatus() { return { battery: 85, isCharging: true, network: 'WIFI', online: true }; }
  async getLocation() { return 'CAPABILITY_UNAVAILABLE' as const; }

  getCapabilityMatrix(): CapabilityStatus[] {
    return [
      { capability: 'App Usage', supported: true, permissionGranted: false, status: 'PERMISSION_REQUIRED', lastUpdated: '1 soat oldin' },
      { capability: 'Location (GPS)', supported: true, permissionGranted: true, status: 'ACTIVE', lastUpdated: '5 min oldin' },
      { capability: 'Screen Time', supported: true, permissionGranted: true, status: 'ACTIVE', lastUpdated: 'Hozirgina' },
      { capability: 'App Install Events', supported: false, permissionGranted: false, status: 'UNAVAILABLE', lastUpdated: 'N/A' },
      { capability: 'Device Status', supported: true, permissionGranted: true, status: 'ACTIVE', lastUpdated: 'Hozirgina' }
    ];
  }
}

export class WindowsDeviceAdapter implements DeviceAdapter {
  platform: PlatformType = 'WINDOWS';

  async getInstalledApps() { return []; }
  async getAppUsage() { return { usageMinutes: 0, dailyAverage: 0 }; }
  async getInstallationEvents() { return []; }
  async getRemovalEvents() { return []; }
  async getDeviceStatus() { return { battery: 100, isCharging: true, network: 'ETHERNET', online: true }; }
  async getLocation() { return 'CAPABILITY_UNAVAILABLE' as const; }

  getCapabilityMatrix(): CapabilityStatus[] {
    return [
      { capability: 'App Usage', supported: true, permissionGranted: true, status: 'ACTIVE', lastUpdated: 'Hozirgina' },
      { capability: 'Location (GPS)', supported: false, permissionGranted: false, status: 'UNAVAILABLE', lastUpdated: 'N/A' },
      { capability: 'Screen Time', supported: true, permissionGranted: true, status: 'ACTIVE', lastUpdated: 'Hozirgina' }
    ];
  }
}

export class MacOSDeviceAdapter implements DeviceAdapter {
  platform: PlatformType = 'MACOS';
  async getInstalledApps() { return []; }
  async getAppUsage() { return { usageMinutes: 0, dailyAverage: 0 }; }
  async getInstallationEvents() { return []; }
  async getRemovalEvents() { return []; }
  async getDeviceStatus() { return { battery: 90, isCharging: false, network: 'WIFI', online: true }; }
  async getLocation() { return 'CAPABILITY_UNAVAILABLE' as const; }
  getCapabilityMatrix(): CapabilityStatus[] { return []; }
}

export class LinuxDeviceAdapter implements DeviceAdapter {
  platform: PlatformType = 'LINUX';
  async getInstalledApps() { return []; }
  async getAppUsage() { return { usageMinutes: 0, dailyAverage: 0 }; }
  async getInstallationEvents() { return []; }
  async getRemovalEvents() { return []; }
  async getDeviceStatus() { return { battery: 100, isCharging: true, network: 'ETHERNET', online: true }; }
  async getLocation() { return 'CAPABILITY_UNAVAILABLE' as const; }
  getCapabilityMatrix(): CapabilityStatus[] { return []; }
}

export const getDeviceAdapter = (platform: PlatformType): DeviceAdapter => {
  switch (platform) {
    case 'IOS': return new IOSDeviceAdapter();
    case 'WINDOWS': return new WindowsDeviceAdapter();
    case 'MACOS': return new MacOSDeviceAdapter();
    case 'LINUX': return new LinuxDeviceAdapter();
    case 'ANDROID':
    default:
      return new AndroidDeviceAdapter();
  }
};
