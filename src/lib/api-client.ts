import { create, type AxiosInstance } from 'axios';
import { router } from 'expo-router';
import { Platform } from 'react-native';

import { getCookie } from '@/lib/auth-client';
import { getApiUrl } from '@/utils/env';

function serializeParams(params: Record<string, unknown> | undefined): string {
  const searchParams = new URLSearchParams();
  for (const [key, value] of Object.entries(params || {})) {
    if (Array.isArray(value)) {
      for (const v of value) {
        if (v !== undefined && v !== null && String(v).trim() !== '') {
          searchParams.append(key, String(v));
        }
      }
    } else if (
      value !== undefined &&
      value !== null &&
      String(value).trim() !== ''
    ) {
      searchParams.append(key, String(value));
    }
  }
  return searchParams.toString();
}

export function createApiClient(): AxiosInstance {
  const client = create({
    baseURL: getApiUrl(),
    headers: {
      'Content-Type': 'application/json',
    },
    withCredentials: Platform.OS === 'web',
    paramsSerializer: {
      serialize: serializeParams,
    },
  });

  client.interceptors.request.use(
    config => {
      const cookies = Platform.OS === 'web' ? undefined : getCookie();
      if (cookies) {
        config.headers.Cookie = cookies;
      }
      return config;
    },
    error => Promise.reject(error),
  );

  client.interceptors.response.use(
    response => response,
    async error => {
      if (error.response?.status === 401) {
        router.replace('/sign-in');
      }
      return Promise.reject(error);
    },
  );

  return client;
}

export const api = createApiClient();
