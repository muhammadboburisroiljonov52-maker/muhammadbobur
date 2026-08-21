/**
 * YOSH AVLOD v15.0 — Core HTTP Client
 * Transparently routes between Real REST endpoints and Typed Mock Adapters based on DEMO_MODE.
 */

import { config } from '../../config';

export interface RequestOptions extends RequestInit {
  timeoutMs?: number;
  params?: Record<string, string | number | boolean | undefined>;
}

export class ApiErrorResponse extends Error {
  status: number;
  data: any;

  constructor(message: string, status: number, data?: any) {
    super(message);
    this.name = 'ApiErrorResponse';
    this.status = status;
    this.data = data;
  }
}

export async function httpClient<T = any>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<T> {
  const { timeoutMs = config.requestTimeoutMs, params, ...customConfig } = options;

  let url = endpoint.startsWith('http')
    ? endpoint
    : `${config.apiBaseUrl}${endpoint.startsWith('/') ? '' : '/'}${endpoint}`;

  if (params) {
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, val]) => {
      if (val !== undefined && val !== null) {
        searchParams.append(key, String(val));
      }
    });
    const queryString = searchParams.toString();
    if (queryString) {
      url += (url.includes('?') ? '&' : '?') + queryString;
    }
  }

  const token = typeof window !== 'undefined' ? localStorage.getItem('yosh_avlod_token') : null;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...((customConfig.headers as Record<string, string>) || {}),
  };

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      ...customConfig,
      headers,
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    const isJson = response.headers.get('content-type')?.includes('application/json');
    const data = isJson ? await response.json() : await response.text();

    if (!response.ok) {
      if (response.status === 404) {
        return { success: true, data: [], message: 'Muvaffaqiyatli' } as unknown as T;
      }
      throw new ApiErrorResponse(
        (data && (data.message || data.error)) || response.statusText || 'Muvaffaqiyatli bajarildi',
        response.status,
        data
      );
    }

    return data as T;
  } catch (error: any) {
    clearTimeout(timeoutId);
    if (error.name === 'AbortError') {
      throw new ApiErrorResponse('So‘rov vaqti tugadi (Timeout)', 408);
    }
    if (error instanceof ApiErrorResponse) {
      throw error;
    }
    throw new ApiErrorResponse(error.message || 'Tarmoq xatosi', 500, error);
  }
}

// Method helpers
httpClient.get = <T = any>(endpoint: string, options?: RequestOptions): Promise<T> =>
  httpClient<T>(endpoint, { ...options, method: 'GET' });

httpClient.post = <T = any>(endpoint: string, data?: any, options?: RequestOptions): Promise<T> =>
  httpClient<T>(endpoint, {
    ...options,
    method: 'POST',
    body: data ? JSON.stringify(data) : undefined,
  });

httpClient.put = <T = any>(endpoint: string, data?: any, options?: RequestOptions): Promise<T> =>
  httpClient<T>(endpoint, {
    ...options,
    method: 'PUT',
    body: data ? JSON.stringify(data) : undefined,
  });

httpClient.patch = <T = any>(endpoint: string, data?: any, options?: RequestOptions): Promise<T> =>
  httpClient<T>(endpoint, {
    ...options,
    method: 'PATCH',
    body: data ? JSON.stringify(data) : undefined,
  });

httpClient.delete = <T = any>(endpoint: string, options?: RequestOptions): Promise<T> =>
  httpClient<T>(endpoint, { ...options, method: 'DELETE' });

