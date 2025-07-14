import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { SavedRoutine } from '../../types';
import { BORDER_RADIUS, FONT_SIZE, FONT_WEIGHT, SPACING } from '../../utils/constants';
import { haptics } from '../../utils/haptics';

interface RoutineCardProps {
  routine: SavedRoutine;
  onDelete: (routineId: string) => void;
}

/**
 * Routine card component for displaying saved routines
 */
export const RoutineCard: React.FC<RoutineCardProps> = ({ routine, onDelete }) => {
  const router = useRouter();
  const { colors } = useTheme();

  const handleOpenRoutine = () => {
    haptics.button();
    router.push({
      pathname: '/saved-routine',
      params: { id: routine.id }
    });
  };

  const handleDelete = () => {
    haptics.button();
    onDelete(routine.id);
  };

  return (
    <TouchableOpacity
      style={[styles.routineCard, { backgroundColor: colors.card, borderColor: colors.border }]}
      onPress={handleOpenRoutine}
      accessibilityLabel={`Open ${routine.name} routine`}
      accessibilityHint="Opens the saved routine details"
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
          onPress={handleDelete}
          accessibilityLabel="Delete routine"
          accessibilityHint="Deletes this saved routine"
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
};

const styles = StyleSheet.create({
  routineCard: {
    borderRadius: BORDER_RADIUS.LG,
    padding: SPACING.LG,
    marginBottom: SPACING.MD,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  routineHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.MD,
  },
  routineInfo: {
    flex: 1,
  },
  routineName: {
    fontSize: FONT_SIZE.LG,
    fontWeight: FONT_WEIGHT.SEMIBOLD,
    marginBottom: SPACING.XS,
  },
  routineDate: {
    fontSize: FONT_SIZE.SM,
  },
  deleteButton: {
    width: 40,
    height: 40,
    borderRadius: BORDER_RADIUS.MD,
    justifyContent: 'center',
    alignItems: 'center',
  },
  routineDetails: {
    marginBottom: SPACING.MD,
  },
  symptomsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.XS,
  },
  symptomTag: {
    paddingHorizontal: SPACING.SM,
    paddingVertical: SPACING.XS,
    borderRadius: BORDER_RADIUS.SM,
  },
  symptomTagText: {
    color: 'white',
    fontSize: FONT_SIZE.XS,
    fontWeight: FONT_WEIGHT.MEDIUM,
  },
  routineFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  routineStats: {
    flexDirection: 'row',
    gap: SPACING.MD,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.XS,
  },
  statText: {
    fontSize: FONT_SIZE.SM,
    fontWeight: FONT_WEIGHT.MEDIUM,
  },
  routineCost: {
    fontSize: FONT_SIZE.MD,
    fontWeight: FONT_WEIGHT.BOLD,
  },
}); 