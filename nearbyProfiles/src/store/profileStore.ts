import {create} from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {UserProfile, NearbyUser, BLEStatus} from '../types';

interface ProfileState {
  userProfile: UserProfile | null;
  hasProfile: boolean;
  nearbyUsers: Map<string, NearbyUser>;
  bleStatus: BLEStatus;
  apiCache: Map<string, {profile: UserProfile; timestamp: number}>;
  
  // Actions
  setProfile: (profile: UserProfile) => Promise<void>;
  loadProfile: () => Promise<void>;
  updateNearbyUser: (user: NearbyUser) => void;
  removeStaleUsers: (maxAge: number) => void;
  setBLEStatus: (status: Partial<BLEStatus>) => void;
  cacheProfile: (id: string, profile: UserProfile) => void;
  getCachedProfile: (id: string) => UserProfile | null;
  clearNearbyUsers: () => void;
}

const PROFILE_STORAGE_KEY = '@user_profile';
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

export const useProfileStore = create<ProfileState>((set, get) => ({
  userProfile: null,
  hasProfile: false,
  nearbyUsers: new Map(),
  bleStatus: {
    isAdvertising: false,
    isScanning: false,
    isBluetoothEnabled: false,
  },
  apiCache: new Map(),

  setProfile: async (profile: UserProfile) => {
    await AsyncStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
    set({userProfile: profile, hasProfile: true});
  },

  loadProfile: async () => {
    try {
      const stored = await AsyncStorage.getItem(PROFILE_STORAGE_KEY);
      if (stored) {
        const profile = JSON.parse(stored) as UserProfile;
        set({userProfile: profile, hasProfile: true});
      }
    } catch (error) {
      console.error('Failed to load profile:', error);
    }
  },

  updateNearbyUser: (user: NearbyUser) => {
    const {nearbyUsers} = get();
    const updated = new Map(nearbyUsers);
    updated.set(user.id, user);
    set({nearbyUsers: updated});
  },

  removeStaleUsers: (maxAge: number) => {
    const {nearbyUsers} = get();
    const now = Date.now();
    const updated = new Map();
    
    nearbyUsers.forEach((user, id) => {
      if (now - user.lastSeen < maxAge) {
        updated.set(id, user);
      }
    });
    
    set({nearbyUsers: updated});
  },

  setBLEStatus: (status: Partial<BLEStatus>) => {
    set(state => ({
      bleStatus: {...state.bleStatus, ...status},
    }));
  },

  cacheProfile: (id: string, profile: UserProfile) => {
    const {apiCache} = get();
    const updated = new Map(apiCache);
    updated.set(id, {profile, timestamp: Date.now()});
    set({apiCache: updated});
  },

  getCachedProfile: (id: string) => {
    const {apiCache} = get();
    const cached = apiCache.get(id);
    if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
      return cached.profile;
    }
    return null;
  },

  clearNearbyUsers: () => {
    set({nearbyUsers: new Map()});
  },
}));

