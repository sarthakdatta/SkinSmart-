import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Stack, useRouter } from 'expo-router';
import React from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSavedRoutines } from '../contexts/SavedRoutinesContext';
import { useTheme } from '../hooks/useTheme';

export default function SavedRoutinesScreen() {
  const { savedRoutines, loading, deleteRoutine } = useSavedRoutines();
  const router = useRouter();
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

  if (loading) {
    return (
      <>
        <Stack.Screen options={{ headerShown: false }} />
        <View style={[styles.container, { backgroundColor: colors.background }]}>
          <View style={styles.loadingContainer}>
            <Text style={[styles.loadingText, { color: colors.text }]}>
              Loading saved routines...
            </Text>
          </View>
        </View>
      </>
    );
  }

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
            <Text style={[styles.title, { color: colors.text }]}>Saved Routines</Text>
            <TouchableOpacity 
              style={[styles.settingsButton, { backgroundColor: colors.primary + '15' }]}
              onPress={() => router.push('/settings')}
            >
              <Ionicons name="settings-outline" size={24} color={colors.text} />
            </TouchableOpacity>
          </View>

          {/* Saved Routines */}
          <View style={styles.content}>
            {savedRoutines.length > 0 ? (
              savedRoutines.map((routine) => (
                <RoutineCard key={routine.id} routine={routine} />
              ))
            ) : (
              <View style={[styles.emptyState, { backgroundColor: colors.card, borderColor: colors.border }]}>
                <Ionicons name="bookmark-outline" size={64} color={colors.textSecondary} />
                <Text style={[styles.emptyStateText, { color: colors.text }]}>
                  No saved routines yet
                </Text>
                <Text style={[styles.emptyStateSubtext, { color: colors.textSecondary }]}>
                  Your saved routines will appear here
                </Text>
                <TouchableOpacity
                  style={[styles.newScanButton, { backgroundColor: colors.accent }]}
                  onPress={() => router.push('/')}
                >
                  <Ionicons name="camera" size={20} color="white" />
                  <Text style={styles.newScanButtonText}>
                    Create Your First Routine
                  </Text>
                </TouchableOpacity>
              </View>
            )}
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
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 20,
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
  settingsButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    paddingHorizontal: 20,
  },
  routineCard: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 16,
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
    fontSize: 18,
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
  routineFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(84, 147, 235, 0.2)',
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
  routineCost: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  emptyState: {
    padding: 60,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    marginTop: 40,
  },
  emptyStateText: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 8,
  },
  emptyStateSubtext: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 30,
  },
  newScanButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    gap: 8,
  },
  newScanButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  loadingText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
}); 