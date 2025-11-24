# Running on Android Device - Quick Guide

## Step 1: Authorize USB Debugging

Your device is detected but needs authorization:

1. **On your Android device**, you should see a popup: "Allow USB debugging?"
2. **Check "Always allow from this computer"**
3. **Tap "Allow" or "OK"**

If you don't see the popup:
- Go to Settings → Developer Options
- Revoke USB debugging authorizations
- Unplug and replug the USB cable
- The popup should appear again

## Step 2: Verify Device is Connected

Run this command to check:
```powershell
adb devices
```

You should see:
```
List of devices attached
R3CR3077Q8B    device
```
(Note: "device" instead of "unauthorized")

## Step 3: Start Backend Server

In Terminal 1:
```powershell
cd C:\Users\User\PROJECTS\nearbyProfiles\backend
npm start
```

Keep this running!

## Step 4: Start Metro Bundler

In Terminal 2:
```powershell
cd C:\Users\User\PROJECTS\nearbyProfiles
npm start
```

Keep this running! You'll see the Metro bundler interface.

## Step 5: Run the App

In Terminal 3:
```powershell
cd C:\Users\User\PROJECTS\nearbyProfiles
npm run android
```

The app will:
1. Build the Android APK
2. Install it on your device
3. Launch automatically

## Troubleshooting

### Device still shows "unauthorized"
- Revoke USB debugging authorizations on device
- Unplug/replug USB
- Try a different USB cable/port
- Make sure USB debugging is enabled

### "adb: command not found"
- Install Android Studio
- Add platform-tools to PATH:
  - Usually: `C:\Users\YourName\AppData\Local\Android\Sdk\platform-tools`

### Build fails
- Make sure you're in the project root
- Try: `cd android && ./gradlew clean && cd ..`
- Then: `npm run android`

### App installs but crashes
- Check Metro bundler is running
- Check backend server is running
- Check device logs: `adb logcat | findstr ReactNativeJS`

