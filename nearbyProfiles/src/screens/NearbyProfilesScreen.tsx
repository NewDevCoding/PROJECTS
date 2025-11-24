import React, {useEffect, useMemo} from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useProfileStore} from '../store/profileStore';
import {NearbyUser} from '../types';

const NearbyProfilesScreen: React.FC = () => {
  const navigation = useNavigation();
  const {nearbyUsers, removeStaleUsers} = useProfileStore();
  const [refreshing, setRefreshing] = React.useState(false);

  useEffect(() => {
    // Clean up stale users every 10 seconds
    const interval = setInterval(() => {
      removeStaleUsers(60000); // Remove users not seen in 1 minute
    }, 10000);

    return () => clearInterval(interval);
  }, [removeStaleUsers]);

  const usersArray = useMemo(() => {
    return Array.from(nearbyUsers.values()).sort((a, b) => {
      // Sort by RSSI (stronger signal first)
      return b.rssi - a.rssi;
    });
  }, [nearbyUsers]);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    removeStaleUsers(60000);
    setTimeout(() => setRefreshing(false), 1000);
  }, [removeStaleUsers]);

  const renderUserItem = ({item}: {item: NearbyUser}) => {
    const signalStrength = item.rssi > -50 ? 'Strong' : item.rssi > -70 ? 'Medium' : 'Weak';
    const signalColor = item.rssi > -50 ? '#4caf50' : item.rssi > -70 ? '#ff9800' : '#f44336';

    return (
      <TouchableOpacity
        style={styles.userCard}
        onPress={() =>
          navigation.navigate('ProfileDetail' as never, {userId: item.id} as never)
        }>
        <View style={styles.userHeader}>
          <View style={styles.avatarContainer}>
            <Text style={styles.avatarText}>
              {item.profile?.name.charAt(0).toUpperCase() || item.id.charAt(0).toUpperCase()}
            </Text>
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>
              {item.profile?.name || `User ${item.id.substring(0, 4)}`}
            </Text>
            <Text style={styles.userId}>ID: {item.id}</Text>
            {item.profile?.bio && (
              <Text style={styles.userBio} numberOfLines={2}>
                {item.profile.bio}
              </Text>
            )}
          </View>
        </View>
        <View style={styles.userFooter}>
          <View style={styles.signalIndicator}>
            <View style={[styles.signalDot, {backgroundColor: signalColor}]} />
            <Text style={styles.signalText}>{signalStrength}</Text>
            <Text style={styles.rssiText}>{item.rssi} dBm</Text>
          </View>
          {!item.profile && (
            <ActivityIndicator size="small" color="#6200ee" />
          )}
        </View>
      </TouchableOpacity>
    );
  };

  if (usersArray.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No nearby users found</Text>
        <Text style={styles.emptySubtext}>
          Make sure Bluetooth is enabled and scanning is active
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={usersArray}
        renderItem={renderUserItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListHeaderComponent={
          <Text style={styles.headerText}>
            Found {usersArray.length} user{usersArray.length !== 1 ? 's' : ''}
          </Text>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  listContent: {
    padding: 16,
  },
  headerText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
    marginBottom: 16,
  },
  userCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  userHeader: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  avatarContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#6200ee',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  userId: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4,
  },
  userBio: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  userFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  signalIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  signalDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  signalText: {
    fontSize: 12,
    color: '#666',
    marginRight: 8,
  },
  rssiText: {
    fontSize: 12,
    color: '#999',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#666',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
});

export default NearbyProfilesScreen;

