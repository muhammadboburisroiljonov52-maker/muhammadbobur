/**
 * /api/devices API Client
 */

import { isDemoMode } from '../../config';
import { httpClient } from './client';
import { PairedDevice, ApiResponse } from '../../types';
import { INITIAL_DEVICES } from '../../data/mockData';

export const devicesApi = {
  async getDevices(params: { familyId?: string; childId?: string } = {}): Promise<{ success: boolean; devices: PairedDevice[] }> {
    if (isDemoMode()) {
      await new Promise((r) => setTimeout(r, 150));
      const saved = typeof window !== 'undefined' ? localStorage.getItem('yosh_avlod_devices') : null;
      let devices = INITIAL_DEVICES;
      if (saved) {
        try { devices = JSON.parse(saved); } catch {}
      }
      if (params.childId) {
        devices = devices.filter((d) => d.childId === params.childId);
      }
      return { success: true, devices };
    }

    return httpClient('/api/devices', { params: params as any });
  },

  async updateDevice(deviceId: string, updates: Partial<PairedDevice>): Promise<ApiResponse<PairedDevice>> {
    if (isDemoMode()) {
      await new Promise((r) => setTimeout(r, 150));
      const res = await this.getDevices();
      const dev = res.devices.find((d) => d.id === deviceId);
      if (dev) {
        Object.assign(dev, updates);
      }
      return { success: true, message: 'Qurilma yangilandi', data: dev };
    }

    return httpClient(`/api/devices/${deviceId}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  },

  async deleteDevice(deviceId: string): Promise<ApiResponse> {
    if (isDemoMode()) {
      await new Promise((r) => setTimeout(r, 150));
      const saved = typeof window !== 'undefined' ? localStorage.getItem('yosh_avlod_devices') : null;
      if (saved) {
        try {
          let list: PairedDevice[] = JSON.parse(saved);
          list = list.filter((d) => d.id !== deviceId);
          localStorage.setItem('yosh_avlod_devices', JSON.stringify(list));
        } catch {}
      }
      return { success: true, message: 'Qurilma o‘chirildi' };
    }

    return httpClient(`/api/devices/${deviceId}`, {
      method: 'DELETE',
    });
  },

  async sendDeviceCommand(deviceId: string, command: 'LOCK' | 'UNLOCK' | 'SYNC_POLICY' | 'PING'): Promise<ApiResponse> {
    if (isDemoMode()) {
      await new Promise((r) => setTimeout(r, 200));
      return {
        success: true,
        message: `Buyruq (${command}) qurilmaga yuborildi. Agent tasdiqlashi kutilmoqda.`,
      };
    }

    return httpClient(`/api/devices/${deviceId}/command`, {
      method: 'POST',
      body: JSON.stringify({ command }),
    });
  },
};
