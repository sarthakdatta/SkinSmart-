import { Ionicons } from '@expo/vector-icons';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
    Alert,
    Animated,
    Dimensions,
    Platform,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { useOnboarding } from '../../contexts/OnboardingContext';
import { useThemeColor } from '../../hooks/useThemeColor';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

export default function CameraScreen() {
  const [capturedImages, setCapturedImages] = useState<string[]>([]);
  const [isCapturing, setIsCapturing] = useState(false);
  const [cameraType, setCameraType] = useState<'front' | 'back'>('front');
  const cameraRef = useRef<CameraView>(null);
  const router = useRouter();
  const { resetOnboarding } = useOnboarding();

  // Get camera permissions
  const [permission, requestPermission] = useCameraPermissions();

  // Animation values
  const captureScale = useRef(new Animated.Value(1)).current;
  const progressOpacity = useRef(new Animated.Value(0)).current;
  const continueGlow = useRef(new Animated.Value(1)).current;

  const backgroundColor = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');
  const purpleColor = '#5493eb';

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
    if (capturedImages.length >= 3) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(continueGlow, {
            toValue: 1.12, // More subtle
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
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);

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
        quality: 0.9,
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
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setCameraType(current =>
      current === 'front' ? 'back' : 'front'
    );
  };

  const handleContinue = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    router.push('/symptoms');
  };

  const testOnboarding = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    resetOnboarding();
    router.push('/onboarding');
  };

  // Show loading state while checking permissions
  if (!permission) {
    return (
      <View style={styles.loadingContainer}>
        <StatusBar barStyle="light-content" backgroundColor="#000" />
        <View style={styles.loadingContent}>
          <View style={styles.loadingSpinner}>
            <Ionicons name="camera" size={32} color="#5493eb" />
          </View>
          <Text style={styles.loadingText}>Initializing camera...</Text>
        </View>
      </View>
    );
  }

  // Show permission denied state
  if (!permission.granted) {
    return (
      <View style={styles.permissionContainer}>
        <StatusBar barStyle="light-content" backgroundColor="#000" />
        <View style={styles.permissionContent}>
          <View style={styles.permissionIcon}>
            <Ionicons name="camera" size={80} color="rgba(255,255,255,0.3)" />
          </View>
          <Text style={styles.permissionTitle}>Camera Access Required</Text>
          <Text style={styles.permissionSubtitle}>
            SkinSmart needs camera access to analyze your skin and provide personalized recommendations.
          </Text>
          <TouchableOpacity style={styles.permissionButton} onPress={requestPermission}>
            <Text style={styles.permissionButtonText}>Enable Camera Access</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />

      <CameraView
        ref={cameraRef}
        style={styles.camera}
        facing={cameraType}
        ratio="4:3"
        autofocus="on"
      >
        {/* Top overlay */}
        <View style={styles.topOverlay}>
          <View style={styles.topControls}>
            <View style={styles.logoContainer}>
              <Text style={styles.logo}>SkinSmart</Text>
              <View style={styles.logoBadge}>
                <Text style={styles.logoBadgeText}>AI</Text>
              </View>
            </View>

            <View style={styles.rightControls}>
              <TouchableOpacity
                style={styles.iconButton}
                onPress={() => router.push('/saved')}
              >
                <Ionicons name="bookmark" size={24} color="white" />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.iconButton}
                onPress={() => router.push('/settings')}
              >
                <Ionicons name="settings" size={24} color="white" />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.iconButton}
                onPress={testOnboarding}
              >
                <Ionicons name="refresh" size={24} color="red" />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Progress indicator */}
        <Animated.View style={[styles.progressOverlay, { opacity: progressOpacity }]}>
          <View style={styles.progressDots}>
            {Array.from({ length: Math.max(3, capturedImages.length) }).map((_, index) => (
              <View
                key={index}
                style={[
                  styles.progressDot,
                  {
                    backgroundColor:
                      index < capturedImages.length ? purpleColor : 'rgba(255,255,255,0.3)',
                    transform: [{ scale: index < capturedImages.length ? 1.2 : 1 }]
                  }
                ]}
              />
            ))}
          </View>
          <Text style={styles.progressText}>
            {capturedImages.length} photo{capturedImages.length === 1 ? '' : 's'}
          </Text>
        </Animated.View>

        {/* Glowing continue button after 3 photos */}
        {/* This block is now handled by the continueButtonContainer in the bottom overlay */}

        {/* Bottom overlay */}
        <View style={styles.bottomOverlay}>
          <View style={styles.bottomControlsRow}>
            {/* Switch camera button (left) */}
            <TouchableOpacity style={styles.switchButton} onPress={switchCamera}>
              <View style={styles.switchButtonInner}>
                <Ionicons name="camera-reverse" size={24} color="white" />
              </View>
            </TouchableOpacity>

            {/* Centered capture button */}
            <Animated.View style={[styles.captureButtonContainer, { transform: [{ scale: captureScale }] }]}> 
              <TouchableOpacity
                style={[
                  styles.captureButton,
                  isCapturing && styles.captureButtonActive
                ]}
                onPress={takePicture}
                disabled={isCapturing}
                activeOpacity={0.8}
              >
                <View style={styles.captureButtonOuter} />
                <View style={[
                  styles.captureButtonInner,
                  isCapturing && styles.captureButtonInnerActive
                ]} />
              </TouchableOpacity>
            </Animated.View>

            {/* Continue button (right) */}
            {capturedImages.length >= 3 ? (
              <Animated.View
                style={[
                  styles.continueButtonContainer,
                  {
                    opacity: 1,
                    transform: [{ scale: continueGlow }],
                    shadowColor: purpleColor,
                    shadowOffset: { width: 0, height: 0 },
                    shadowOpacity: 0.5,
                    shadowRadius: 12,
                    elevation: 12,
                  },
                ]}
              >
                <TouchableOpacity
                  style={styles.continueButton}
                  onPress={handleContinue}
                  activeOpacity={0.8}
                >
                  <Ionicons name="arrow-forward" size={32} color="white" />
                </TouchableOpacity>
              </Animated.View>
            ) : (
              // Placeholder to keep spacing
              <View style={styles.continueButtonPlaceholder} />
            )}
          </View>
        </View>
      </CameraView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  camera: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingContent: {
    alignItems: 'center',
  },
  loadingSpinner: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(84, 147, 235, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  loadingText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '500',
  },
  permissionContainer: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  permissionContent: {
    alignItems: 'center',
    maxWidth: 300,
  },
  permissionIcon: {
    marginBottom: 30,
  },
  permissionTitle: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
  },
  permissionSubtitle: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 30,
  },
  permissionButton: {
    backgroundColor: '#5493eb',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 25,
  },
  permissionButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  topOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 120,
    backgroundColor: 'rgba(0,0,0,0.3)',
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingHorizontal: 20,
  },
  topControls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logo: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  logoBadge: {
    backgroundColor: '#5493eb',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    marginLeft: 8,
  },
  logoBadgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  rightControls: {
    flexDirection: 'row',
    gap: 16,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  progressOverlay: {
    position: 'absolute',
    top: 140,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  progressDots: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 8,
  },
  progressDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  progressText: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
    fontWeight: '500',
  },
  bottomOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 200,
    backgroundColor: 'rgba(0,0,0,0.3)',
    paddingBottom: Platform.OS === 'ios' ? 80 : 30, // less padding at the bottom
    paddingHorizontal: 20,
    justifyContent: 'flex-end',
  },
  bottomControlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 20,
    marginTop: 40, // move controls further down
  },
  switchButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  switchButtonInner: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(84, 147, 235, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  captureButtonContainer: {
    alignItems: 'center',
  },
  captureButton: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: 'white',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  captureButtonActive: {
    backgroundColor: 'rgba(255,255,255,0.4)',
    transform: [{ scale: 0.95 }],
  },
  captureButtonOuter: {
    position: 'absolute',
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  captureButtonInner: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  captureButtonInnerActive: {
    backgroundColor: 'rgba(255,255,255,0.9)',
  },
  placeholder: {
    width: 56,
    height: 56,
  },
  continueButtonContainer: {
    shadowColor: '#5493eb',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 12,
  },
  continueButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#5493eb',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#5493eb',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 12,
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  continueButtonPlaceholder: {
    width: 56,
    height: 56,
  },
  captureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 24,
  },
  captureRowCentered: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 24,
  },
  captureButtonAbsoluteContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  continueButtonAbsolute: {
    position: 'absolute',
    left: '60%', // slightly to the right of center
    top: '50%',
    transform: [{ translateY: -28 }], // half of button height
    zIndex: 10,
    marginLeft: 32,
    shadowColor: '#5493eb',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 12,
  },
});
