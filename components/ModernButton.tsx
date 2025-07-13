import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, Text, TextStyle, TouchableOpacity, ViewStyle } from 'react-native';
import { Colors } from '../constants/Colors';
import { useTheme } from '../hooks/useTheme';

interface ModernButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'gradient';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  fullWidth?: boolean;
}

export default function ModernButton({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  style,
  textStyle,
  fullWidth = false,
}: ModernButtonProps) {
  const { colors } = useTheme();
  
  const buttonStyle = [
    styles.base,
    styles[variant],
    styles[size],
    fullWidth && styles.fullWidth,
    disabled && styles.disabled,
    {
      backgroundColor: getButtonBackgroundColor(variant, colors),
      borderColor: variant === 'outline' ? colors.primary : 'transparent',
    },
    style,
  ];

  const textStyleCombined = [
    styles.text,
    styles[`text_${size}`],
    {
      color: getButtonTextColor(variant, colors),
    },
    disabled && styles.textDisabled,
    textStyle,
  ];

  if (variant === 'gradient') {
    return (
      <TouchableOpacity
        style={buttonStyle}
        onPress={onPress}
        disabled={disabled}
        activeOpacity={0.8}
      >
        <LinearGradient
          colors={Colors.gradient.primary}
          style={styles.gradientContainer}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
        >
          <Text style={textStyleCombined}>{title}</Text>
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      style={buttonStyle}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
    >
      <Text style={textStyleCombined}>{title}</Text>
    </TouchableOpacity>
  );
}

function getButtonBackgroundColor(variant: string, colors: any): string {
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
}

function getButtonTextColor(variant: string, colors: any): string {
  switch (variant) {
    case 'primary':
    case 'secondary':
      return colors.neutral?.[50] || '#FFFFFF';
    case 'outline':
    case 'ghost':
      return colors.primary;
    default:
      return colors.neutral?.[50] || '#FFFFFF';
  }
}

const styles = StyleSheet.create({
  base: {
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  
  // Variants
  primary: {
    // backgroundColor handled dynamically
  },
  
  secondary: {
    // backgroundColor handled dynamically
  },
  
  outline: {
    borderWidth: 2,
    // borderColor and backgroundColor handled dynamically
  },
  
  ghost: {
    // backgroundColor handled dynamically
  },
  
  gradient: {
    backgroundColor: 'transparent',
  },
  
  // Sizes
  small: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    minHeight: 36,
  },
  
  medium: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    minHeight: 44,
  },
  
  large: {
    paddingHorizontal: 32,
    paddingVertical: 16,
    minHeight: 52,
  },
  
  // Width
  fullWidth: {
    width: '100%',
  },
  
  // States
  disabled: {
    opacity: 0.5,
  },
  
  // Text styles
  text: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  
  text_small: {
    fontSize: 14,
    fontWeight: '500',
  },
  
  text_medium: {
    fontSize: 16,
    fontWeight: '600',
  },
  
  text_large: {
    fontSize: 18,
    fontWeight: '600',
  },
  
  textDisabled: {
    opacity: 0.6,
  },
  
  // Gradient container
  gradientContainer: {
    flex: 1,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
    minHeight: 44,
  },
}); 