/**
 * /api/security API Client
 */

import { isDemoMode } from '../../config';
import { httpClient } from './client';
import { ApiResponse } from '../../types';

export interface ActiveSession {
  id: string;
  device: string;
  location: string;
  lastActive: string;
  current: boolean;
}

export const securityApi = {
  async getActiveSessions(): Promise<{ success: boolean; sessions: ActiveSession[] }> {
    if (isDemoMode()) {
      await new Promise((r) => setTimeout(r, 100));
      return {
        success: true,
        sessions: [
          { id: 's1', device: 'Chrome / Windows 11', location: 'Toshkent, UZ', lastActive: 'Hozir faol', current: true },
          { id: 's2', device: 'Safari / iPhone 15 Pro', location: 'Toshkent, UZ', lastActive: '2 soat oldin', current: false },
        ],
      };
    }

    return httpClient('/api/security/sessions');
  },

  async toggle2FA(enabled: boolean): Promise<ApiResponse> {
    if (isDemoMode()) {
      await new Promise((r) => setTimeout(r, 150));
      return {
        success: true,
        message: enabled
          ? 'Ikki bosqichli autentifikatsiya (2FA) yoqildi'
          : 'Ikki bosqichli autentifikatsiya o‘chirildi',
      };
    }

    return httpClient('/api/security/2fa', {
      method: 'POST',
      body: JSON.stringify({ enabled }),
    });
  },

  async revokeSession(sessionId: string): Promise<ApiResponse> {
    if (isDemoMode()) {
      return { success: true, message: 'Sessiya tugatildi' };
    }

    return httpClient(`/api/security/sessions/${sessionId}`, {
      method: 'DELETE',
    });
  },
};
