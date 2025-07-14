import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { AppStorage } from '../utils/storage';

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
      const status = await AppStorage.getOnboardingStatus();
      setHasCompletedOnboarding(status);
    } catch (error) {
      console.error('Error checking onboarding status:', error);
      setHasCompletedOnboarding(false);
    }
  };

  const resetOnboarding = async () => {
    try {
      await AppStorage.setOnboardingStatus(false);
      setHasCompletedOnboarding(false);
    } catch (error) {
      console.error('Error resetting onboarding status:', error);
    }
  };

  const completeOnboarding = async () => {
    try {
      await AppStorage.setOnboardingStatus(true);
      setHasCompletedOnboarding(true);
    } catch (error) {
      console.error('Error completing onboarding:', error);
    }
  };

  useEffect(() => {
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