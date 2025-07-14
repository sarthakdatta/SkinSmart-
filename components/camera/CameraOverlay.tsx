import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
    Animated,
    Platform,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { CAMERA } from '../../utils/constants';

interface CameraOverlayProps {
  capturedImages: string[];
  progressOpacity: Animated.Value;
  onSettingsPress: () => void;
  onSavedPress: () => void;
}

/**
 * Top camera overlay component with logo and progress indicators
 */
export const CameraOverlay: React.FC<CameraOverlayProps> = ({
  capturedImages,
  progressOpacity,
  onSettingsPress,
  onSavedPress,
}) => {
  const { colors } = useTheme();

  return (
    <>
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
              onPress={onSavedPress}
            >
              <Ionicons name="bookmark" size={24} color="white" />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.iconButton}
              onPress={onSettingsPress}
            >
              <Ionicons name="settings" size={24} color="white" />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Progress indicator */}
      <Animated.View style={[styles.progressOverlay, { opacity: progressOpacity }]}>
        <View style={styles.progressDots}>
          {Array.from({ length: Math.max(CAMERA.MIN_PHOTOS, capturedImages.length) }).map((_, index) => (
            <View
              key={index}
              style={[
                styles.progressDot,
                {
                  backgroundColor:
                    index < capturedImages.length ? colors.primary : 'rgba(255,255,255,0.3)',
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
    </>
  );
};

const styles = StyleSheet.create({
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
}); 