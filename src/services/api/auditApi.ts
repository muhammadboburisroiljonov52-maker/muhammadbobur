/**
 * /api/audit API Client
 */

import { isDemoMode } from '../../config';
import { httpClient } from './client';
import { AuditLog, ApiResponse } from '../../types';
import { INITIAL_AUDIT_LOGS } from '../../data/mockData';

export const auditApi = {
  async getAuditLogs(): Promise<{ success: boolean; logs: AuditLog[] }> {
    if (isDemoMode()) {
      await new Promise((r) => setTimeout(r, 80));
      const saved = typeof window !== 'undefined' ? localStorage.getItem('yosh_avlod_audit_logs') : null;
      let logs = INITIAL_AUDIT_LOGS;
      if (saved) {
        try { logs = JSON.parse(saved); } catch {}
      }
      return { success: true, logs };
    }

    return httpClient('/api/audit');
  },

  async logAction(action: string, details: string, severity: 'INFO' | 'WARNING' | 'CRITICAL' = 'INFO'): Promise<ApiResponse> {
    const newLog: AuditLog = {
      id: `log_${Date.now()}`,
      timestamp: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' }),
      actor: 'Ota (Anvar I.)',
      action,
      details,
      severity,
    };

    if (isDemoMode()) {
      const saved = typeof window !== 'undefined' ? localStorage.getItem('yosh_avlod_audit_logs') : null;
      let logs = INITIAL_AUDIT_LOGS;
      if (saved) {
        try { logs = JSON.parse(saved); } catch {}
      }
      logs = [newLog, ...logs];
      if (typeof window !== 'undefined') {
        localStorage.setItem('yosh_avlod_audit_logs', JSON.stringify(logs));
      }
      return { success: true, data: newLog };
    }

    return httpClient('/api/audit', {
      method: 'POST',
      body: JSON.stringify(newLog),
    });
  },
};
