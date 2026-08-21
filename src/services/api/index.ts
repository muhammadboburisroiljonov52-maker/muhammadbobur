/**
 * YOSH AVLOD v15.0 — Unified API Services Layer
 */
export * from './client';
export * from './authApi';
export * from './familiesApi';
export * from './childrenApi';
export * from './devicesApi';
export * from './pairingApi';
export * from './gamingRulesApi';
export * from './screenTimeApi';
export * from './challengesApi';
export * from './schedulesApi';
export * from './notificationsApi';
export * from './aiApi';
export * from './securityApi';
export * from './auditApi';
export * from './appsApi';
export * from './wellbeingApi';
export * from './adminApi';

import { authApi } from './authApi';
import { familiesApi } from './familiesApi';
import { childrenApi } from './childrenApi';
import { devicesApi } from './devicesApi';
import { pairingApi } from './pairingApi';
import { gamingRulesApi } from './gamingRulesApi';
import { screenTimeApi } from './screenTimeApi';
import { challengesApi } from './challengesApi';
import { schedulesApi } from './schedulesApi';
import { notificationsApi } from './notificationsApi';
import { aiApi } from './aiApi';
import { securityApi } from './securityApi';
import { auditApi } from './auditApi';
import { appsApi } from './appsApi';
import { wellbeingApi } from './wellbeingApi';
import { adminApi } from './adminApi';

export const api = {
  auth: authApi,
  families: familiesApi,
  children: childrenApi,
  devices: devicesApi,
  pairing: pairingApi,
  gamingRules: gamingRulesApi,
  screenTime: screenTimeApi,
  challenges: challengesApi,
  schedules: schedulesApi,
  notifications: notificationsApi,
  ai: aiApi,
  security: securityApi,
  audit: auditApi,
  apps: appsApi,
  wellbeing: wellbeingApi,
  admin: adminApi,
};

export default api;
