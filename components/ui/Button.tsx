import React from 'react';
import {
    ActivityIndicator,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { ButtonProps } from '../../types';
import { accessibilityConfig } from '../../utils/accessibility';
import { BORDER_RADIUS, FONT_SIZE, FONT_WEIGHT, SIZES, SPACING } from '../../utils/constants';

/**
 * Reusable Button component with consistent styling and variants
 */
export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  icon,
  style,
  testID,
  children,
}) => {
  const { colors } = useTheme();

  const buttonStyle = [
    styles.base,
    styles[size],
    styles[variant],
    {
      backgroundColor: getBackgroundColor(variant, colors, disabled),
      borderColor: getBorderColor(variant, colors, disabled),
    },
    disabled && styles.disabled,
    style,
  ];

  const textStyle = [
    styles.text,
    styles[`${size}Text`],
    styles[`${variant}Text`],
    {
      color: getTextColor(variant, colors, disabled),
    },
    disabled && styles.disabledText,
  ];

  // Generate accessibility props
  const accessibilityProps = accessibilityConfig.button(
    title || 'Button',
    disabled ? 'Button is disabled' : loading ? 'Button is loading' : undefined
  );

  return (
    <TouchableOpacity
      style={buttonStyle}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
      testID={testID}
      accessibilityLabel={accessibilityProps.accessibilityLabel}
      accessibilityHint={accessibilityProps.accessibilityHint}
      accessibilityRole={accessibilityProps.accessibilityRole}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={getTextColor(variant, colors, disabled)}
        />
      ) : (
        <>
          {icon && <View style={styles.icon}>{icon}</View>}
          {title && <Text style={textStyle}>{title}</Text>}
          {children}
        </>
      )}
    </TouchableOpacity>
  );
};

// Helper functions for dynamic styling
const getBackgroundColor = (
  variant: ButtonProps['variant'],
  colors: any,
  disabled: boolean
): string => {
  if (disabled) return colors.neutral?.[600] || '#6B7280';
  
  switch (variant) {
    case 'primary':
      return colors.primary;
    case 'secondary':
      return colors.secondary;
    case 'outline':
    case 'ghost':
      return 'transparent';
    default:
      return colors.primary;
  }
};

const getBorderColor = (
  variant: ButtonProps['variant'],
  colors: any,
  disabled: boolean
): string => {
  if (disabled) return colors.neutral?.[600] || '#6B7280';
  
  switch (variant) {
    case 'outline':
      return colors.primary;
    case 'ghost':
      return 'transparent';
    default:
      return 'transparent';
  }
};

const getTextColor = (
  variant: ButtonProps['variant'],
  colors: any,
  disabled: boolean
): string => {
  if (disabled) return colors.neutral?.[400] || '#9CA3AF';
  
  switch (variant) {
    case 'primary':
    case 'secondary':
      return colors.text;
    case 'outline':
    case 'ghost':
      return colors.primary;
    default:
      return colors.text;
  }
};

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: BORDER_RADIUS.MD,
    borderWidth: 1,
  },
  
  // Size variants
  small: {
    height: SIZES.BUTTON_HEIGHT_SMALL,
    paddingHorizontal: SPACING.MD,
    minWidth: 80,
  },
  medium: {
    height: SIZES.BUTTON_HEIGHT,
    paddingHorizontal: SPACING.LG,
    minWidth: 120,
  },
  large: {
    height: SIZES.BUTTON_HEIGHT_LARGE,
    paddingHorizontal: SPACING.XL,
    minWidth: 160,
  },
  
  // Variant styles
  primary: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  secondary: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  outline: {
    backgroundColor: 'transparent',
  },
  ghost: {
    backgroundColor: 'transparent',
    borderWidth: 0,
  },
  
  // Text styles
  text: {
    fontWeight: FONT_WEIGHT.SEMIBOLD,
    textAlign: 'center',
  },
  smallText: {
    fontSize: FONT_SIZE.SM,
  },
  mediumText: {
    fontSize: FONT_SIZE.MD,
  },
  largeText: {
    fontSize: FONT_SIZE.LG,
  },
  
  // Variant text styles
  primaryText: {
    color: '#FFFFFF',
  },
  secondaryText: {
    color: '#FFFFFF',
  },
  outlineText: {
    color: '#2563EB',
  },
  ghostText: {
    color: '#2563EB',
  },
  
  // State styles
  disabled: {
    opacity: 0.6,
  },
  disabledText: {
    opacity: 0.6,
  },
  
  // Icon styles
  icon: {
    marginRight: SPACING.SM,
  },
}); 