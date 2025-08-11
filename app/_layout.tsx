import { DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Redirect, Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { View } from 'react-native';
import 'react-native-reanimated';

import { ErrorBoundary } from '@/components/ErrorBoundary';
import SplashScreen from '@/components/SplashScreen';
import { useTheme } from '@/hooks/useTheme';
import { OnboardingProvider, useOnboarding } from '../contexts/OnboardingContext';
import { SavedRoutinesProvider } from '../contexts/SavedRoutinesContext';
import { crashReporter } from '../services/crashReporting';
import { ReviewPromptStorage } from '../utils/storage';

// Initialize crash reporting
crashReporter.init();

function AppContent() {
  const { colors } = useTheme();
  const [showSplash, setShowSplash] = useState(true);
  const { hasCompletedOnboarding } = useOnboarding();
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  // Track launches and first launch date for review prompt
  React.useEffect(() => {
    (async () => {
      await ReviewPromptStorage.incrementLaunchCount();
      const firstLaunch = await ReviewPromptStorage.getFirstLaunchDate();
      if (!firstLaunch) {
        await ReviewPromptStorage.setFirstLaunchDate(new Date().toISOString());
      }
    })();
  }, []);

  if (!loaded) {
    return null;
  }

  if (showSplash) {
    return (
      <View style={{ flex: 1 }}>
        <SplashScreen onFinish={() => setShowSplash(false)} />
      </View>
    );
  }

  // Wait for onboarding status to be loaded
  if (hasCompletedOnboarding === null) {
    return (
      <View style={{ 
        flex: 1, 
        backgroundColor: colors.background, 
        justifyContent: 'center', 
        alignItems: 'center' 
      }}>
        {/* Loading state while checking onboarding status */}
      </View>
    );
  }

  return (
    <ThemeProvider value={DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="results" options={{ headerShown: false }} />
        <Stack.Screen name="symptoms" options={{ headerShown: false }} />
        <Stack.Screen name="saved" options={{ headerShown: false }} />
        <Stack.Screen name="saved-routine" options={{ headerShown: false }} />
        <Stack.Screen name="settings" options={{ headerShown: false }} />
        <Stack.Screen name="onboarding" options={{ headerShown: false }} />
        <Stack.Screen name="+not-found" options={{ headerShown: false }} />
      </Stack>
      <StatusBar style="dark" />
      
      {/* Redirect to onboarding if not completed */}
      {hasCompletedOnboarding === false && <Redirect href="/onboarding" />}
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <ErrorBoundary>
      <OnboardingProvider>
        <SavedRoutinesProvider>
          <AppContent />
        </SavedRoutinesProvider>
      </OnboardingProvider>
    </ErrorBoundary>
  );
}
