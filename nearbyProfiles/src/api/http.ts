import axios, {AxiosInstance} from 'axios';
import {Platform} from 'react-native';
import {UserProfile} from '../types';

// For Android emulator, use 10.0.2.2 instead of localhost
const API_BASE_URL = __DEV__
  ? Platform.OS === 'android'
    ? 'http://10.0.2.2:3000/api'
    : 'http://localhost:3000/api'
  : 'https://your-api-domain.com/api';

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor
    this.client.interceptors.request.use(
      config => {
        console.log(`[API] ${config.method?.toUpperCase()} ${config.url}`);
        return config;
      },
      error => {
        return Promise.reject(error);
      },
    );

    // Response interceptor
    this.client.interceptors.response.use(
      response => response,
      error => {
        console.error('[API] Error:', error.message);
        return Promise.reject(error);
      },
    );
  }

  async createProfile(profile: Omit<UserProfile, 'id' | 'createdAt'>): Promise<UserProfile> {
    const response = await this.client.post<UserProfile>('/profile', profile);
    return response.data;
  }

  async updateProfile(id: string, profile: Partial<UserProfile>): Promise<UserProfile> {
    const response = await this.client.put<UserProfile>(`/profile/${id}`, profile);
    return response.data;
  }

  async getProfile(id: string): Promise<UserProfile> {
    const response = await this.client.get<UserProfile>(`/profile/${id}`);
    return response.data;
  }
}

export const apiClient = new ApiClient();

