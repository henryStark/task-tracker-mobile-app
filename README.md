# Task Tracker App

A simple, elegant task management application built with React Native and Expo. Keep track of your daily tasks with a clean, intuitive interface.

## 🚀 Live Demo & Submission

### Repository
- **GitHub Repository**: [https://github.com/henryStark/task-tracker-app](https://github.com/henryStark/task-tracker-app)
- **Live Demo**: Scan the QR code below or visit the Expo link

### Quick Test Instructions
1. Install [Expo Go](https://expo.dev/go) on your mobile device
2. Visit the repository and follow the installation steps
3. Run `npm start` and scan the QR code
4. Test all features: add tasks, mark complete, delete, and filter

---

## Features

- ✅ Add new tasks quickly
- 🔄 Mark tasks as complete/incomplete
- 🗑️ Delete tasks you no longer need
- 🔍 Filter tasks by status (All, Active, Completed)
- 💾 Automatic local storage persistence
- 📱 Cross-platform (iOS, Android, Web)
- 🎨 Beautiful, responsive design with custom fonts

## Screenshots

### Main Interface
![Task Tracker App Screenshot](./screenshots/app-screenshot.png)

*The Task Tracker app showing the main interface with task input field, filter buttons (All, Active, Completed), and a list of tasks. The screenshot demonstrates one completed task (task-1) and two active tasks (Task 4, Task 5) with delete functionality.*

## Prerequisites

Before running this app, make sure you have the following installed:

- [Node.js](https://nodejs.org/) (version 18 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [Expo CLI](https://docs.expo.dev/get-started/installation/) (optional but recommended)

### For Testing on Physical Devices

- **Expo Go App**: Download the latest version from [expo.dev/go](https://expo.dev/go)
  - iOS: Available on the App Store
  - Android: Available on Google Play Store

## Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/henryStark/task-tracker-app.git
   cd task-tracker-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```
   
   Or if you prefer yarn:
   ```bash
   yarn install
   ```
## Running the App

### Development Mode

Start the Expo development server:

```bash
npm start
```

This will open the Expo DevTools in your browser with a QR code. From there, you can:

#### Option 1: Run on Physical Device (Recommended for Testing)

1. **Install Expo Go**: Download the latest version from [expo.dev/go](https://expo.dev/go)
   - **iOS**: Search "Expo Go" in the App Store
   - **Android**: Search "Expo Go" in Google Play Store

2. **Connect to the same network**: Make sure your phone and computer are on the same Wi-Fi network

3. **Scan the QR code**:
   - **iOS**: Open the Camera app and point it at the QR code, then tap the notification
   - **Android**: Open the Expo Go app and tap "Scan QR Code"

4. **Start testing**: The app will load directly on your phone for real device testing

#### Option 2: Run on Simulators/Emulators

- **iOS Simulator**: Press `i` or click "Run on iOS simulator" (macOS only)
- **Android Emulator**: Press `a` or click "Run on Android device/emulator"
## Testing the App

### Quick Start with Expo Go

The fastest way to test this app is using Expo Go on your phone:

1. **Download Expo Go**: Visit [expo.dev/go](https://expo.dev/go) and install the app
2. **Clone and setup**: 
   ```bash
   git clone https://github.com/henryStark/task-tracker-app.git
   cd task-tracker-app
   npm install
   ```
3. **Start development server**: `npm start`
4. **Scan QR code**: Use your phone's camera (iOS) or Expo Go app (Android)
5. **Test immediately**: The app loads instantly on your device

### Manual Testing

1. **Add Tasks**: Use the input field at the top to add new tasks
2. **Toggle Completion**: Tap the checkbox next to any task to mark it complete/incomplete
3. **Delete Tasks**: Tap the trash icon to delete a task
4. **Filter Tasks**: Use the filter buttons (All, Active, Completed) to view different task states
5. **Persistence**: Close and reopen the app to verify tasks are saved

### Property-Based Testing` or click "Run in web browser"
- **Run on Physical Device**: Scan the QR code with the Expo Go app

### Platform-Specific Commands

```bash
# iOS
npm run ios

# Android
npm run android
```

## Testing

### Manual Testing

1. **Add Tasks**: Use the input field at the top to add new tasks
2. **Toggle Completion**: Tap the checkbox next to any task to mark it complete/incomplete
3. **Delete Tasks**: Tap the trash icon to delete a task
4. **Filter Tasks**: Use the filter buttons (All, Active, Completed) to view different task states
5. **Persistence**: Close and reopen the app to verify tasks are saved

## Technologies Used

- **React Native**: Cross-platform mobile development
- **Expo**: Development platform and tools
- **TypeScript**: Type-safe JavaScript
- **AsyncStorage**: Local data persistence
- **Expo Vector Icons**: Icon library
- **Custom Fonts**: Montserrat font family

## Configuration

### Fonts

The app uses the Montserrat font family. Fonts are loaded from `src/assets/Montserrat/` and include:
- Regular
- Medium
- SemiBold
- Bold

### Storage

Tasks are automatically saved to device storage using AsyncStorage. No additional configuration required.

## Troubleshooting

### Common Issues

1. **"Cannot find module '@expo/vector-icons'"**
   ```bash
   npm install @expo/vector-icons
### Development Tips

- **Testing on Real Devices**: Use Expo Go for the most accurate testing experience
- **Network Issues**: Use `npx expo start --tunnel` if you're on different networks
- **QR Code Not Working**: Try typing the URL manually in Expo Go
- **Reload App**: Shake your device or press `Ctrl+R` (Android) / `Cmd+R` (iOS) to reload
- **Developer Menu**: Shake device or press `Ctrl+M` (Android) / `Cmd+D` (iOS)
- **Debug Remote JS**: Enable in development menu for better debugging experience
- **Clear Cache**: Use `npx expo start --clear` if experiencing bundling issues
   ```
### Development Tips

- Use `npx expo start --tunnel` for testing on physical devices over different networks
- Enable "Debug Remote JS" in development for better debugging experience
- Use Flipper or React Native Debugger for advanced debugging


## Acknowledgments

- Built with [Expo](https://expo.dev/)
- Icons from [Expo Vector Icons](https://icons.expo.fyi/)
- Fonts from [Google Fonts - Montserrat](https://fonts.google.com/specimen/Montserrat)