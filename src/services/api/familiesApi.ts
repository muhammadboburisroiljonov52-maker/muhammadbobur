/**
 * /api/families API Client
 */

import { isDemoMode } from '../../config';
import { httpClient } from './client';
import { FamilyGroup, ApiResponse } from '../../types';
import { INITIAL_PARENT } from '../../data/mockData';

export const familiesApi = {
  async getFamily(familyId: string = 'fam_1'): Promise<{ success: boolean; family: FamilyGroup }> {
    if (isDemoMode()) {
      await new Promise((r) => setTimeout(r, 150));
      return {
        success: true,
        family: {
          id: familyId,
          name: 'Ismoilovlar Oilasi',
          createdAt: '2026-01-10',
          parentIds: ['user_parent_1'],
          childIds: ['child_1', 'child_2', 'child_3'],
          subscriptionPlan: 'FAMILY_PRO',
          securityPin: '4921',
        },
      };
    }

    return httpClient(`/api/families/${familyId}`);
  },

  async updateFamily(familyId: string, updates: Partial<FamilyGroup>): Promise<ApiResponse<FamilyGroup>> {
    if (isDemoMode()) {
      await new Promise((r) => setTimeout(r, 150));
      return {
        success: true,
        message: 'Oila sozlamalari yangilandi',
        data: {
          id: familyId,
          name: updates.name || 'Ismoilovlar Oilasi',
          createdAt: '2026-01-10',
          parentIds: ['user_parent_1'],
          childIds: ['child_1', 'child_2', 'child_3'],
          subscriptionPlan: updates.subscriptionPlan || 'FAMILY_PRO',
          securityPin: updates.securityPin || '4921',
        },
      };
    }

    return httpClient<ApiResponse<FamilyGroup>>(`/api/families/${familyId}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  },

  async updateSecurityPin(familyId: string, newPin: string): Promise<ApiResponse> {
    if (isDemoMode()) {
      await new Promise((r) => setTimeout(r, 150));
      return { success: true, message: 'Xavfsizlik PIN kodi muvaffaqiyatli yangilandi' };
    }

    return httpClient(`/api/families/${familyId}/pin`, {
      method: 'POST',
      body: JSON.stringify({ pin: newPin }),
    });
  },
};
