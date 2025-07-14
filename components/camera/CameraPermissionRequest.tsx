import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { useTheme } from '../../hooks/useTheme';

interface CameraPermissionRequestProps {
  type: 'loading' | 'denied';
  onRequestPermission?: () => void;
}

/**
 * Camera permission request component
 */
export const CameraPermissionRequest: React.FC<CameraPermissionRequestProps> = ({
  type,
  onRequestPermission,
}) => {
  const { colors } = useTheme();

  if (type === 'loading') {
    return (
      <View style={styles.loadingContainer}>
        <StatusBar barStyle="light-content" backgroundColor="#000" />
        <View style={styles.loadingContent}>
          <View style={styles.loadingSpinner}>
            <Ionicons name="camera" size={32} color={colors.primary} />
          </View>
          <Text style={styles.loadingText}>Initializing camera...</Text>
        </View>
      </View>
    );
  }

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
        <TouchableOpacity 
          style={[styles.permissionButton, { backgroundColor: colors.primary }]} 
          onPress={onRequestPermission}
        >
          <Text style={styles.permissionButtonText}>Enable Camera Access</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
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
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 25,
  },
  permissionButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
}); 