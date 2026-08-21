/**
 * /api/pairing API Client
 */

import { isDemoMode } from '../../config';
import { httpClient } from './client';
import { DevicePairingSession, PairedDevice, ApiResponse } from '../../types';

export interface GeneratePairingResponse {
  success: boolean;
  pairingCode: string;
  formattedCode: string;
  expiresAt: number;
  expiresInSeconds: number;
  familyId: string;
  childId: string;
  qrPayload: string;
  message: string;
}

export interface VerifyPairingPayload {
  code: string;
  deviceName?: string;
  deviceModel?: string;
  platform?: string;
  childId?: string;
}

export interface VerifyPairingResponse {
  success: boolean;
  familyId: string;
  familyName: string;
  childId: string;
  childName: string;
  device: PairedDevice;
  pairedAt: string;
  message: string;
}

export const pairingApi = {
  async generatePairingCode(payload: { familyId?: string; childId?: string } = {}): Promise<GeneratePairingResponse> {
    if (isDemoMode()) {
      await new Promise((r) => setTimeout(r, 200));
      const codeNumber = Math.floor(100000 + Math.random() * 900000).toString();
      const expiresAt = Date.now() + 10 * 60 * 1000;
      return {
        success: true,
        pairingCode: codeNumber,
        formattedCode: `YA-${codeNumber.slice(0, 3)}-${codeNumber.slice(3)}`,
        expiresAt,
        expiresInSeconds: 600,
        familyId: payload.familyId || 'fam_1',
        childId: payload.childId || 'child_1',
        qrPayload: `yoshavlod://pair?code=${codeNumber}&family=${payload.familyId || 'fam_1'}&child=${payload.childId || 'child_1'}`,
        message: 'Ulash kodi yaratildi. Kod 10 daqiqa davomida amal qiladi.',
      };
    }

    return httpClient<GeneratePairingResponse>('/api/pairing/generate', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  async verifyPairingCode(payload: VerifyPairingPayload): Promise<VerifyPairingResponse> {
    if (isDemoMode()) {
      await new Promise((r) => setTimeout(r, 300));
      const newDev: PairedDevice = {
        id: `dev_${Date.now()}`,
        childId: payload.childId || 'child_1',
        name: payload.deviceName || 'Yangi Mobil Qurilma',
        deviceType: (payload.platform || '').toLowerCase().includes('mac')
          ? 'MACOS'
          : (payload.platform || '').toLowerCase().includes('win')
          ? 'WINDOWS'
          : (payload.platform || '').toLowerCase().includes('ios')
          ? 'IOS'
          : 'ANDROID',
        model: payload.deviceModel || 'Mobile Device v15.0',
        osVersion: 'Android 14 / MDM 15.0',
        pairedAt: new Date().toISOString().split('T')[0],
        lastSync: 'Hozir',
        status: 'ONLINE',
        batteryLevel: 94,
        nativeIntegrationType: 'ANDROID_ACCESSIBILITY_MDM',
        activeApp: 'Yosh Avlod App',
      };

      return {
        success: true,
        familyId: 'fam_1',
        familyName: 'Ismoilovlar Oilasi',
        childId: payload.childId || 'child_1',
        childName: 'Jasur Ismoilov',
        device: newDev,
        pairedAt: new Date().toISOString(),
        message: 'Parent bilan muvaffaqiyatli ulandi! Qurilma ota-ona nazoratiga bog‘landi.',
      };
    }

    return httpClient<VerifyPairingResponse>('/api/pairing/verify', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },
};
