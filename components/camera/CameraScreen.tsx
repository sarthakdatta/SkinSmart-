import { CameraView, useCameraPermissions } from 'expo-camera';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
    Alert,
    Animated,
    StatusBar,
    StyleSheet,
    View
} from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { CAMERA } from '../../utils/constants';
import { haptics } from '../../utils/haptics';
import { CameraControls } from './CameraControls';
import { CameraOverlay } from './CameraOverlay';
import { CameraPermissionRequest } from './CameraPermissionRequest';

interface CameraScreenProps {
  onPhotosCaptured: (photos: string[]) => void;
}

/**
 * Main camera screen component for capturing skin photos
 */
export const CameraScreen: React.FC<CameraScreenProps> = ({ onPhotosCaptured }) => {
  const { colors } = useTheme();
  const router = useRouter();
  
  // Camera state
  const [capturedImages, setCapturedImages] = useState<string[]>([]);
  const [isCapturing, setIsCapturing] = useState(false);
  const [cameraType, setCameraType] = useState<'front' | 'back'>('front');
  const cameraRef = useRef<CameraView>(null);
  
  // Camera permissions
  const [permission, requestPermission] = useCameraPermissions();
  
  // Animation values
  const captureScale = useRef(new Animated.Value(1)).current;
  const progressOpacity = useRef(new Animated.Value(0)).current;
  const continueGlow = useRef(new Animated.Value(1)).current;

  // Animate progress dots when photos are taken
  useEffect(() => {
    if (capturedImages.length > 0) {
      Animated.timing(progressOpacity, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start();
    }
  }, [capturedImages.length]);

  // Glowing animation for continue button
  useEffect(() => {
    if (capturedImages.length >= CAMERA.MIN_PHOTOS) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(continueGlow, {
            toValue: 1.12,
            duration: 900,
            useNativeDriver: true,
          }),
          Animated.timing(continueGlow, {
            toValue: 1,
            duration: 900,
            useNativeDriver: true,
          })
        ])
      ).start();
    } else {
      continueGlow.setValue(1);
    }
  }, [capturedImages.length]);

  const takePicture = async () => {
    if (isCapturing || !cameraRef.current || !permission?.granted) return;

    setIsCapturing(true);
    haptics.camera();

    // Animate capture button
    Animated.sequence([
      Animated.timing(captureScale, {
        toValue: 0.8,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(captureScale, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      })
    ]).start();

    try {
      const photo = await cameraRef.current.takePictureAsync({
        quality: CAMERA.PHOTO_QUALITY,
        base64: true,
        skipProcessing: false,
      });

      setCapturedImages(prev => [...prev, photo.uri]);
    } catch (error) {
      console.error('Error taking picture:', error);
      Alert.alert('Error', 'Failed to take picture. Please try again.');
    } finally {
      setIsCapturing(false);
    }
  };

  const switchCamera = () => {
    haptics.switch();
    setCameraType(current => current === 'front' ? 'back' : 'front');
  };

  const handleContinue = () => {
    haptics.camera();
    onPhotosCaptured(capturedImages);
  };

  const handleSettingsPress = () => {
    haptics.button();
    router.push('/settings');
  };

  const handleSavedPress = () => {
    haptics.button();
    router.push('/saved');
  };

  // Show loading state while checking permissions
  if (!permission) {
    return <CameraPermissionRequest type="loading" />;
  }

  // Show permission denied state
  if (!permission.granted) {
    return (
      <CameraPermissionRequest
        type="denied"
        onRequestPermission={requestPermission}
      />
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />

      <CameraView
        ref={cameraRef}
        style={styles.camera}
        facing={cameraType}
        ratio={CAMERA.ASPECT_RATIO}
        autofocus="on"
      >
        {/* Top overlay with logo and controls */}
        <CameraOverlay
          capturedImages={capturedImages}
          progressOpacity={progressOpacity}
          onSettingsPress={handleSettingsPress}
          onSavedPress={handleSavedPress}
        />

        {/* Bottom controls */}
        <CameraControls
          capturedImages={capturedImages}
          isCapturing={isCapturing}
          captureScale={captureScale}
          continueGlow={continueGlow}
          onTakePicture={takePicture}
          onSwitchCamera={switchCamera}
          onContinue={handleContinue}
        />
      </CameraView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  camera: {
    flex: 1,
  },
}); 