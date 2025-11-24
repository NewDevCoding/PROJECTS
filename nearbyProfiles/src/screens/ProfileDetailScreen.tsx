import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import {RouteProp, useRoute} from '@react-navigation/native';
import {useProfileStore} from '../store/profileStore';
import {apiClient} from '../api/http';
import {UserProfile} from '../types';

type ProfileDetailRouteProp = RouteProp<
  {ProfileDetail: {userId: string}},
  'ProfileDetail'
>;

const ProfileDetailScreen: React.FC = () => {
  const route = useRoute<ProfileDetailRouteProp>();
  const {userId} = route.params;
  const {nearbyUsers, getCachedProfile, cacheProfile} = useProfileStore();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProfile();
  }, [userId]);

  const loadProfile = async () => {
    setLoading(true);
    try {
      // First check cache
      let userProfile = getCachedProfile(userId);
      
      // If not in cache, check nearby users
      if (!userProfile) {
        const nearbyUser = nearbyUsers.get(userId);
        if (nearbyUser?.profile) {
          userProfile = nearbyUser.profile;
        }
      }

      // If still not found, fetch from API
      if (!userProfile) {
        try {
          userProfile = await apiClient.getProfile(userId);
          cacheProfile(userId, userProfile);
        } catch (error) {
          console.error('Failed to fetch profile:', error);
          Alert.alert('Error', 'Failed to load profile. User may not exist.');
        }
      }

      setProfile(userProfile);
    } catch (error) {
      console.error('Error loading profile:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#6200ee" />
        <Text style={styles.loadingText}>Loading profile...</Text>
      </View>
    );
  }

  if (!profile) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Profile not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.avatarContainer}>
          <View style={styles.avatarPlaceholder}>
            <Text style={styles.avatarText}>
              {profile.name.charAt(0).toUpperCase()}
            </Text>
          </View>
        </View>

        <Text style={styles.name}>{profile.name}</Text>
        <Text style={styles.userId}>ID: {profile.id}</Text>

        {profile.bio && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Bio</Text>
            <Text style={styles.bio}>{profile.bio}</Text>
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Member Since</Text>
          <Text style={styles.date}>
            {new Date(profile.createdAt).toLocaleDateString()}
          </Text>
        </View>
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
    alignItems: 'center',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#666',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  errorText: {
    fontSize: 18,
    color: '#f44336',
  },
  avatarContainer: {
    marginBottom: 24,
  },
  avatarPlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#6200ee',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#fff',
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  userId: {
    fontSize: 14,
    color: '#999',
    marginBottom: 32,
  },
  section: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  bio: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
  },
  date: {
    fontSize: 14,
    color: '#666',
  },
});

export default ProfileDetailScreen;

