import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableWithoutFeedback, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { BORDER_RADIUS, FONT_SIZE, FONT_WEIGHT, SPACING } from '../../utils/constants';
import { haptics } from '../../utils/haptics';

interface Symptom {
  id: string;
  label: string;
  icon: string;
  color: string;
}

interface SymptomCategory {
  id: string;
  title: string;
  description: string;
  symptoms: Symptom[];
}

interface SymptomSelectorProps {
  category: SymptomCategory;
  selectedSymptoms: string[];
  onToggleSymptom: (symptomId: string) => void;
}

export const SymptomSelector: React.FC<SymptomSelectorProps> = ({
  category,
  selectedSymptoms,
  onToggleSymptom,
}) => {
  const { colors } = useTheme();

  return (
    <View style={styles.slideContainer}>
      <View style={styles.slideHeader}>
        <Text style={[styles.slideTitle, { color: colors.text }]}>{category.title}</Text>
        <View style={[styles.titleUnderline, { backgroundColor: colors.primary }]} />
        <Text style={[styles.slideDescription, { color: colors.textSecondary }]}>{category.description}</Text>
      </View>
      <View style={styles.symptomsList}>
        {category.symptoms.map((symptom) => {
          const isSelected = selectedSymptoms.includes(symptom.id);
          const handlePress = () => {
            haptics.button();
            onToggleSymptom(symptom.id);
          };
          return (
            <TouchableWithoutFeedback
              key={symptom.id}
              onPress={handlePress}
              accessibilityLabel={`Select ${symptom.label}`}
              accessibilityHint={`Toggles selection of ${symptom.label}`}
            >
              <View
                style={[
                  styles.symptomRow,
                  {
                    backgroundColor: isSelected
                      ? colors.primary + '18'
                      : colors.surface,
                    borderColor: isSelected ? colors.primary : colors.border,
                  },
                ]}
              >
                <View
                  style={[
                    styles.iconCircle,
                    {
                      backgroundColor: isSelected
                        ? colors.primary
                        : colors.neutral[200],
                    },
                  ]}
                >
                  <Ionicons
                    name={symptom.icon as any}
                    size={22}
                    color={isSelected ? 'white' : symptom.color}
                  />
                </View>
                <Text
                  style={[
                    styles.symptomLabel,
                    {
                      color: colors.text,
                      fontWeight: FONT_WEIGHT.MEDIUM,
                    },
                  ]}
                  numberOfLines={1}
                >
                  {symptom.label}
                </Text>
                {isSelected && (
                  <View style={[styles.checkmark, { backgroundColor: colors.primary }]}> 
                    <Ionicons name="checkmark" size={14} color="white" />
                  </View>
                )}
              </View>
            </TouchableWithoutFeedback>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  slideContainer: {
    flex: 1,
    paddingHorizontal: SPACING.LG,
  },
  slideHeader: {
    marginBottom: SPACING.LG,
    alignItems: 'center',
  },
  slideTitle: {
    fontSize: FONT_SIZE.XXL,
    fontWeight: FONT_WEIGHT.BOLD,
    textAlign: 'center',
    marginBottom: 2,
  },
  titleUnderline: {
    width: 60,
    height: 3,
    borderRadius: 2,
    marginBottom: SPACING.SM,
  },
  slideDescription: {
    fontSize: FONT_SIZE.MD,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 2,
  },
  symptomsList: {
    width: '100%',
    gap: 0,
  },
  symptomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.MD,
    paddingHorizontal: SPACING.MD,
    borderRadius: BORDER_RADIUS.MD,
    marginBottom: 6,
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: 'transparent',
    minHeight: 48,
    position: 'relative',
  },
  iconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.MD,
  },
  symptomLabel: {
    fontSize: FONT_SIZE.MD,
    flex: 1,
    textAlign: 'left',
  },
  checkmark: {
    marginLeft: SPACING.MD,
    width: 22,
    height: 22,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#2563EB', // fallback, will be overridden
    borderWidth: 2,
    borderColor: '#fff',
  },
}); 