import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Stack, useRouter } from 'expo-router';
import React from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSavedRoutines } from '../contexts/SavedRoutinesContext';
import { useThemeColor } from '../hooks/useThemeColor';

export default function SavedRoutinesScreen() {
  const { savedRoutines, loading, deleteRoutine } = useSavedRoutines();
  const router = useRouter();
  
  const backgroundColor = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');
  const purpleColor = '#5493eb';
  const cardColor = '#f8f9fa';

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
      style={[styles.routineCard, { backgroundColor: cardColor }]}
      onPress={() => openRoutine(routine)}
    >
      <View style={styles.routineHeader}>
        <View style={styles.routineInfo}>
          <Text style={[styles.routineName, { color: textColor }]}>
            {routine.name}
          </Text>
          <Text style={[styles.routineDate, { color: textColor, opacity: 0.7 }]}>
            {routine.date}
          </Text>
        </View>
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => handleDeleteRoutine(routine.id)}
        >
          <Ionicons name="trash-outline" size={20} color="#FF6B6B" />
        </TouchableOpacity>
      </View>
      
      <View style={styles.routineDetails}>
        <View style={styles.symptomsContainer}>
          {routine.symptoms.map((symptom: string, index: number) => (
            <View key={index} style={[styles.symptomTag, { backgroundColor: purpleColor }]}>
              <Text style={styles.symptomTagText}>{symptom}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.routineFooter}>
        <View style={styles.routineStats}>
          <View style={styles.statItem}>
            <Ionicons name="sunny" size={16} color={purpleColor} />
            <Text style={[styles.statText, { color: textColor }]}>
              {routine.morning?.length || 0} morning
            </Text>
          </View>
          <View style={styles.statItem}>
            <Ionicons name="moon" size={16} color={purpleColor} />
            <Text style={[styles.statText, { color: textColor }]}>
              {routine.evening?.length || 0} evening
            </Text>
          </View>
        </View>
        <Text style={[styles.routineCost, { color: purpleColor }]}>
          {routine.totalCost}
        </Text>
      </View>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <>
        <Stack.Screen options={{ headerShown: false }} />
        <View style={[styles.container, { backgroundColor }]}>
          <View style={styles.loadingContainer}>
            <Text style={[styles.loadingText, { color: textColor }]}>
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
      <View style={[styles.container, { backgroundColor }]}>
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity 
              style={styles.backButton} 
              onPress={() => router.back()}
            >
              <Ionicons name="arrow-back" size={24} color={textColor} />
            </TouchableOpacity>
            <Text style={[styles.title, { color: textColor }]}>Saved Routines</Text>
            <TouchableOpacity 
              style={styles.settingsButton}
              onPress={() => router.push('/settings')}
            >
              <Ionicons name="settings-outline" size={24} color={textColor} />
            </TouchableOpacity>
          </View>

          {/* Saved Routines */}
          <View style={styles.content}>
            {savedRoutines.length > 0 ? (
              savedRoutines.map((routine) => (
                <RoutineCard key={routine.id} routine={routine} />
              ))
            ) : (
              <View style={[styles.emptyState, { backgroundColor: cardColor }]}>
                <Ionicons name="bookmark-outline" size={64} color="rgba(84, 147, 235, 0.3)" />
                <Text style={[styles.emptyStateText, { color: textColor }]}>
                  No saved routines yet
                </Text>
                <Text style={[styles.emptyStateSubtext, { color: textColor, opacity: 0.7 }]}>
                  Your saved routines will appear here
                </Text>
                <TouchableOpacity
                  style={[styles.newScanButton, { backgroundColor: purpleColor }]}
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
    backgroundColor: 'rgba(84, 147, 235, 0.1)',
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
    backgroundColor: 'rgba(84, 147, 235, 0.1)',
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
    borderColor: 'rgba(84, 147, 235, 0.2)',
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
    backgroundColor: 'rgba(255,107,107,0.1)',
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
    borderColor: 'rgba(84, 147, 235, 0.2)',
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