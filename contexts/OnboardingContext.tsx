import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';

interface OnboardingContextType {
  hasCompletedOnboarding: boolean | null;
  checkOnboardingStatus: () => Promise<void>;
  resetOnboarding: () => Promise<void>;
  completeOnboarding: () => Promise<void>;
}

const OnboardingContext = createContext<OnboardingContextType | undefined>(undefined);

export const useOnboarding = () => {
  const context = useContext(OnboardingContext);
  if (context === undefined) {
    throw new Error('useOnboarding must be used within an OnboardingProvider');
  }
  return context;
};

interface OnboardingProviderProps {
  children: ReactNode;
}

export const OnboardingProvider: React.FC<OnboardingProviderProps> = ({ children }) => {
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState<boolean | null>(null);

  const checkOnboardingStatus = async () => {
    try {
      console.log('🔍 Checking onboarding status...');
      const status = await AsyncStorage.getItem('hasCompletedOnboarding');
      console.log('📱 Onboarding status from AsyncStorage:', status);
      const isCompleted = status === 'true';
      console.log('✅ Setting onboarding status to:', isCompleted);
      setHasCompletedOnboarding(isCompleted);
    } catch (error) {
      console.error('❌ Error checking onboarding status:', error);
      setHasCompletedOnboarding(false);
    }
  };

  const resetOnboarding = async () => {
    try {
      console.log('🔄 Resetting onboarding...');
      await AsyncStorage.removeItem('hasCompletedOnboarding');
      console.log('✅ Onboarding reset successfully');
      setHasCompletedOnboarding(false);
    } catch (error) {
      console.error('❌ Error resetting onboarding status:', error);
    }
  };

  const completeOnboarding = async () => {
    try {
      console.log('🎉 Completing onboarding...');
      await AsyncStorage.setItem('hasCompletedOnboarding', 'true');
      console.log('✅ Onboarding completed successfully');
      setHasCompletedOnboarding(true);
    } catch (error) {
      console.error('❌ Error completing onboarding:', error);
    }
  };

  useEffect(() => {
    console.log('🚀 OnboardingProvider mounted, checking status...');
    checkOnboardingStatus();
  }, []);

  const value = {
    hasCompletedOnboarding,
    checkOnboardingStatus,
    resetOnboarding,
    completeOnboarding,
  };

  return (
    <OnboardingContext.Provider value={value}>
      {children}
    </OnboardingContext.Provider>
  );
}; 