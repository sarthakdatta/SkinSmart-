import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
    Animated,
    Platform,
    StyleSheet,
    TouchableOpacity,
    View,
} from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { CAMERA } from '../../utils/constants';

interface CameraControlsProps {
  capturedImages: string[];
  isCapturing: boolean;
  captureScale: Animated.Value;
  continueGlow: Animated.Value;
  onTakePicture: () => void;
  onSwitchCamera: () => void;
  onContinue: () => void;
}

/**
 * Bottom camera controls component
 */
export const CameraControls: React.FC<CameraControlsProps> = ({
  capturedImages,
  isCapturing,
  captureScale,
  continueGlow,
  onTakePicture,
  onSwitchCamera,
  onContinue,
}) => {
  const { colors } = useTheme();

  return (
    <View style={styles.bottomOverlay}>
      <View style={styles.bottomControlsRow}>
        {/* Switch camera button (left) */}
        <TouchableOpacity style={styles.switchButton} onPress={onSwitchCamera}>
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
            onPress={onTakePicture}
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
        {capturedImages.length >= CAMERA.MIN_PHOTOS ? (
          <Animated.View
            style={[
              styles.continueButtonContainer,
              {
                opacity: 1,
                transform: [{ scale: continueGlow }],
                shadowColor: colors.primary,
                shadowOffset: { width: 0, height: 0 },
                shadowOpacity: 0.5,
                shadowRadius: 12,
                elevation: 12,
              },
            ]}
          >
            <TouchableOpacity
              style={styles.continueButton}
              onPress={onContinue}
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
  );
};

const styles = StyleSheet.create({
  bottomOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 200,
    backgroundColor: 'rgba(0,0,0,0.3)',
    paddingBottom: Platform.OS === 'ios' ? 80 : 30,
    paddingHorizontal: 20,
    justifyContent: 'flex-end',
  },
  bottomControlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 20,
    marginTop: 40,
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
}); 