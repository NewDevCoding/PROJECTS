export interface UserProfile {
  id: string;
  name: string;
  bio: string;
  avatarUrl?: string;
  createdAt: string;
}

export interface NearbyUser {
  id: string;
  uuid: string;
  rssi: number;
  lastSeen: number;
  profile?: UserProfile;
}

export interface BLEStatus {
  isAdvertising: boolean;
  isScanning: boolean;
  isBluetoothEnabled: boolean;
  error?: string;
}

