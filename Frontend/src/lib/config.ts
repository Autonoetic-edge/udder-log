import { Cow } from '../types/cow';

// Add this import for RequestInit type
type RequestInit = Parameters<typeof fetch>[1];

// API Configuration
export const API_CONFIG = {
  BASE_URL: 'http://localhost:5000/api',
  endpoints: {
    GET_ALL_COWS: '/get-all-cows',
    GET_COW_BY_ID: '/get-cow-by-id',
    ADD_OR_UPDATE_COW: '/add-or-update-cow',
  },
} as const;

export type ApiResponse<T = unknown> = {
  success: boolean;
  message?: string;
  data?: T;
};

export async function fetchApi<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  try {
    const url = `${API_CONFIG.BASE_URL}${endpoint}`;
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || `HTTP error! status: ${response.status}`);
    }

    return data;
  } catch (error) {
    console.error('API call failed:', error);
    throw error;
  }
}
