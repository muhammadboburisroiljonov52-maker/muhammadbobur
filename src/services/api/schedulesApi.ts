/**
 * /api/schedules API Client
 */

import { isDemoMode } from '../../config';
import { httpClient } from './client';
import { Schedule, ApiResponse } from '../../types';

const INITIAL_SCHEDULES: Schedule[] = [
  {
    id: 'sch_1',
    familyId: 'fam_1',
    childId: 'child_1',
    name: 'Maktab Vaqti (Dushanba - Juma)',
    mode: 'SCHOOL_MODE',
    daysOfWeek: [1, 2, 3, 4, 5],
    startTime: '08:00',
    endTime: '13:30',
    isActive: true,
    blockGaming: true,
    allowedApps: ['Yosh Avlod', 'Kalkulyator', 'Zoom'],
  },
  {
    id: 'sch_2',
    familyId: 'fam_1',
    childId: 'child_1',
    name: 'Tungi Uyqu Rejimi (Har kuni)',
    mode: 'SLEEP_MODE',
    daysOfWeek: [0, 1, 2, 3, 4, 5, 6],
    startTime: '22:00',
    endTime: '07:00',
    isActive: true,
    blockGaming: true,
  },
  {
    id: 'sch_3',
    familyId: 'fam_1',
    childId: 'child_1',
    name: 'Kechki Ta’lim & Kodlash Bloki',
    mode: 'STUDY_MODE',
    daysOfWeek: [1, 2, 3, 4, 5, 6],
    startTime: '17:00',
    endTime: '18:30',
    isActive: true,
    blockGaming: true,
  },
];

export const schedulesApi = {
  async getSchedules(childId: string = 'child_1'): Promise<{ success: boolean; schedules: Schedule[] }> {
    if (isDemoMode()) {
      await new Promise((r) => setTimeout(r, 100));
      const saved = typeof window !== 'undefined' ? localStorage.getItem('yosh_avlod_schedules') : null;
      let schedules = INITIAL_SCHEDULES;
      if (saved) {
        try { schedules = JSON.parse(saved); } catch {}
      }
      return { success: true, schedules: schedules.filter((s) => s.childId === childId) };
    }

    return httpClient('/api/schedules', { params: { childId } });
  },

  async updateSchedule(scheduleId: string, updates: Partial<Schedule>): Promise<ApiResponse<Schedule>> {
    if (isDemoMode()) {
      await new Promise((r) => setTimeout(r, 100));
      const saved = typeof window !== 'undefined' ? localStorage.getItem('yosh_avlod_schedules') : null;
      let list = INITIAL_SCHEDULES;
      if (saved) {
        try { list = JSON.parse(saved); } catch {}
      }
      let found: Schedule | undefined;
      list = list.map((s) => {
        if (s.id === scheduleId) {
          found = { ...s, ...updates };
          return found;
        }
        return s;
      });
      if (typeof window !== 'undefined') {
        localStorage.setItem('yosh_avlod_schedules', JSON.stringify(list));
      }
      return { success: true, data: found, message: 'Jadval yangilandi' };
    }

    return httpClient(`/api/schedules/${scheduleId}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  },

  async createSchedule(payload: Omit<Schedule, 'id'>): Promise<{ success: boolean; schedule: Schedule }> {
    if (isDemoMode()) {
      await new Promise((r) => setTimeout(r, 120));
      const newSch: Schedule = {
        ...payload,
        id: `sch_${Date.now()}`,
      };
      return { success: true, schedule: newSch };
    }

    return httpClient('/api/schedules', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },
};
