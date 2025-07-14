import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../hooks/useTheme';
import { FONT_SIZE, FONT_WEIGHT, SPACING } from '../../utils/constants';
import { haptics } from '../../utils/haptics';

interface ResultsHeaderProps {
  onShare: () => void;
}

/**
 * Enhanced header component for the results screen with modern design
 */
export const ResultsHeader: React.FC<ResultsHeaderProps> = ({ onShare }) => {
  const router = useRouter();
  const { colors } = useTheme();

  const handleBack = () => {
    haptics.button();
    router.back();
  };

  const handleShare = () => {
    haptics.button();
    onShare();
  };

  return (
    <SafeAreaView edges={['top']} style={{ backgroundColor: 'transparent' }}>
      <LinearGradient
        colors={['rgba(37, 99, 235, 0.1)', 'rgba(124, 58, 237, 0.05)', 'transparent']}
        style={styles.headerContainer}
      >
        <View style={styles.header}>
          <TouchableOpacity 
            style={[styles.iconButton, { backgroundColor: colors.surface }]} 
            onPress={handleBack}
            accessibilityLabel="Go back"
            accessibilityHint="Returns to the previous screen"
          >
            <Ionicons name="arrow-back" size={20} color={colors.text} />
          </TouchableOpacity>
          <Text style={[styles.centerHeader, { color: colors.text }]}>Your Personalized Routine</Text>
          <TouchableOpacity 
            style={[styles.iconButton, { backgroundColor: colors.surface }]} 
            onPress={handleShare}
            accessibilityLabel="Share routine"
            accessibilityHint="Shares your skincare routine"
          >
            <Ionicons name="share-outline" size={20} color={colors.text} />
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    paddingTop: SPACING.XL,
    paddingBottom: SPACING.LG,
    marginBottom: SPACING.MD,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.LG,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  titleContainer: {
    alignItems: 'center',
    flex: 1,
  },
  title: {
    fontSize: FONT_SIZE.LG,
    fontWeight: FONT_WEIGHT.MEDIUM,
    textAlign: 'center',
    marginBottom: 2,
  },
  subtitle: {
    fontSize: FONT_SIZE.XL,
    fontWeight: FONT_WEIGHT.BOLD,
    textAlign: 'center',
  },
  centerHeader: {
    flex: 1,
    textAlign: 'center',
    fontSize: FONT_SIZE.LG,
    fontWeight: FONT_WEIGHT.BOLD,
  },
}); 