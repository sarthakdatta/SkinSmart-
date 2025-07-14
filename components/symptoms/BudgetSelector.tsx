import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { BORDER_RADIUS, FONT_SIZE, FONT_WEIGHT, SPACING } from '../../utils/constants';
import { haptics } from '../../utils/haptics';

interface BudgetOption {
  id: string;
  label: string;
  icon: string;
  description: string;
}

interface BudgetSelectorProps {
  budgetOptions: BudgetOption[];
  selectedBudget: string;
  onSelectBudget: (budgetId: string) => void;
}

/**
 * Budget selector component for choosing price range
 */
export const BudgetSelector: React.FC<BudgetSelectorProps> = ({
  budgetOptions,
  selectedBudget,
  onSelectBudget,
}) => {
  const { colors } = useTheme();

  const handleSelectBudget = (budgetId: string) => {
    haptics.button();
    onSelectBudget(budgetId);
  };

  return (
    <View style={styles.slideContainer}>
      <View style={styles.slideHeader}>
        <Text style={[styles.slideTitle, { color: colors.text }]}>
          What's your budget?
        </Text>
        <Text style={[styles.slideDescription, { color: colors.textSecondary }]}>
          Choose a price range that works for you
        </Text>
      </View>
      
      <View style={styles.budgetOptions}>
        {budgetOptions.map((option) => {
          const isSelected = selectedBudget === option.id;
          
          return (
            <TouchableOpacity
              key={option.id}
              style={[
                styles.budgetOption,
                { 
                  backgroundColor: isSelected ? colors.primary : colors.surface,
                  borderColor: isSelected ? colors.primary : colors.border,
                }
              ]}
              onPress={() => handleSelectBudget(option.id)}
              accessibilityLabel={`Select ${option.label} budget`}
              accessibilityHint={`Selects ${option.description} price range`}
            >
              <View style={[
                styles.budgetIcon,
                { 
                  backgroundColor: isSelected ? 'white' : colors.background,
                }
              ]}>
                <Ionicons 
                  name={option.icon as any} 
                  size={28} 
                  color={isSelected ? colors.primary : colors.textSecondary} 
                />
              </View>
              <View style={styles.budgetInfo}>
                <Text style={[
                  styles.budgetLabel,
                  { 
                    color: isSelected ? 'white' : colors.text,
                    fontWeight: isSelected ? FONT_WEIGHT.SEMIBOLD : FONT_WEIGHT.MEDIUM,
                  }
                ]}>
                  {option.label.replace("'", "&apos;")}
                </Text>
                <Text style={[
                  styles.budgetDescription,
                  { 
                    color: isSelected ? 'rgba(255,255,255,0.8)' : colors.textSecondary,
                  }
                ]}>
                  {option.description}
                </Text>
              </View>
              {isSelected && (
                <View style={styles.checkmark}>
                  <Ionicons name="checkmark" size={20} color="white" />
                </View>
              )}
            </TouchableOpacity>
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
    marginBottom: SPACING.XL,
  },
  slideTitle: {
    fontSize: FONT_SIZE.XXL,
    fontWeight: FONT_WEIGHT.BOLD,
    textAlign: 'center',
    marginBottom: SPACING.SM,
  },
  slideDescription: {
    fontSize: FONT_SIZE.MD,
    textAlign: 'center',
    lineHeight: 24,
  },
  budgetOptions: {
    gap: SPACING.MD,
  },
  budgetOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.LG,
    borderRadius: BORDER_RADIUS.LG,
    borderWidth: 2,
  },
  budgetIcon: {
    width: 56,
    height: 56,
    borderRadius: BORDER_RADIUS.MD,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.MD,
  },
  budgetInfo: {
    flex: 1,
  },
  budgetLabel: {
    fontSize: FONT_SIZE.LG,
    marginBottom: SPACING.XS,
  },
  budgetDescription: {
    fontSize: FONT_SIZE.SM,
    lineHeight: 18,
  },
  checkmark: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
}); 