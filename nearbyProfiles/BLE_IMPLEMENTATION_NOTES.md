# BLE Implementation Notes

## Current Status

The app structure is complete, but BLE advertising requires native module implementation for full functionality.

## Android BLE Advertising

The current `bleAdvertiser.ts` provides the structure but needs a native module for actual advertising. Options:

### Option 1: react-native-ble-advertiser (Recommended)
```bash
npm install react-native-ble-advertiser
```

Then update `src/ble/bleAdvertiser.ts`:
```typescript
import BleAdvertiser from 'react-native-ble-advertiser';

// In startAdvertising:
await BleAdvertiser.startAdvertising({
  name: shortId,
  manufacturerData: [0x12, 0x34, ...shortIdBytes],
  txPowerLevel: -59,
});
```

### Option 2: Custom Native Module
Create a native module that wraps Android's `BluetoothLeAdvertiser` API.

## iOS BLE Advertising

iOS has limited BLE advertising support. Background advertising requires:
1. CoreBluetooth framework
2. Special entitlements
3. Native module implementation

The current implementation provides the structure but needs native iOS code.

## BLE Scanning

The scanning implementation using `react-native-ble-plx` should work, but you may need to:
1. Filter devices by manufacturer data
2. Parse custom advertising packets
3. Handle platform-specific differences

## Testing

- **Always test on physical devices** - BLE doesn't work on simulators
- Ensure all permissions are granted
- Check Bluetooth is enabled
- Verify the app has proper permissions in device settings

## Next Steps

1. Install `react-native-ble-advertiser` for Android
2. Create native iOS module for advertising (if needed)
3. Test on physical devices
4. Adjust manufacturer data format as needed
5. Implement proper error handling for edge cases

