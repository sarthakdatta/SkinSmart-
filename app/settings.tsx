import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Stack, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { AI_CONFIG } from '../config/ai';
import { useOnboarding } from '../contexts/OnboardingContext';
import { useSavedRoutines } from '../contexts/SavedRoutinesContext';
import { useTheme } from '../hooks/useTheme';

export default function SettingsScreen() {
  const { savedRoutines, deleteRoutine } = useSavedRoutines();
  const [useRealAI, setUseRealAI] = useState(AI_CONFIG.USE_REAL_AI);
  const router = useRouter();
  const { resetOnboarding, hasCompletedOnboarding, checkOnboardingStatus } = useOnboarding();
  const { colors } = useTheme();

  const openRoutine = (routine: any) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    // Navigate to saved routine details screen
    router.push({
      pathname: '/saved-routine',
      params: {
        id: routine.id
      }
    });
  };

  const handleDeleteRoutine = async (routineId: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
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
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setUseRealAI(value);
    // In a real app, you'd save this to AsyncStorage or update the config
    Alert.alert(
      'AI Setting Updated',
      value ? 'Real AI recommendations enabled' : 'Using mock data (faster, no rate limits)',
      [{ text: 'OK' }]
    );
  };

  const handleResetOnboarding = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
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

  const RoutineCard = ({ routine }: { routine: any }) => (
    <TouchableOpacity
      style={[styles.routineCard, { backgroundColor: colors.card, borderColor: colors.border }]}
      onPress={() => openRoutine(routine)}
    >
      <View style={styles.routineHeader}>
        <View style={styles.routineInfo}>
          <Text style={[styles.routineName, { color: colors.text }]}>
            {routine.name}
          </Text>
          <Text style={[styles.routineDate, { color: colors.textSecondary }]}>
            {routine.date}
          </Text>
        </View>
        <TouchableOpacity
          style={[styles.deleteButton, { backgroundColor: colors.error + '15' }]}
          onPress={() => handleDeleteRoutine(routine.id)}
        >
          <Ionicons name="trash-outline" size={20} color={colors.error} />
        </TouchableOpacity>
      </View>
      
      <View style={styles.routineDetails}>
        <View style={styles.symptomsContainer}>
          {routine.symptoms.map((symptom: string, index: number) => (
            <View key={index} style={[styles.symptomTag, { backgroundColor: colors.primary }]}>
              <Text style={styles.symptomTagText}>{symptom}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.routineFooter}>
        <View style={styles.routineStats}>
          <View style={styles.statItem}>
            <Ionicons name="sunny" size={16} color={colors.primary} />
            <Text style={[styles.statText, { color: colors.text }]}>
              {routine.morning?.length || 0} morning
            </Text>
          </View>
          <View style={styles.statItem}>
            <Ionicons name="moon" size={16} color={colors.primary} />
            <Text style={[styles.statText, { color: colors.text }]}>
              {routine.evening?.length || 0} evening
            </Text>
          </View>
        </View>
        <Text style={[styles.routineCost, { color: colors.accent }]}>
          {routine.totalCost}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity 
              style={[styles.backButton, { backgroundColor: colors.primary + '15' }]} 
              onPress={() => router.back()}
            >
              <Ionicons name="arrow-back" size={24} color={colors.text} />
            </TouchableOpacity>
            <Text style={[styles.title, { color: colors.text }]}>Settings</Text>
            <View style={styles.placeholder} />
          </View>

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
              >
                <Text style={[styles.viewAllText, { color: colors.primary }]}>View All</Text>
                <Ionicons name="chevron-forward" size={16} color={colors.primary} />
              </TouchableOpacity>
            </View>
            
            {savedRoutines.length > 0 ? (
              savedRoutines.map((routine) => (
                <RoutineCard key={routine.id} routine={routine} />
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

          {/* App Settings Section */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name="settings-outline" size={24} color={colors.primary} />
              <Text style={[styles.sectionTitle, { color: colors.text }]}>
                App Settings
              </Text>
            </View>
            
            <View style={[styles.settingsCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <TouchableOpacity style={styles.settingItem}>
                <View style={styles.settingInfo}>
                  <Ionicons name="notifications-outline" size={20} color={colors.text} />
                  <Text style={[styles.settingLabel, { color: colors.text }]}>
                    Notifications
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.settingItem}>
                <View style={styles.settingInfo}>
                  <Ionicons name="shield-outline" size={20} color={colors.text} />
                  <Text style={[styles.settingLabel, { color: colors.text }]}>
                    Privacy & Data
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.settingItem}>
                <View style={styles.settingInfo}>
                  <Ionicons name="help-circle-outline" size={20} color={colors.text} />
                  <Text style={[styles.settingLabel, { color: colors.text }]}>
                    Help & Support
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.settingItem}>
                <View style={styles.settingInfo}>
                  <Ionicons name="information-circle-outline" size={20} color={colors.text} />
                  <Text style={[styles.settingLabel, { color: colors.text }]}>
                    About SkinSmart
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
              </TouchableOpacity>
              
              <View style={styles.settingItem}>
                <View style={styles.settingInfo}>
                  <Ionicons name="sparkles-outline" size={20} color={colors.text} />
                  <Text style={[styles.settingLabel, { color: colors.text }]}>
                    Real AI Recommendations
                  </Text>
                  <Text style={[styles.settingSubtext, { color: colors.textSecondary }]}>
                    {useRealAI ? 'Enabled (may have rate limits)' : 'Disabled (faster, no limits)'}
                  </Text>
                </View>
                <Switch
                  value={useRealAI}
                  onValueChange={toggleRealAI}
                  trackColor={{ false: colors.border, true: colors.primary }}
                  thumbColor={useRealAI ? 'white' : colors.textSecondary}
                />
              </View>
              
              <TouchableOpacity style={styles.settingItem} onPress={handleResetOnboarding}>
                <View style={styles.settingInfo}>
                  <Ionicons name="refresh-outline" size={20} color={colors.error} />
                  <Text style={[styles.settingLabel, { color: colors.error }]}>
                    Reset Onboarding
                  </Text>
                  <Text style={[styles.settingSubtext, { color: colors.textSecondary }]}>
                    Show onboarding screens again
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={colors.error} />
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.settingItem} onPress={checkCurrentStatus}>
                <View style={styles.settingInfo}>
                  <Ionicons name="information-circle-outline" size={20} color={colors.primary} />
                  <Text style={[styles.settingLabel, { color: colors.text }]}>
                    Check Onboarding Status
                  </Text>
                  <Text style={[styles.settingSubtext, { color: colors.textSecondary }]}>
                    Current: {hasCompletedOnboarding === null ? 'Loading...' : hasCompletedOnboarding ? 'Completed' : 'Not completed'}
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>
          </View>

          {/* Legal Section */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name="document-text-outline" size={24} color={colors.primary} />
              <Text style={[styles.sectionTitle, { color: colors.text }]}>
                Legal
              </Text>
            </View>
            
            <View style={[styles.settingsCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <TouchableOpacity style={styles.settingItem}>
                <View style={styles.settingInfo}>
                  <Ionicons name="shield-outline" size={20} color={colors.text} />
                  <Text style={[styles.settingLabel, { color: colors.text }]}>
                    Privacy Policy
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.settingItem}>
                <View style={styles.settingInfo}>
                  <Ionicons name="document-text-outline" size={20} color={colors.text} />
                  <Text style={[styles.settingLabel, { color: colors.text }]}>
                    Terms of Service
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
              </TouchableOpacity>
              
              <View style={styles.settingItem}>
                <View style={styles.settingInfo}>
                  <Ionicons name="medical-outline" size={20} color={colors.text} />
                  <Text style={[styles.settingLabel, { color: colors.text }]}>
                    Medical Disclaimer
                  </Text>
                </View>
              </View>
            </View>
            
            <View style={[styles.legalCard, { backgroundColor: colors.card, borderColor: colors.border, marginTop: 12 }]}>
              <Text style={[styles.disclaimerText, { color: colors.textSecondary }]}>
                This app provides skincare recommendations for informational purposes only. 
                It is not a substitute for professional medical advice. For serious skin 
                conditions, consult a licensed dermatologist.
              </Text>
            </View>
          </View>
        </ScrollView>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 60,
    paddingBottom: 30,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  placeholder: {
    width: 44,
  },
  section: {
    marginBottom: 40,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  viewAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  viewAllText: {
    fontSize: 14,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  routineCard: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 12,
  },
  routineHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  routineInfo: {
    flex: 1,
  },
  routineName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  routineDate: {
    fontSize: 14,
  },
  deleteButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  routineDetails: {
    marginBottom: 12,
  },
  symptomsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  symptomTag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  symptomTagText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '500',
  },
  routineCost: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  routineFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.1)',
  },
  routineStats: {
    flexDirection: 'row',
    gap: 16,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statText: {
    fontSize: 14,
    fontWeight: '500',
  },
  emptyState: {
    padding: 40,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyStateSubtext: {
    fontSize: 14,
    textAlign: 'center',
  },
  settingsCard: {
    borderRadius: 12,
    borderWidth: 1,
    overflow: 'hidden',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.1)',
  },
  settingInfo: {
    flex: 1,
    flexDirection: 'column',
    gap: 4,
  },
  settingLabel: {
    fontSize: 16,
  },
  settingSubtext: {
    fontSize: 12,
    marginTop: 4,
  },
  legalCard: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  disclaimerText: {
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
  },
}); 