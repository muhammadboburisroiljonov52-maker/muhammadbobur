/**
 * /api/screen-time API Client
 */

import { isDemoMode } from '../../config';
import { httpClient } from './client';
import { ScreenTimeHistoryRecord, ApiResponse } from '../../types';

const DEFAULT_WEEKLY_HISTORY: ScreenTimeHistoryRecord[] = [
  { date: '2026-02-12', dayName: 'Dush', gamingMinutes: 45, learningMinutes: 90, screenTimeMinutes: 135, activityMinutes: 45, wellbeingScore: 90 },
  { date: '2026-02-13', dayName: 'Sesh', gamingMinutes: 50, learningMinutes: 80, screenTimeMinutes: 130, activityMinutes: 50, wellbeingScore: 88 },
  { date: '2026-02-14', dayName: 'Chor', gamingMinutes: 30, learningMinutes: 110, screenTimeMinutes: 140, activityMinutes: 60, wellbeingScore: 95 },
  { date: '2026-02-15', dayName: 'Pay', gamingMinutes: 60, learningMinutes: 75, screenTimeMinutes: 135, activityMinutes: 40, wellbeingScore: 82 },
  { date: '2026-02-16', dayName: 'Jum', gamingMinutes: 40, learningMinutes: 95, screenTimeMinutes: 135, activityMinutes: 55, wellbeingScore: 92 },
  { date: '2026-02-17', dayName: 'Shan', gamingMinutes: 55, learningMinutes: 60, screenTimeMinutes: 115, activityMinutes: 65, wellbeingScore: 85 },
  { date: '2026-02-18', dayName: 'Yak', gamingMinutes: 48, learningMinutes: 55, screenTimeMinutes: 103, activityMinutes: 70, wellbeingScore: 89 },
];

export interface ScreenTimeAnalyticsSummary {
  weeklyAverageGamingMinutes: number;
  weeklyAverageLearningMinutes: number;
  weeklyTotalScreenMinutes: number;
  learningRatioPercentage: number;
  wellbeingScore: number;
  history: ScreenTimeHistoryRecord[];
}

export const screenTimeApi = {
  async getWeeklyAnalytics(childId: string = 'child_1'): Promise<{
    success: boolean;
    analytics: ScreenTimeAnalyticsSummary;
  }> {
    if (isDemoMode()) {
      await new Promise((r) => setTimeout(r, 120));
      const history = DEFAULT_WEEKLY_HISTORY;
      const totalGaming = history.reduce((sum, d) => sum + (d.gamingMinutes || 0), 0);
      const totalLearning = history.reduce((sum, d) => sum + (d.learningMinutes || 0), 0);
      const totalScreen = history.reduce((sum, d) => sum + (d.screenTimeMinutes || 0), 0);

      const count = Math.max(1, history.length);
      const avgGaming = Math.round(totalGaming / count);
      const avgLearning = Math.round(totalLearning / count);
      const ratio = totalLearning + totalGaming > 0
        ? Math.round((totalLearning / (totalLearning + totalGaming)) * 100)
        : 50;

      return {
        success: true,
        analytics: {
          weeklyAverageGamingMinutes: avgGaming,
          weeklyAverageLearningMinutes: avgLearning,
          weeklyTotalScreenMinutes: totalScreen,
          learningRatioPercentage: ratio,
          wellbeingScore: 88,
          history,
        },
      };
    }

    return httpClient('/api/screen-time/weekly', { params: { childId } });
  },

  async recordScreenTimeSession(payload: {
    childId: string;
    category: 'GAMING' | 'LEARNING' | 'OTHER';
    durationMinutes: number;
    appName?: string;
  }): Promise<ApiResponse> {
    if (isDemoMode()) {
      return { success: true, message: 'Ekran vaqti qayd etildi' };
    }

    return httpClient('/api/screen-time/record', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },
};
