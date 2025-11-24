import {BleManager, Device, State, ScanMode} from 'react-native-ble-plx';
import {Platform} from 'react-native';
import {useProfileStore} from '../store/profileStore';
import {NearbyUser} from '../types';
import {uuidToShortId} from '../utils/uuid';

// App signature for filtering beacons
const APP_SIGNATURE = [0x12, 0x34]; // Match manufacturer ID

class BLEScanner {
  private manager: BleManager;
  private isScanning: boolean = false;
  private scanSubscription: any = null;
  private scanThrottleTimeout: NodeJS.Timeout | null = null;
  private lastScanUpdate: number = 0;
  private readonly SCAN_THROTTLE_MS = 1000; // Update UI max once per second

  constructor() {
    this.manager = new BleManager();
  }

  async initialize(): Promise<boolean> {
    try {
      const state = await this.manager.state();
      const isEnabled = state === State.PoweredOn;
      
      useProfileStore.getState().setBLEStatus({
        isBluetoothEnabled: isEnabled,
      });

      // Listen for state changes
      this.manager.onStateChange(state => {
        const enabled = state === State.PoweredOn;
        useProfileStore.getState().setBLEStatus({
          isBluetoothEnabled: enabled,
        });
      });

      return isEnabled;
    } catch (error) {
      console.error('BLE scanner initialization error:', error);
      return false;
    }
  }

  private parseManufacturerData(device: Device): string | null {
    try {
      // In a real implementation, you would parse the manufacturer data
      // from the advertising packet
      // For now, we'll use the device name or ID as a fallback
      
      if (device.name) {
        // Assume device name contains our short UUID
        return device.name;
      }
      
      // Try to extract from service data or manufacturer data
      // This is platform-specific and requires native module access
      return device.id.substring(0, 8);
    } catch (error) {
      console.error('Error parsing manufacturer data:', error);
      return null;
    }
  }

  private handleDeviceFound(device: Device): void {
    const shortId = this.parseManufacturerData(device);
    if (!shortId) {
      return;
    }

    // Throttle updates to avoid overwhelming the UI
    const now = Date.now();
    if (this.scanThrottleTimeout) {
      return;
    }

    this.scanThrottleTimeout = setTimeout(() => {
      this.scanThrottleTimeout = null;
      this.lastScanUpdate = now;
    }, this.SCAN_THROTTLE_MS);

    const nearbyUser: NearbyUser = {
      id: shortId,
      uuid: device.id,
      rssi: device.rssi || -100,
      lastSeen: Date.now(),
    };

    useProfileStore.getState().updateNearbyUser(nearbyUser);

    // Fetch profile from API if not cached
    const cached = useProfileStore.getState().getCachedProfile(shortId);
    if (!cached) {
      this.fetchProfileForUser(shortId);
    } else {
      nearbyUser.profile = cached;
      useProfileStore.getState().updateNearbyUser(nearbyUser);
    }
  }

  private async fetchProfileForUser(userId: string): Promise<void> {
    try {
      const {apiClient} = await import('../api/http');
      const profile = await apiClient.getProfile(userId);
      
      useProfileStore.getState().cacheProfile(userId, profile);
      
      // Update the nearby user with profile
      const {nearbyUsers} = useProfileStore.getState();
      const user = nearbyUsers.get(userId);
      if (user) {
        user.profile = profile;
        useProfileStore.getState().updateNearbyUser(user);
      }
    } catch (error) {
      console.error(`Failed to fetch profile for ${userId}:`, error);
      // Profile might not exist yet, which is okay
    }
  }

  async startScanning(): Promise<boolean> {
    if (this.isScanning) {
      return true;
    }

    try {
      const state = await this.manager.state();
      if (state !== State.PoweredOn) {
        console.warn('Bluetooth is not powered on');
        useProfileStore.getState().setBLEStatus({
          isBluetoothEnabled: false,
          error: 'Bluetooth is not enabled',
        });
        return false;
      }

      // Start scanning
      this.scanSubscription = this.manager.startDeviceScan(
        null, // Scan for all devices
        {
          scanMode: ScanMode.LowLatency,
          allowDuplicates: true,
        },
        (error, device) => {
          if (error) {
            console.error('Scan error:', error);
            useProfileStore.getState().setBLEStatus({
              error: error.message,
            });
            return;
          }

          if (device) {
            this.handleDeviceFound(device);
          }
        },
      );

      this.isScanning = true;
      useProfileStore.getState().setBLEStatus({
        isScanning: true,
        isBluetoothEnabled: true,
      });

      // Clean up stale users every 30 seconds
      const staleCleanupInterval = setInterval(() => {
        useProfileStore.getState().removeStaleUsers(60000); // Remove users not seen in 1 minute
      }, 30000);

      // Store interval ID for cleanup
      (this as any).staleCleanupInterval = staleCleanupInterval;

      console.log('Started BLE scanning');
      return true;
    } catch (error) {
      console.error('Failed to start scanning:', error);
      useProfileStore.getState().setBLEStatus({
        error: error instanceof Error ? error.message : 'Unknown error',
      });
      return false;
    }
  }

  async stopScanning(): Promise<void> {
    if (!this.isScanning) {
      return;
    }

    try {
      if (this.scanSubscription) {
        this.manager.stopDeviceScan();
        this.scanSubscription = null;
      }

      if ((this as any).staleCleanupInterval) {
        clearInterval((this as any).staleCleanupInterval);
        (this as any).staleCleanupInterval = null;
      }

      if (this.scanThrottleTimeout) {
        clearTimeout(this.scanThrottleTimeout);
        this.scanThrottleTimeout = null;
      }

      this.isScanning = false;
      useProfileStore.getState().setBLEStatus({
        isScanning: false,
      });

      console.log('Stopped BLE scanning');
    } catch (error) {
      console.error('Failed to stop scanning:', error);
    }
  }

  destroy(): void {
    this.stopScanning();
    this.manager.destroy();
  }
}

export const bleScanner = new BLEScanner();

