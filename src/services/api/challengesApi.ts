/**
 * /api/challenges API Client
 */

import { isDemoMode } from '../../config';
import { httpClient } from './client';
import { ParentChallenge, ApiResponse } from '../../types';
import { INITIAL_PARENT_CHALLENGES } from '../../data/mockData';

export const challengesApi = {
  async getChallenges(params: { familyId?: string; childId?: string } = {}): Promise<{
    success: boolean;
    challenges: ParentChallenge[];
  }> {
    if (isDemoMode()) {
      await new Promise((r) => setTimeout(r, 120));
      const saved = typeof window !== 'undefined' ? localStorage.getItem('yosh_avlod_challenges') : null;
      let challenges = INITIAL_PARENT_CHALLENGES;
      if (saved) {
        try { challenges = JSON.parse(saved); } catch {}
      }
      if (params.childId) {
        challenges = challenges.filter((c) => c.childId === params.childId);
      }
      return { success: true, challenges };
    }

    return httpClient('/api/challenges', { params: params as any });
  },

  async createChallenge(payload: {
    childId: string;
    title: string;
    description: string;
    category: 'READING' | 'MATH' | 'HOUSEWORK' | 'FITNESS' | 'CREATIVITY';
    rewardXP: number;
    rewardType?: string;
    dueDate: string;
    familyId?: string;
  }): Promise<{ success: boolean; challenge: ParentChallenge }> {
    if (isDemoMode()) {
      await new Promise((r) => setTimeout(r, 150));
      const newCh: ParentChallenge = {
        id: `pch_${Date.now()}`,
        childId: payload.childId,
        title: payload.title,
        description: payload.description,
        category: payload.category,
        rewardXP: payload.rewardXP,
        rewardType: payload.rewardType || 'Bonus vaqt',
        completed: false,
        dueDate: payload.dueDate,
      };

      const saved = typeof window !== 'undefined' ? localStorage.getItem('yosh_avlod_challenges') : null;
      let list = INITIAL_PARENT_CHALLENGES;
      if (saved) {
        try { list = JSON.parse(saved); } catch {}
      }
      list = [newCh, ...list];
      if (typeof window !== 'undefined') {
        localStorage.setItem('yosh_avlod_challenges', JSON.stringify(list));
      }
      return { success: true, challenge: newCh };
    }

    return httpClient('/api/challenges', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  async updateChallengeStatus(challengeId: string, completed: boolean): Promise<ApiResponse<ParentChallenge>> {
    if (isDemoMode()) {
      await new Promise((r) => setTimeout(r, 100));
      const saved = typeof window !== 'undefined' ? localStorage.getItem('yosh_avlod_challenges') : null;
      let list = INITIAL_PARENT_CHALLENGES;
      if (saved) {
        try { list = JSON.parse(saved); } catch {}
      }
      let found: ParentChallenge | undefined;
      list = list.map((c) => {
        if (c.id === challengeId) {
          found = { ...c, completed };
          return found;
        }
        return c;
      });
      if (typeof window !== 'undefined') {
        localStorage.setItem('yosh_avlod_challenges', JSON.stringify(list));
      }
      return { success: true, data: found };
    }

    return httpClient(`/api/challenges/${challengeId}/status`, {
      method: 'POST',
      body: JSON.stringify({ completed }),
    });
  },

  async deleteChallenge(challengeId: string): Promise<ApiResponse> {
    if (isDemoMode()) {
      const saved = typeof window !== 'undefined' ? localStorage.getItem('yosh_avlod_challenges') : null;
      if (saved) {
        try {
          let list: ParentChallenge[] = JSON.parse(saved);
          list = list.filter((c) => c.id !== challengeId);
          localStorage.setItem('yosh_avlod_challenges', JSON.stringify(list));
        } catch {}
      }
      return { success: true, message: 'Challenge o‘chirildi' };
    }

    return httpClient(`/api/challenges/${challengeId}`, {
      method: 'DELETE',
    });
  },
};
