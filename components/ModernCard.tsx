import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { ColorValue, Platform, StyleSheet, View, ViewStyle } from 'react-native';
import { Colors } from '../constants/Colors';
import { useTheme } from '../hooks/useTheme';

interface ModernCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  variant?: 'default' | 'elevated' | 'glass' | 'gradient';
  padding?: 'none' | 'small' | 'medium' | 'large';
  borderRadius?: 'small' | 'medium' | 'large' | 'xl';
  shadow?: 'none' | 'small' | 'medium' | 'large';
  border?: boolean;
  gradientColors?: readonly [ColorValue, ColorValue, ...ColorValue[]];
}

export default function ModernCard({
  children,
  style,
  variant = 'default',
  padding = 'medium',
  borderRadius = 'medium',
  shadow = 'medium',
  border = false,
  gradientColors,
}: ModernCardProps) {
  const { colors } = useTheme();
  
  const cardStyle = [
    styles.base,
    styles[variant],
    styles[`padding_${padding}`],
    styles[`borderRadius_${borderRadius}`],
    shadow !== 'none' && styles[`shadow_${shadow}`],
    border && styles.border,
    {
      backgroundColor: colors.card,
      borderColor: colors.border,
      shadowColor: colors.shadow,
    },
    style,
  ];

  if (variant === 'gradient') {
    return (
      <LinearGradient
        colors={gradientColors || Colors.gradient.primary}
        style={cardStyle}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        {children}
      </LinearGradient>
    );
  }

  return <View style={cardStyle}>{children}</View>;
}

const styles = StyleSheet.create({
  base: {
    overflow: 'hidden',
  },
  
  // Variants
  default: {
    // backgroundColor handled dynamically
  },
  
  elevated: {
    // backgroundColor handled dynamically
  },
  
  glass: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(10px)',
  },
  
  gradient: {
    // Handled by LinearGradient component
  },
  
  // Padding variants
  padding_none: {
    padding: 0,
  },
  
  padding_small: {
    padding: 12,
  },
  
  padding_medium: {
    padding: 16,
  },
  
  padding_large: {
    padding: 24,
  },
  
  // Border radius variants
  borderRadius_small: {
    borderRadius: 8,
  },
  
  borderRadius_medium: {
    borderRadius: 12,
  },
  
  borderRadius_large: {
    borderRadius: 16,
  },
  
  borderRadius_xl: {
    borderRadius: 24,
  },
  
  // Shadow variants
  shadow_small: {
    ...Platform.select({
      ios: {
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  
  shadow_medium: {
    ...Platform.select({
      ios: {
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  
  shadow_large: {
    ...Platform.select({
      ios: {
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.2,
        shadowRadius: 16,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  
  // Border
  border: {
    borderWidth: 1,
    // borderColor handled dynamically
  },
}); 