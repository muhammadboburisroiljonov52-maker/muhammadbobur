/**
 * /api/auth API Client
 */

import { isDemoMode } from '../../config';
import { httpClient } from './client';
import { User, AdminUser, ApiResponse } from '../../types';
import { INITIAL_USERS } from '../../data/mockData';

export interface LoginCredentials {
  emailOrPhone: string;
  password: string;
}

export interface RegisterPayload {
  fullName: string;
  email: string;
  phone?: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  token: string;
  user: User;
  message?: string;
}

export const authApi = {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    if (isDemoMode()) {
      // Typed Mock Adapter for Demo Mode
      await new Promise((r) => setTimeout(r, 250));
      const found = INITIAL_USERS.find(
        (u) => u.email.toLowerCase() === credentials.emailOrPhone.toLowerCase() || u.role === 'PARENT'
      ) || INITIAL_USERS[0];

      return {
        success: true,
        token: `demo_jwt_parent_${Date.now()}`,
        user: found,
        message: 'Muvaffaqiyatli tizimga kirildi (Demo Rejim)',
      };
    }

    return httpClient<AuthResponse>('/api/auth/parent/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  },

  async register(payload: RegisterPayload): Promise<AuthResponse> {
    if (isDemoMode()) {
      await new Promise((r) => setTimeout(r, 300));
      const newUser: User = {
        id: `user_parent_${Date.now()}`,
        email: payload.email,
        fullName: payload.fullName,
        role: 'PARENT',
        familyId: `fam_${Date.now()}`,
        createdAt: new Date().toISOString(),
      };
      return {
        success: true,
        token: `demo_jwt_new_${Date.now()}`,
        user: newUser,
        message: 'Ro‘yxatdan muvaffaqiyatli o‘tdingiz!',
      };
    }

    return httpClient<AuthResponse>('/api/auth/parent/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  async adminLogin(payload: { email: string; password: string; twoFactorCode?: string }): Promise<{
    success: boolean;
    token: string;
    user: AdminUser;
  }> {
    if (isDemoMode()) {
      await new Promise((r) => setTimeout(r, 200));
      return {
        success: true,
        token: `demo_admin_jwt_${Date.now()}`,
        user: {
          id: 'admin_super_1',
          email: payload.email || 'admin@yoshavlod.uz',
          fullName: 'Bosh Nazoratchi (Admin)',
          role: 'SUPER_ADMIN',
          twoFactorEnabled: true,
          lastLogin: new Date().toISOString(),
          permissions: ['ALL_PERMISSIONS'],
        },
      };
    }

    return httpClient('/api/auth/admin/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  async changePassword(payload: { currentPassword: string; newPassword: string; confirmPassword: string }): Promise<ApiResponse> {
    if (isDemoMode()) {
      await new Promise((r) => setTimeout(r, 200));
      return { success: true, message: 'Parol muvaffaqiyatli yangilandi (Demo Rejimi).' };
    }

    return httpClient<ApiResponse>('/api/auth/parent/password-change', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  async logout(): Promise<ApiResponse> {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('yosh_avlod_token');
    }
    return { success: true, message: 'Tizimdan chiqildi' };
  },
};
