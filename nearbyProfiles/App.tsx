import React, {useEffect} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import {StatusBar, Platform} from 'react-native';
import {GestureHandlerRootView} from 'react-native-gesture-handler';

import OnboardingScreen from './src/screens/OnboardingScreen';
import HomeScreen from './src/screens/HomeScreen';
import NearbyProfilesScreen from './src/screens/NearbyProfilesScreen';
import ProfileDetailScreen from './src/screens/ProfileDetailScreen';
import {useProfileStore} from './src/store/profileStore';
import {checkPermissions} from './src/utils/permissions';

const Stack = createStackNavigator();

function App(): React.JSX.Element {
  const {hasProfile, loadProfile} = useProfileStore();

  useEffect(() => {
    loadProfile();
    checkPermissions();
  }, [loadProfile]);

  return (
    <GestureHandlerRootView style={{flex: 1}}>
      <NavigationContainer>
        <StatusBar
          barStyle={Platform.OS === 'ios' ? 'dark-content' : 'light-content'}
        />
        <Stack.Navigator
          screenOptions={{
            headerStyle: {
              backgroundColor: '#6200ee',
            },
            headerTintColor: '#fff',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          }}>
          {!hasProfile ? (
            <Stack.Screen
              name="Onboarding"
              component={OnboardingScreen}
              options={{headerShown: false}}
            />
          ) : (
            <>
              <Stack.Screen
                name="Home"
                component={HomeScreen}
                options={{title: 'Nearby Profiles'}}
              />
              <Stack.Screen
                name="NearbyProfiles"
                component={NearbyProfilesScreen}
                options={{title: 'Nearby Users'}}
              />
              <Stack.Screen
                name="ProfileDetail"
                component={ProfileDetailScreen}
                options={{title: 'Profile'}}
              />
            </>
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}

export default App;

