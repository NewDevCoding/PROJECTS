# Nearby Profiles - React Native App

A cross-platform mobile app that uses Bluetooth Low Energy (BLE) to discover and connect with nearby users. Users can create profiles, broadcast their presence via BLE beacons, and discover other users in their vicinity.

## 🎯 Features

- **User Profiles**: Create and manage your profile with name and bio
- **BLE Broadcasting**: Continuously broadcast your presence via Bluetooth LE beacons
- **BLE Scanning**: Discover nearby users in real-time
- **Live Updates**: Nearby users list updates automatically as new devices are detected
- **Profile Details**: View detailed profiles fetched from the backend API
- **Performance Optimized**: Throttled scanning, debounced updates, and profile caching

## 🏗️ Architecture

### Mobile App (React Native)
- **Framework**: React Native 0.73 + TypeScript
- **State Management**: Zustand
- **Navigation**: React Navigation
- **BLE**: react-native-ble-plx
- **Storage**: AsyncStorage
- **API**: Axios

### Backend (Node.js)
- **Framework**: Express.js
- **Storage**: JSON file (can be upgraded to SQLite)
- **Endpoints**:
  - `POST /api/profile` - Create profile
  - `GET /api/profile/:id` - Get profile by ID
  - `PUT /api/profile/:id` - Update profile

## 📁 Project Structure

```
nearbyProfiles/
├── src/
│   ├── screens/          # Screen components
│   │   ├── OnboardingScreen.tsx
│   │   ├── HomeScreen.tsx
│   │   ├── NearbyProfilesScreen.tsx
│   │   └── ProfileDetailScreen.tsx
│   ├── components/       # Reusable components
│   ├── store/            # Zustand state management
│   │   └── profileStore.ts
│   ├── ble/              # BLE modules
│   │   ├── bleAdvertiser.ts
│   │   └── bleScanner.ts
│   ├── api/              # API client
│   │   └── http.ts
│   ├── utils/            # Utility functions
│   │   ├── permissions.ts
│   │   └── uuid.ts
│   └── types/            # TypeScript types
│       └── index.ts
├── backend/              # Backend server
│   ├── server.js
│   └── package.json
├── android/              # Android native code
├── ios/                  # iOS native code
└── App.tsx               # Main app component
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- React Native development environment set up
- Android Studio (for Android development)
- Xcode (for iOS development, macOS only)
- Physical device with Bluetooth LE support (BLE doesn't work well on simulators)

### Installation

1. **Install dependencies**:
   ```bash
   cd nearbyProfiles
   npm install
   ```

2. **Install backend dependencies**:
   ```bash
   cd backend
   npm install
   ```

3. **Start the backend server**:
   ```bash
   cd backend
   npm start
   ```
   The server will run on `http://localhost:3000`

4. **For Android**:
   ```bash
   npm run android
   ```

5. **For iOS**:
   ```bash
   cd ios
   pod install
   cd ..
   npm run ios
   ```

## 📱 Usage

1. **First Launch**: Create your profile with name and optional bio
2. **Home Screen**: 
   - Toggle "Start Broadcasting" to begin advertising your presence
   - Toggle "Scan Now" to start discovering nearby users
3. **Nearby Users**: View all detected users sorted by signal strength
4. **Profile Details**: Tap any user to see their full profile

## 🔧 Configuration

### API Base URL

Update the API base URL in `src/api/http.ts`:

```typescript
const API_BASE_URL = __DEV__
  ? 'http://localhost:3000/api'
  : 'https://your-api-domain.com/api';
```

For Android emulator, use `http://10.0.2.2:3000/api` instead of `localhost`.

### BLE Manufacturer ID

Update the manufacturer ID in `src/utils/uuid.ts` and `src/ble/bleScanner.ts` to use your own identifier.

## ⚠️ Important Notes

### BLE Limitations

1. **Android**: Full BLE advertising support requires `react-native-ble-advertiser` or a custom native module. The current implementation provides the structure but may need native module integration.

2. **iOS**: iOS has limited BLE advertising support. Background advertising requires special entitlements and may need native implementation using CoreBluetooth.

3. **Simulators**: BLE doesn't work on simulators. You must test on physical devices.

### Permissions

The app requires the following permissions:
- **Android**: Bluetooth Scan, Advertise, Connect, and Location
- **iOS**: Bluetooth Always, Location When In Use

## 🛠️ Development

### Running the Development Server

```bash
npm start
```

### Building for Production

**Android**:
```bash
cd android
./gradlew assembleRelease
```

**iOS**:
```bash
cd ios
xcodebuild -workspace nearbyProfiles.xcworkspace -scheme nearbyProfiles -configuration Release
```

## 📝 TODO / Future Enhancements

- [ ] Implement native BLE advertising module for Android
- [ ] Add iOS CoreBluetooth native module for advertising
- [ ] Add profile image upload support
- [ ] Implement SQLite backend option
- [ ] Add user authentication
- [ ] Implement message/chat functionality
- [ ] Add distance estimation based on RSSI
- [ ] Implement background scanning
- [ ] Add push notifications for new nearby users

## 🐛 Troubleshooting

### BLE Not Working

1. Ensure Bluetooth is enabled on your device
2. Grant all required permissions
3. Make sure you're testing on a physical device (not simulator)
4. Check that the app has proper permissions in device settings

### API Connection Issues

1. For Android emulator, use `10.0.2.2` instead of `localhost`
2. Ensure the backend server is running
3. Check firewall settings
4. Verify the API base URL in `src/api/http.ts`

### Build Issues

1. Clear cache: `npm start -- --reset-cache`
2. Clean build folders:
   - Android: `cd android && ./gradlew clean`
   - iOS: `cd ios && rm -rf Pods Podfile.lock && pod install`

## 📄 License

MIT

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

