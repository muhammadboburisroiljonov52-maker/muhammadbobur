/**
 * /api/children API Client
 */

import { isDemoMode } from '../../config';
import { httpClient } from './client';
import { ChildProfile, OperatingMode, ApiResponse } from '../../types';
import { INITIAL_CHILDREN } from '../../data/mockData';

export const childrenApi = {
  async getChildren(familyId: string = 'fam_1'): Promise<{ success: boolean; children: ChildProfile[] }> {
    if (isDemoMode()) {
      await new Promise((r) => setTimeout(r, 150));
      const saved = typeof window !== 'undefined' ? localStorage.getItem('yosh_avlod_children') : null;
      let children = INITIAL_CHILDREN;
      if (saved) {
        try {
          children = JSON.parse(saved);
        } catch {}
      }
      return { success: true, children };
    }

    return httpClient('/api/children', { params: { familyId } });
  },

  async getChildById(childId: string): Promise<{ success: boolean; child?: ChildProfile }> {
    if (isDemoMode()) {
      await new Promise((r) => setTimeout(r, 100));
      const res = await this.getChildren();
      const child = res.children.find((c) => c.id === childId) || res.children[0];
      return { success: true, child };
    }

    return httpClient(`/api/children/${childId}`);
  },

  async createChild(payload: {
    name: string;
    age: number;
    grade: number;
    avatar?: string;
    interests?: string[];
    familyId?: string;
  }): Promise<{ success: boolean; child: ChildProfile; message: string }> {
    if (isDemoMode()) {
      await new Promise((r) => setTimeout(r, 200));
      const newChild: ChildProfile = {
        id: `child_${Date.now()}`,
        userId: `u_child_${Date.now()}`,
        name: payload.name,
        age: payload.age,
        grade: payload.grade,
        avatar: payload.avatar || '👦',
        familyId: payload.familyId || 'fam_1',
        currentLevel: 1,
        levelTitle: 'Boshlang‘ich Sayyoh',
        currentXP: 100,
        nextLevelXP: 500,
        streakDays: 1,
        lastActive: 'Hozirgina qo‘shildi',
        interests: payload.interests || ['Ta’lim', 'Dasturlash'],
        activeMode: 'NORMAL',
        pairedDevicesCount: 0,
        todayStats: {
          gamingMinutes: 0,
          screenTimeMinutes: 0,
          learningMinutes: 0,
          activityMinutes: 0,
        },
      };

      const saved = typeof window !== 'undefined' ? localStorage.getItem('yosh_avlod_children') : null;
      let list = INITIAL_CHILDREN;
      if (saved) {
        try { list = JSON.parse(saved); } catch {}
      }
      list = [...list, newChild];
      if (typeof window !== 'undefined') {
        localStorage.setItem('yosh_avlod_children', JSON.stringify(list));
      }

      return { success: true, child: newChild, message: 'Farzand muvaffaqiyatli qo‘shildi' };
    }

    return httpClient('/api/children', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  async updateChild(childId: string, updates: Partial<ChildProfile>): Promise<{ success: boolean; child: ChildProfile }> {
    if (isDemoMode()) {
      await new Promise((r) => setTimeout(r, 150));
      const saved = typeof window !== 'undefined' ? localStorage.getItem('yosh_avlod_children') : null;
      let list = INITIAL_CHILDREN;
      if (saved) {
        try { list = JSON.parse(saved); } catch {}
      }
      let updatedChild: ChildProfile = list[0];
      list = list.map((c) => {
        if (c.id === childId) {
          updatedChild = { ...c, ...updates };
          return updatedChild;
        }
        return c;
      });
      if (typeof window !== 'undefined') {
        localStorage.setItem('yosh_avlod_children', JSON.stringify(list));
      }
      return { success: true, child: updatedChild };
    }

    return httpClient(`/api/children/${childId}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  },

  async deleteChild(childId: string): Promise<ApiResponse> {
    if (isDemoMode()) {
      await new Promise((r) => setTimeout(r, 150));
      const saved = typeof window !== 'undefined' ? localStorage.getItem('yosh_avlod_children') : null;
      if (saved) {
        try {
          let list: ChildProfile[] = JSON.parse(saved);
          list = list.filter((c) => c.id !== childId);
          localStorage.setItem('yosh_avlod_children', JSON.stringify(list));
        } catch {}
      }
      return { success: true, message: 'Farzand profili o‘chirildi' };
    }

    return httpClient(`/api/children/${childId}`, {
      method: 'DELETE',
    });
  },

  async setOperatingMode(childId: string, mode: OperatingMode): Promise<ApiResponse> {
    if (isDemoMode()) {
      await this.updateChild(childId, { activeMode: mode });
      return { success: true, message: `Rejim o‘zgartirildi: ${mode}` };
    }

    return httpClient(`/api/children/${childId}/mode`, {
      method: 'POST',
      body: JSON.stringify({ mode }),
    });
  },
};
