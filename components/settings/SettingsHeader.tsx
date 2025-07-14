import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { FONT_SIZE, FONT_WEIGHT, SPACING } from '../../utils/constants';
import { haptics } from '../../utils/haptics';

/**
 * Header component for the settings screen
 */
export const SettingsHeader: React.FC = () => {
  const router = useRouter();
  const { colors } = useTheme();

  const handleBack = () => {
    haptics.button();
    router.back();
  };

  return (
    <View style={styles.header}>
      <TouchableOpacity 
        style={[styles.backButton, { backgroundColor: colors.primary + '15' }]} 
        onPress={handleBack}
        accessibilityLabel="Go back"
        accessibilityHint="Returns to the previous screen"
      >
        <Ionicons name="arrow-back" size={24} color={colors.text} />
      </TouchableOpacity>
      
      <Text style={[styles.title, { color: colors.text }]}>
        Settings
      </Text>
      
      <View style={styles.placeholder} />
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.LG,
    paddingVertical: SPACING.MD,
    marginBottom: SPACING.MD,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: FONT_SIZE.XL,
    fontWeight: FONT_WEIGHT.BOLD,
    textAlign: 'center',
  },
  placeholder: {
    width: 44,
  },
}); 