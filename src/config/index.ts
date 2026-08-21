/**
 * YOSH AVLOD v15.0 — Configuration & Environment Management
 * Supports dynamic runtime switching between DEMO_MODE and Real OpenCode Backend.
 */

export interface AppConfig {
  appName: string;
  version: string;
  apiBaseUrl: string;
  isDemoMode: boolean;
  requestTimeoutMs: number;
}

// Check localStorage first for interactive toggling, fall back to build-time Vite env variable
const getStoredDemoMode = (): boolean => {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('yosh_avlod_demo_mode');
    if (stored !== null) {
      return stored === 'true';
    }
  }
  // Default to demo mode if Vite env is not explicitly false
  const envDemo = (import.meta as any).env?.VITE_DEMO_MODE;
  if (envDemo !== undefined) {
    return envDemo === 'true' || envDemo === true;
  }
  return true;
};

export const config: AppConfig = {
  appName: 'YOSH AVLOD',
  version: '15.0.0',
  apiBaseUrl: (import.meta as any).env?.VITE_API_BASE_URL || '',
  isDemoMode: getStoredDemoMode(),
  requestTimeoutMs: 15000,
};

export const setDemoMode = (enabled: boolean): void => {
  config.isDemoMode = enabled;
  if (typeof window !== 'undefined') {
    localStorage.setItem('yosh_avlod_demo_mode', String(enabled));
  }
};

export const isDemoMode = (): boolean => {
  return config.isDemoMode;
};
