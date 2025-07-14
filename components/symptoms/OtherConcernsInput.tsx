import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Keyboard, StyleSheet, Text, TextInput, TouchableWithoutFeedback, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { BORDER_RADIUS, FONT_SIZE, FONT_WEIGHT, SPACING } from '../../utils/constants';

interface OtherConcernsInputProps {
  value: string;
  onChangeText: (text: string) => void;
}

/**
 * Input component for additional skin concerns
 */
export const OtherConcernsInput: React.FC<OtherConcernsInputProps> = ({
  value,
  onChangeText,
}) => {
  const { colors } = useTheme();

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.slideContainer}>
        <View style={styles.slideHeader}>
          <Text style={[styles.slideTitle, { color: colors.text }]}>
            Tell us anything else
          </Text>
          <Text style={[styles.slideDescription, { color: colors.textSecondary }]}>
            Any other skin concerns or preferences?
          </Text>
        </View>
        
        <View style={styles.inputContainer}>
          <View style={[styles.inputWrapper, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Ionicons 
              name="chatbubble-outline" 
              size={20} 
              color={colors.textSecondary} 
              style={styles.inputIcon}
            />
            <TextInput
              style={[styles.textInput, { color: colors.text }]}
              value={value}
              onChangeText={onChangeText}
              placeholder="e.g., sensitive to fragrances, prefer organic products..."
              placeholderTextColor={colors.textSecondary}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
              accessibilityLabel="Additional skin concerns"
              accessibilityHint="Enter any other skin concerns or preferences"
            />
          </View>
          
          <View style={styles.helpText}>
            <Ionicons name="information-circle-outline" size={16} color={colors.textSecondary} />
            <Text style={[styles.helpTextContent, { color: colors.textSecondary }]}>
              This helps us provide more personalized recommendations
            </Text>
          </View>
        </View>
      </View>
    </TouchableWithoutFeedback>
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
  inputContainer: {
    flex: 1,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: SPACING.MD,
    borderRadius: BORDER_RADIUS.LG,
    borderWidth: 1,
    minHeight: 120,
  },
  inputIcon: {
    marginRight: SPACING.SM,
    marginTop: 2,
  },
  textInput: {
    flex: 1,
    fontSize: FONT_SIZE.MD,
    lineHeight: 24,
  },
  helpText: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.MD,
    paddingHorizontal: SPACING.SM,
  },
  helpTextContent: {
    fontSize: FONT_SIZE.SM,
    marginLeft: SPACING.XS,
    lineHeight: 18,
  },
}); 