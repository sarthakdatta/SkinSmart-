import React from 'react';
import {
    StyleSheet,
    Text,
    TextInput,
    View
} from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { InputProps } from '../../types';
import { BORDER_RADIUS, FONT_SIZE, FONT_WEIGHT, SIZES, SPACING } from '../../utils/constants';

// Input sanitization utility
const sanitizeInput = (text: string, maxLength: number = 1000): string => {
  // Remove potentially dangerous characters and limit length
  return text
    .replace(/[<>]/g, '') // Remove < and > to prevent HTML injection
    .replace(/javascript:/gi, '') // Remove javascript: protocol
    .replace(/data:/gi, '') // Remove data: protocol
    .slice(0, maxLength); // Limit length
};

/**
 * Reusable Input component with consistent styling and validation
 */
export const Input: React.FC<InputProps> = ({
  value,
  onChangeText,
  placeholder,
  label,
  error,
  multiline = false,
  numberOfLines = 1,
  keyboardType = 'default',
  autoCapitalize = 'sentences',
  style,
  testID,
}) => {
  const { colors } = useTheme();

  const containerStyle = [
    styles.container,
    style,
  ];

  const inputStyle = [
    styles.input,
    {
      backgroundColor: colors.surface,
      borderColor: error ? colors.error : colors.border,
      color: colors.text,
    },
    multiline && styles.multiline,
  ];

  const labelStyle = [
    styles.label,
    {
      color: colors.text,
    },
  ];

  const errorStyle = [
    styles.error,
    {
      color: colors.error,
    },
  ];

  return (
    <View style={containerStyle} testID={testID}>
      {label && <Text style={labelStyle}>{label}</Text>}
      <TextInput
        style={inputStyle}
        value={value}
        onChangeText={(text) => onChangeText(sanitizeInput(text))}
        placeholder={placeholder}
        placeholderTextColor={colors.textSecondary}
        multiline={multiline}
        numberOfLines={numberOfLines}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        textAlignVertical={multiline ? 'top' : 'center'}
      />
      {error && <Text style={errorStyle}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: SPACING.MD,
  },
  
  label: {
    fontSize: FONT_SIZE.SM,
    fontWeight: FONT_WEIGHT.MEDIUM,
    marginBottom: SPACING.XS,
  },
  
  input: {
    height: SIZES.INPUT_HEIGHT,
    borderWidth: 1,
    borderRadius: BORDER_RADIUS.MD,
    paddingHorizontal: SPACING.MD,
    fontSize: FONT_SIZE.MD,
    fontWeight: FONT_WEIGHT.REGULAR,
  },
  
  multiline: {
    height: 'auto',
    minHeight: SIZES.INPUT_HEIGHT,
    paddingTop: SPACING.MD,
    paddingBottom: SPACING.MD,
  },
  
  error: {
    fontSize: FONT_SIZE.XS,
    fontWeight: FONT_WEIGHT.REGULAR,
    marginTop: SPACING.XS,
  },
}); 