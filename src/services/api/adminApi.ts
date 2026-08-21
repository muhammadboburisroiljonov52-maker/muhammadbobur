import { httpClient } from './client';

export interface AdminUser {
  id: string;
  name: string;
  role: 'PARENT' | 'CHILD' | 'ADMIN';
  email: string;
  status: 'ACTIVE' | 'WARNING' | 'BLOCKED';
  joinedAt: string;
}

export interface AdminStats {
  totalFamilies: number;
  totalSavedHours: number;
  totalLessons: number;
  totalAiSessions: number;
}

export const adminApi = {
  async getStats() {
    return httpClient.get<{ success: boolean; data: AdminStats }>('/api/admin/stats');
  },
  async getUsers() {
    return httpClient.get<{ success: boolean; data: AdminUser[] }>('/api/admin/users');
  },
  async updateUserStatus(userId: string, status: AdminUser['status']) {
    return httpClient.put<{ success: boolean; data: AdminUser }>(`/api/admin/users/${userId}/status`, { status });
  }
};
