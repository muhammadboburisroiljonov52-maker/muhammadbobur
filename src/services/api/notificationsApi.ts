/**
 * /api/notifications API Client
 */

import { isDemoMode } from '../../config';
import { httpClient } from './client';
import { NotificationItem, ApiResponse } from '../../types';
import { INITIAL_NOTIFICATIONS } from '../../data/mockData';

export const notificationsApi = {
  async getNotifications(): Promise<{ success: boolean; notifications: NotificationItem[] }> {
    if (isDemoMode()) {
      await new Promise((r) => setTimeout(r, 80));
      const saved = typeof window !== 'undefined' ? localStorage.getItem('yosh_avlod_notifications') : null;
      let notifications = INITIAL_NOTIFICATIONS;
      if (saved) {
        try { notifications = JSON.parse(saved); } catch {}
      }
      return { success: true, notifications };
    }

    return httpClient('/api/notifications');
  },

  async markAsRead(notificationId: string): Promise<ApiResponse> {
    if (isDemoMode()) {
      const saved = typeof window !== 'undefined' ? localStorage.getItem('yosh_avlod_notifications') : null;
      let list = INITIAL_NOTIFICATIONS;
      if (saved) {
        try { list = JSON.parse(saved); } catch {}
      }
      list = list.map((n) => (n.id === notificationId ? { ...n, read: true } : n));
      if (typeof window !== 'undefined') {
        localStorage.setItem('yosh_avlod_notifications', JSON.stringify(list));
      }
      return { success: true };
    }

    return httpClient(`/api/notifications/${notificationId}/read`, {
      method: 'POST',
    });
  },

  async clearAll(): Promise<ApiResponse> {
    if (isDemoMode()) {
      if (typeof window !== 'undefined') {
        localStorage.setItem('yosh_avlod_notifications', JSON.stringify([]));
      }
      return { success: true, message: 'Barcha bildirishnomalar tozalandi' };
    }

    return httpClient('/api/notifications/clear', {
      method: 'DELETE',
    });
  },
};
