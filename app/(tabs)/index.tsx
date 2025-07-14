import { useRouter } from 'expo-router';
import React from 'react';
import { CameraScreen } from '../../components/camera/CameraScreen';
import { useOnboarding } from '../../contexts/OnboardingContext';
import { haptics } from '../../utils/haptics';

/**
 * Main camera tab screen
 * Handles photo capture and navigation to symptoms
 */
export default function CameraTab() {
  const router = useRouter();
  const { resetOnboarding } = useOnboarding();

  const handlePhotosCaptured = (photos: string[]) => {
    // Store photos in global state or pass to next screen
    // For now, we'll navigate to symptoms
    router.push('/symptoms');
  };

  const handleTestOnboarding = () => {
    haptics.button();
    resetOnboarding();
    router.push('/onboarding');
  };

  return (
    <CameraScreen onPhotosCaptured={handlePhotosCaptured} />
  );
}
