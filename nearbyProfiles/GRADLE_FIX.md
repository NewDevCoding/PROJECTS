# Fixing Gradle Build Issues on Windows

## The Problem
Gradle can't move temporary files due to Windows file locking (antivirus, permissions, or file system issues).

## Solutions (Try in order)

### Solution 1: Exclude Project Folder from Windows Defender
1. Open **Windows Security** → **Virus & threat protection**
2. Click **Manage settings** under Virus & threat protection settings
3. Scroll to **Exclusions** → **Add or remove exclusions**
4. Add folder: `C:\Users\User\PROJECTS\nearbyProfiles`
5. Also add: `C:\Users\User\.gradle` (Gradle cache folder)

### Solution 2: Run as Administrator
1. Close all terminals
2. Right-click PowerShell → **Run as Administrator**
3. Navigate to project and try again:
   ```powershell
   cd C:\Users\User\PROJECTS\nearbyProfiles
   npm run android
   ```

### Solution 3: Clean Everything and Retry
```powershell
cd C:\Users\User\PROJECTS\nearbyProfiles\android

# Stop all Gradle daemons
.\gradlew.bat --stop

# Kill any Java processes
Get-Process | Where-Object { $_.ProcessName -like "*java*" } | Stop-Process -Force

# Delete Gradle cache
Remove-Item -Recurse -Force .gradle -ErrorAction SilentlyContinue

# Clean build
.\gradlew.bat clean

# Try building again
cd ..
npm run android
```

### Solution 4: Use Gradle Wrapper with Different Options
```powershell
cd C:\Users\User\PROJECTS\nearbyProfiles\android
.\gradlew.bat --no-daemon clean assembleDebug
```

### Solution 5: Move Project to Shorter Path
If your path is very long, try moving the project to:
```
C:\Projects\nearbyProfiles
```

### Solution 6: Disable Real-time Protection Temporarily
1. Windows Security → Virus & threat protection
2. Manage settings → Temporarily turn off real-time protection
3. Try building
4. **Remember to turn it back on!**

## Quick Fix Command
Run this all-in-one fix:
```powershell
cd C:\Users\User\PROJECTS\nearbyProfiles\android
.\gradlew.bat --stop
Get-Process | Where-Object { $_.ProcessName -like "*java*" } | Stop-Process -Force -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force .gradle -ErrorAction SilentlyContinue
cd ..
npm run android
```


