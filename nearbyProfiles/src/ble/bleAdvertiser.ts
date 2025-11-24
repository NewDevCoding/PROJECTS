import {BleManager, State} from 'react-native-ble-plx';
import {Platform} from 'react-native';
import BleAdvertiser from 'react-native-ble-advertiser';
import {useProfileStore} from '../store/profileStore';
import {uuidToShortId} from '../utils/uuid';

class BLEAdvertiser {
  private manager: BleManager;
  private isAdvertising: boolean = false;

  constructor() {
    this.manager = new BleManager();
  }

  async initialize(): Promise<boolean> {
    try {
      const state = await this.manager.state();
      return state === State.PoweredOn;
    } catch (error) {
      console.error('BLE initialization error:', error);
      return false;
    }
  }

  async startAdvertising(userId: string): Promise<boolean> {
    if (this.isAdvertising) {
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

      // On Android, we use BLE advertising
      if (Platform.OS === 'android') {
        const shortId = uuidToShortId(userId);
        
        // Convert shortId to bytes for manufacturer data
        const shortIdBytes = Array.from(shortId).map(char => char.charCodeAt(0));
        const manufacturerData = [0x12, 0x34, ...shortIdBytes.slice(0, 29)]; // Max 31 bytes total
        
        try {
          await BleAdvertiser.startAdvertising({
            name: shortId.substring(0, 8), // BLE name limited to 8 chars
            manufacturerData: manufacturerData,
            txPowerLevel: -59, // Standard TX power
          });
          
          console.log('Starting BLE advertising with ID:', shortId);
          this.isAdvertising = true;
          
          useProfileStore.getState().setBLEStatus({
            isAdvertising: true,
            isBluetoothEnabled: true,
          });
          
          return true;
        } catch (adError) {
          console.error('BLE advertiser error:', adError);
          useProfileStore.getState().setBLEStatus({
            error: adError instanceof Error ? adError.message : 'Failed to start advertising',
          });
          return false;
        }
      } else {
        // iOS has limited BLE advertising support
        // You would need to use CoreBluetooth framework directly
        console.log('BLE advertising on iOS requires native implementation');
        useProfileStore.getState().setBLEStatus({
          error: 'BLE advertising not supported on iOS',
        });
        return false;
      }
    } catch (error) {
      console.error('Failed to start advertising:', error);
      useProfileStore.getState().setBLEStatus({
        error: error instanceof Error ? error.message : 'Unknown error',
      });
      return false;
    }
  }

  async stopAdvertising(): Promise<void> {
    if (!this.isAdvertising) {
      return;
    }

    try {
      if (Platform.OS === 'android') {
        await BleAdvertiser.stopAdvertising();
      }
      
      this.isAdvertising = false;
      useProfileStore.getState().setBLEStatus({
        isAdvertising: false,
      });
      
      console.log('Stopped BLE advertising');
    } catch (error) {
      console.error('Failed to stop advertising:', error);
      // Still mark as not advertising even if stop fails
      this.isAdvertising = false;
      useProfileStore.getState().setBLEStatus({
        isAdvertising: false,
      });
    }
  }

  destroy(): void {
    this.manager.destroy();
  }
}

export const bleAdvertiser = new BLEAdvertiser();

