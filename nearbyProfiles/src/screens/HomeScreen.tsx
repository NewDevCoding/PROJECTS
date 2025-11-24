import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useProfileStore} from '../store/profileStore';
import {bleAdvertiser} from '../ble/bleAdvertiser';
import {bleScanner} from '../ble/bleScanner';

const HomeScreen: React.FC = () => {
  const navigation = useNavigation();
  const {userProfile, bleStatus, nearbyUsers} = useProfileStore();
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    initializeBLE();
    return () => {
      bleAdvertiser.destroy();
      bleScanner.destroy();
    };
  }, []);

  const initializeBLE = async () => {
    const advertiserReady = await bleAdvertiser.initialize();
    const scannerReady = await bleScanner.initialize();
    
    if (advertiserReady && scannerReady) {
      setIsInitialized(true);
      // Auto-start advertising if profile exists
      if (userProfile) {
        await bleAdvertiser.startAdvertising(userProfile.id);
      }
      // Auto-start scanning
      await bleScanner.startScanning();
    } else {
      Alert.alert(
        'Bluetooth Error',
        'Failed to initialize Bluetooth. Please ensure Bluetooth is enabled.',
      );
    }
  };

  const toggleAdvertising = async () => {
    if (bleStatus.isAdvertising) {
      await bleAdvertiser.stopAdvertising();
    } else {
      if (userProfile) {
        const success = await bleAdvertiser.startAdvertising(userProfile.id);
        if (!success) {
          Alert.alert('Error', 'Failed to start advertising');
        }
      }
    }
  };

  const toggleScanning = async () => {
    if (bleStatus.isScanning) {
      await bleScanner.stopScanning();
    } else {
      const success = await bleScanner.startScanning();
      if (!success) {
        Alert.alert('Error', 'Failed to start scanning');
      }
    }
  };

  const nearbyCount = nearbyUsers.size;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.profileSection}>
          <View style={styles.avatarContainer}>
            <Text style={styles.avatarText}>
              {userProfile?.name.charAt(0).toUpperCase() || '?'}
            </Text>
          </View>
          <Text style={styles.profileName}>{userProfile?.name || 'Unknown'}</Text>
          <Text style={styles.profileBio}>{userProfile?.bio || 'No bio'}</Text>
        </View>

        <View style={styles.statusSection}>
          <Text style={styles.sectionTitle}>Status</Text>
          
          <View style={styles.statusRow}>
            <View style={styles.statusIndicator}>
              <View
                style={[
                  styles.statusDot,
                  bleStatus.isBluetoothEnabled && styles.statusDotActive,
                ]}
              />
              <Text style={styles.statusText}>
                Bluetooth: {bleStatus.isBluetoothEnabled ? 'On' : 'Off'}
              </Text>
            </View>
          </View>

          {bleStatus.error && (
            <Text style={styles.errorText}>{bleStatus.error}</Text>
          )}
        </View>

        <View style={styles.controlsSection}>
          <TouchableOpacity
            style={[
              styles.controlButton,
              bleStatus.isAdvertising && styles.controlButtonActive,
            ]}
            onPress={toggleAdvertising}
            disabled={!isInitialized || !bleStatus.isBluetoothEnabled}>
            <Text style={styles.controlButtonText}>
              {bleStatus.isAdvertising
                ? 'Stop Broadcasting'
                : 'Start Broadcasting'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.controlButton,
              bleStatus.isScanning && styles.controlButtonActive,
            ]}
            onPress={toggleScanning}
            disabled={!isInitialized || !bleStatus.isBluetoothEnabled}>
            <Text style={styles.controlButtonText}>
              {bleStatus.isScanning ? 'Stop Scanning' : 'Scan Now'}
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.nearbyButton}
          onPress={() => navigation.navigate('NearbyProfiles' as never)}
          disabled={nearbyCount === 0}>
          <Text style={styles.nearbyButtonText}>
            View Nearby Users ({nearbyCount})
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 24,
  },
  profileSection: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#6200ee',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
  },
  profileName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  profileBio: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  statusSection: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#ccc',
    marginRight: 8,
  },
  statusDotActive: {
    backgroundColor: '#4caf50',
  },
  statusText: {
    fontSize: 14,
    color: '#333',
  },
  errorText: {
    fontSize: 12,
    color: '#f44336',
    marginTop: 8,
  },
  controlsSection: {
    marginBottom: 24,
  },
  controlButton: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#6200ee',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginBottom: 12,
  },
  controlButtonActive: {
    backgroundColor: '#6200ee',
  },
  controlButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6200ee',
  },
  nearbyButton: {
    backgroundColor: '#6200ee',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    opacity: 1,
  },
  nearbyButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default HomeScreen;

