import {Platform, PermissionsAndroid, Alert} from 'react-native';

export async function checkPermissions(): Promise<boolean> {
  if (Platform.OS === 'android') {
    try {
      const granted = await PermissionsAndroid.requestMultiple([
        PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN,
        PermissionsAndroid.PERMISSIONS.BLUETOOTH_ADVERTISE,
        PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT,
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      ]);

      const allGranted = Object.values(granted).every(
        status => status === PermissionsAndroid.RESULTS.GRANTED,
      );

      if (!allGranted) {
        Alert.alert(
          'Permissions Required',
          'This app needs Bluetooth and Location permissions to work properly.',
        );
        return false;
      }

      return true;
    } catch (err) {
      console.warn('Permission check error:', err);
      return false;
    }
  }
  
  // iOS permissions are handled via Info.plist
  return true;
}

