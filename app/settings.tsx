import { Ionicons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import * as StoreReview from 'expo-store-review';
import React, { useState } from 'react';
import { Alert, Linking, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RoutineCard } from '../components/settings/RoutineCard';
import { SettingsHeader } from '../components/settings/SettingsHeader';
import { AI_CONFIG } from '../config/ai';
import { useOnboarding } from '../contexts/OnboardingContext';
import { useSavedRoutines } from '../contexts/SavedRoutinesContext';
import { useTheme } from '../hooks/useTheme';
import { BORDER_RADIUS, FONT_SIZE, FONT_WEIGHT, SPACING } from '../utils/constants';
import { haptics } from '../utils/haptics';

export default function SettingsScreen() {
  const { savedRoutines, deleteRoutine } = useSavedRoutines();
  const [useRealAI, setUseRealAI] = useState(AI_CONFIG.USE_REAL_AI);
  const router = useRouter();
  const { resetOnboarding, hasCompletedOnboarding, checkOnboardingStatus } = useOnboarding();
  const { colors } = useTheme();

  const handleDeleteRoutine = async (routineId: string) => {
    haptics.button();
    Alert.alert(
      'Delete Routine',
      'Are you sure you want to delete this routine?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteRoutine(routineId);
            } catch (error) {
              Alert.alert('Error', 'Failed to delete routine. Please try again.');
            }
          }
        }
      ]
    );
  };

  const toggleRealAI = (value: boolean) => {
    haptics.button();
    setUseRealAI(value);
    Alert.alert(
      'AI Setting Updated',
      value ? 'Real AI recommendations enabled' : 'Using mock data (faster, no rate limits)',
      [{ text: 'OK' }]
    );
  };

  const handleResetOnboarding = () => {
    haptics.button();
    Alert.alert(
      'Reset Onboarding',
      `Current status: ${hasCompletedOnboarding === null ? 'Loading...' : hasCompletedOnboarding ? 'Completed' : 'Not completed'}\n\nThis will show the onboarding screens again. Continue?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: async () => {
            try {
              await resetOnboarding();
              Alert.alert(
                'Success', 
                'Onboarding has been reset. You will see the onboarding screens now.',
                [
                  {
                    text: 'OK',
                    onPress: () => router.replace('/(tabs)')
                  }
                ]
              );
            } catch (error) {
              Alert.alert('Error', 'Failed to reset onboarding status');
            }
          }
        }
      ]
    );
  };

  const checkCurrentStatus = async () => {
    await checkOnboardingStatus();
    Alert.alert(
      'Current Status',
      `Onboarding status: ${hasCompletedOnboarding === null ? 'Loading...' : hasCompletedOnboarding ? 'Completed' : 'Not completed'}`
    );
  };

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          <SettingsHeader />

          {/* Saved Routines Section */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name="bookmark" size={24} color={colors.primary} />
              <Text style={[styles.sectionTitle, { color: colors.text }]}>
                Saved Routines
              </Text>
              <TouchableOpacity 
                style={styles.viewAllButton}
                onPress={() => router.push('/saved')}
                accessibilityLabel="View all saved routines"
                accessibilityHint="Opens the saved routines screen"
              >
                <Text style={[styles.viewAllText, { color: colors.primary }]}>View All</Text>
                <Ionicons name="chevron-forward" size={16} color={colors.primary} />
              </TouchableOpacity>
            </View>
            
            {savedRoutines.length > 0 ? (
              savedRoutines.slice(0, 3).map((routine) => (
                <RoutineCard key={routine.id} routine={routine} onDelete={handleDeleteRoutine} />
              ))
            ) : (
              <View style={[styles.emptyState, { backgroundColor: colors.card, borderColor: colors.border }]}>
                <Ionicons name="bookmark-outline" size={48} color={colors.textSecondary} />
                <Text style={[styles.emptyStateText, { color: colors.text }]}>
                  No saved routines yet
                </Text>
                <Text style={[styles.emptyStateSubtext, { color: colors.textSecondary }]}>
                  Your saved routines will appear here
                </Text>
              </View>
            )}
          </View>

          {/* AI Settings Section */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name="sparkles" size={24} color={colors.primary} />
              <Text style={[styles.sectionTitle, { color: colors.text }]}>
                AI Settings
              </Text>
            </View>
            
            <View style={[styles.settingItem, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <View style={styles.settingInfo}>
                <Text style={[styles.settingTitle, { color: colors.text }]}>
                  Use Real AI
                </Text>
                <Text style={[styles.settingDescription, { color: colors.textSecondary }]}>
                  Enable real AI recommendations (may have rate limits)
                </Text>
              </View>
              <Switch
                value={useRealAI}
                onValueChange={toggleRealAI}
                trackColor={{ false: colors.surface, true: colors.primary }}
                thumbColor={useRealAI ? 'white' : colors.textSecondary}
                accessibilityLabel="Toggle real AI recommendations"
                accessibilityHint="Enables or disables real AI recommendations"
              />
            </View>
          </View>

          {/* Developer Settings Section */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name="construct" size={24} color={colors.primary} />
              <Text style={[styles.sectionTitle, { color: colors.text }]}>
                Developer Settings
              </Text>
            </View>
            
            <TouchableOpacity
              style={[styles.settingItem, { backgroundColor: colors.card, borderColor: colors.border }]}
              onPress={checkCurrentStatus}
              accessibilityLabel="Check onboarding status"
              accessibilityHint="Shows the current onboarding completion status"
            >
              <View style={styles.settingInfo}>
                <Text style={[styles.settingTitle, { color: colors.text }]}>
                  Check Onboarding Status
                </Text>
                <Text style={[styles.settingDescription, { color: colors.textSecondary }]}>
                  Current: {hasCompletedOnboarding === null ? 'Loading...' : hasCompletedOnboarding ? 'Completed' : 'Not completed'}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.settingItem, { backgroundColor: colors.card, borderColor: colors.border }]}
              onPress={handleResetOnboarding}
              accessibilityLabel="Reset onboarding"
              accessibilityHint="Resets the onboarding status to show onboarding screens again"
            >
              <View style={styles.settingInfo}>
                <Text style={[styles.settingTitle, { color: colors.error }]}>
                  Reset Onboarding
                </Text>
                <Text style={[styles.settingDescription, { color: colors.textSecondary }]}>
                  Show onboarding screens again
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>

          {/* App Info Section */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name="information-circle" size={24} color={colors.primary} />
              <Text style={[styles.sectionTitle, { color: colors.text }]}>App Info</Text>
            </View>
            {/* Feedback and Rate Us Buttons */}
            <TouchableOpacity
              style={[styles.settingItem, { backgroundColor: colors.card, borderColor: colors.border }]}
              onPress={() => Linking.openURL('mailto:skinsmart96@gmail.com?subject=SkinSmart App Feedback')}
              accessibilityLabel="Send Feedback"
              accessibilityHint="Opens your email app to send feedback"
            >
              <View style={styles.settingInfo}>
                <Text style={[styles.settingTitle, { color: colors.primary }]}>Send Feedback</Text>
                <Text style={[styles.settingDescription, { color: colors.textSecondary }]}>Email us your thoughts or report a bug</Text>
              </View>
              <Ionicons name="mail" size={20} color={colors.primary} />
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.settingItem, { backgroundColor: colors.card, borderColor: colors.border }]}
              onPress={async () => {
                if (await StoreReview.isAvailableAsync()) {
                  StoreReview.requestReview();
                } else {
                  Alert.alert('Not Supported', 'App Store review is not available on this device.');
                }
              }}
              accessibilityLabel="Rate Us"
              accessibilityHint="Opens the App Store review prompt"
            >
              <View style={styles.settingInfo}>
                <Text style={[styles.settingTitle, { color: colors.primary }]}>Rate Us</Text>
                <Text style={[styles.settingDescription, { color: colors.textSecondary }]}>Leave a review on the App Store</Text>
              </View>
              <Ionicons name="star" size={20} color={colors.primary} />
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  section: {
    marginBottom: SPACING.XL,
    paddingHorizontal: SPACING.LG,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.MD,
    gap: SPACING.SM,
  },
  sectionTitle: {
    fontSize: FONT_SIZE.LG,
    fontWeight: FONT_WEIGHT.SEMIBOLD,
    flex: 1,
  },
  viewAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.XS,
  },
  viewAllText: {
    fontSize: FONT_SIZE.SM,
    fontWeight: FONT_WEIGHT.MEDIUM,
  },
  emptyState: {
    alignItems: 'center',
    padding: SPACING.XL,
    borderRadius: BORDER_RADIUS.LG,
    borderWidth: 1,
    borderStyle: 'dashed',
  },
  emptyStateText: {
    fontSize: FONT_SIZE.LG,
    fontWeight: FONT_WEIGHT.MEDIUM,
    marginTop: SPACING.MD,
    marginBottom: SPACING.XS,
  },
  emptyStateSubtext: {
    fontSize: FONT_SIZE.SM,
    textAlign: 'center',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SPACING.LG,
    borderRadius: BORDER_RADIUS.LG,
    borderWidth: 1,
    marginBottom: SPACING.SM,
  },
  settingInfo: {
    flex: 1,
    marginRight: SPACING.MD,
  },
  settingTitle: {
    fontSize: FONT_SIZE.MD,
    fontWeight: FONT_WEIGHT.MEDIUM,
    marginBottom: SPACING.XS,
  },
  settingDescription: {
    fontSize: FONT_SIZE.SM,
    lineHeight: 18,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SPACING.LG,
    borderRadius: BORDER_RADIUS.LG,
    borderWidth: 1,
    marginBottom: SPACING.SM,
  },
  infoLabel: {
    fontSize: FONT_SIZE.SM,
  },
  infoValue: {
    fontSize: FONT_SIZE.SM,
    fontWeight: FONT_WEIGHT.MEDIUM,
  },
}); 