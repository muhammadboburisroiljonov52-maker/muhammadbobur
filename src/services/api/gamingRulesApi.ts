/**
 * /api/gaming-rules API Client
 */

import { isDemoMode } from '../../config';
import { httpClient } from './client';
import { GamingRules, RuleStatus, OperatingMode, ApiResponse } from '../../types';
import { INITIAL_GAMING_RULES } from '../../data/mockData';

export interface EvaluationResult {
  status: RuleStatus;
  message: string;
  currentGamingMinutes: number;
  dailyLimit: number;
  remainingMinutes: number;
  warningThreshold: number;
  finalWarningThreshold: number;
  activeMode: OperatingMode;
}

export const gamingRulesApi = {
  async getGamingRules(childId: string = 'child_1'): Promise<{ success: boolean; rules: GamingRules }> {
    if (isDemoMode()) {
      await new Promise((r) => setTimeout(r, 100));
      const saved = typeof window !== 'undefined' ? localStorage.getItem('yosh_avlod_rules') : null;
      let rules = INITIAL_GAMING_RULES;
      if (saved) {
        try { rules = JSON.parse(saved); } catch {}
      }
      return { success: true, rules };
    }

    return httpClient('/api/gaming-rules', { params: { childId } });
  },

  async updateGamingRules(childId: string, updates: Partial<GamingRules>): Promise<{ success: boolean; rules: GamingRules }> {
    if (isDemoMode()) {
      await new Promise((r) => setTimeout(r, 150));
      const saved = typeof window !== 'undefined' ? localStorage.getItem('yosh_avlod_rules') : null;
      let rules = INITIAL_GAMING_RULES;
      if (saved) {
        try { rules = JSON.parse(saved); } catch {}
      }
      const updatedRules = { ...rules, ...updates, childId };
      if (typeof window !== 'undefined') {
        localStorage.setItem('yosh_avlod_rules', JSON.stringify(updatedRules));
      }
      return { success: true, rules: updatedRules };
    }

    return httpClient('/api/gaming-rules', {
      method: 'PUT',
      body: JSON.stringify({ childId, ...updates }),
    });
  },

  async evaluateRules(payload: {
    currentGamingMinutes: number;
    rules: GamingRules;
    activeMode: OperatingMode;
    timeOfDay?: string;
  }): Promise<EvaluationResult> {
    if (isDemoMode()) {
      const { currentGamingMinutes, rules, activeMode } = payload;
      const dailyLimit = rules.dailyGamingLimitMinutes || 60;
      const warningThreshold = rules.warningThresholdMinutes || 45;
      const finalWarningThreshold = rules.finalWarningThresholdMinutes || 55;

      let status: RuleStatus = 'ALLOWED';
      let message = 'O‘yin vaqti me’yorida.';
      let remainingMinutes = Math.max(0, dailyLimit - currentGamingMinutes);

      if (activeMode === 'SLEEP_MODE') {
        status = 'RESTRICTED';
        message = 'Uyqu vaqti (Sleep Mode)! Ekran va o‘yinlar cheklandi.';
        remainingMinutes = 0;
      } else if (activeMode === 'SCHOOL_MODE') {
        status = 'RESTRICTED';
        message = 'Maktab dars vaqti faol. O‘yinlar vaqtincha to‘xtatildi.';
        remainingMinutes = 0;
      } else if (activeMode === 'STUDY_MODE') {
        status = 'RESTRICTED';
        message = 'Dars rejimi faol! O‘yinlar vaqtincha bloklangan.';
        remainingMinutes = 0;
      } else if (activeMode === 'EXAM_MODE') {
        status = 'RESTRICTED';
        message = 'Imtihon rejimi faol. Diqqatni faqat ta’limga qarating!';
        remainingMinutes = 0;
      } else if (currentGamingMinutes >= dailyLimit) {
        status = 'RESTRICTED';
        message = `Kunlik ${dailyLimit} daqiqalik o‘yin limiti tugadi!`;
        remainingMinutes = 0;
      } else if (currentGamingMinutes >= finalWarningThreshold) {
        status = 'FINAL_WARNING';
        message = `Diqqat! O‘yin tugashiga faqat ${dailyLimit - currentGamingMinutes} daqiqa qoldi!`;
      } else if (currentGamingMinutes >= warningThreshold) {
        status = 'WARNING';
        message = `Ogohlantirish: Siz ${currentGamingMinutes} daqiqa o‘ynadingiz. Ko‘zlaringizga dam bering!`;
      }

      return {
        status,
        message,
        currentGamingMinutes,
        dailyLimit,
        remainingMinutes,
        warningThreshold,
        finalWarningThreshold,
        activeMode,
      };
    }

    return httpClient<EvaluationResult>('/api/rules/evaluate', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },
};
