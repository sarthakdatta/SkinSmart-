/**
 * Modern Typography System for SkinSmart
 * Clean, readable fonts with proper hierarchy and spacing
 */

import { Platform } from 'react-native';

// Font Families
const fontFamily = {
  // Primary font for headers and important text
  primary: Platform.select({
    ios: 'SF Pro Display',
    android: 'Roboto',
    default: 'System',
  }),
  
  // Secondary font for body text and descriptions
  secondary: Platform.select({
    ios: 'SF Pro Text',
    android: 'Roboto',
    default: 'System',
  }),
  
  // Monospace font for code or technical content
  mono: Platform.select({
    ios: 'SF Mono',
    android: 'Roboto Mono',
    default: 'Monaco',
  }),
};

// Font Weights
const fontWeight = {
  thin: '100',
  light: '300',
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
  heavy: '800',
  black: '900',
};

// Font Sizes
const fontSize = {
  xs: 12,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  '3xl': 30,
  '4xl': 36,
  '5xl': 48,
  '6xl': 60,
};

// Line Heights
const lineHeight = {
  tight: 1.2,
  normal: 1.5,
  relaxed: 1.75,
  loose: 2,
};

// Letter Spacing
const letterSpacing = {
  tight: -0.5,
  normal: 0,
  wide: 0.5,
  wider: 1,
  widest: 2,
};

export const Typography = {
  // Display Styles (Large, attention-grabbing text)
  display: {
    large: {
      fontFamily: fontFamily.primary,
      fontSize: fontSize['6xl'],
      fontWeight: fontWeight.black,
      lineHeight: fontSize['6xl'] * lineHeight.tight,
      letterSpacing: letterSpacing.tight,
    },
    medium: {
      fontFamily: fontFamily.primary,
      fontSize: fontSize['5xl'],
      fontWeight: fontWeight.bold,
      lineHeight: fontSize['5xl'] * lineHeight.tight,
      letterSpacing: letterSpacing.tight,
    },
    small: {
      fontFamily: fontFamily.primary,
      fontSize: fontSize['4xl'],
      fontWeight: fontWeight.bold,
      lineHeight: fontSize['4xl'] * lineHeight.tight,
      letterSpacing: letterSpacing.normal,
    },
  },
  
  // Heading Styles (Section titles and navigation)
  heading: {
    h1: {
      fontFamily: fontFamily.primary,
      fontSize: fontSize['3xl'],
      fontWeight: fontWeight.bold,
      lineHeight: fontSize['3xl'] * lineHeight.tight,
      letterSpacing: letterSpacing.normal,
    },
    h2: {
      fontFamily: fontFamily.primary,
      fontSize: fontSize['2xl'],
      fontWeight: fontWeight.semibold,
      lineHeight: fontSize['2xl'] * lineHeight.tight,
      letterSpacing: letterSpacing.normal,
    },
    h3: {
      fontFamily: fontFamily.primary,
      fontSize: fontSize.xl,
      fontWeight: fontWeight.semibold,
      lineHeight: fontSize.xl * lineHeight.tight,
      letterSpacing: letterSpacing.normal,
    },
    h4: {
      fontFamily: fontFamily.primary,
      fontSize: fontSize.lg,
      fontWeight: fontWeight.medium,
      lineHeight: fontSize.lg * lineHeight.normal,
      letterSpacing: letterSpacing.normal,
    },
  },
  
  // Body Text Styles (Main content)
  body: {
    large: {
      fontFamily: fontFamily.secondary,
      fontSize: fontSize.lg,
      fontWeight: fontWeight.regular,
      lineHeight: fontSize.lg * lineHeight.relaxed,
      letterSpacing: letterSpacing.normal,
    },
    medium: {
      fontFamily: fontFamily.secondary,
      fontSize: fontSize.base,
      fontWeight: fontWeight.regular,
      lineHeight: fontSize.base * lineHeight.relaxed,
      letterSpacing: letterSpacing.normal,
    },
    small: {
      fontFamily: fontFamily.secondary,
      fontSize: fontSize.sm,
      fontWeight: fontWeight.regular,
      lineHeight: fontSize.sm * lineHeight.relaxed,
      letterSpacing: letterSpacing.normal,
    },
    caption: {
      fontFamily: fontFamily.secondary,
      fontSize: fontSize.xs,
      fontWeight: fontWeight.regular,
      lineHeight: fontSize.xs * lineHeight.normal,
      letterSpacing: letterSpacing.wide,
    },
  },
  
  // Button and Interactive Text
  button: {
    large: {
      fontFamily: fontFamily.primary,
      fontSize: fontSize.lg,
      fontWeight: fontWeight.semibold,
      lineHeight: fontSize.lg * lineHeight.tight,
      letterSpacing: letterSpacing.wide,
    },
    medium: {
      fontFamily: fontFamily.primary,
      fontSize: fontSize.base,
      fontWeight: fontWeight.semibold,
      lineHeight: fontSize.base * lineHeight.tight,
      letterSpacing: letterSpacing.wide,
    },
    small: {
      fontFamily: fontFamily.primary,
      fontSize: fontSize.sm,
      fontWeight: fontWeight.medium,
      lineHeight: fontSize.sm * lineHeight.tight,
      letterSpacing: letterSpacing.wide,
    },
  },
  
  // Label and Form Text
  label: {
    large: {
      fontFamily: fontFamily.primary,
      fontSize: fontSize.base,
      fontWeight: fontWeight.medium,
      lineHeight: fontSize.base * lineHeight.tight,
      letterSpacing: letterSpacing.normal,
    },
    medium: {
      fontFamily: fontFamily.primary,
      fontSize: fontSize.sm,
      fontWeight: fontWeight.medium,
      lineHeight: fontSize.sm * lineHeight.tight,
      letterSpacing: letterSpacing.normal,
    },
    small: {
      fontFamily: fontFamily.primary,
      fontSize: fontSize.xs,
      fontWeight: fontWeight.medium,
      lineHeight: fontSize.xs * lineHeight.tight,
      letterSpacing: letterSpacing.wide,
    },
  },
  
  // Product and Brand Names
  product: {
    large: {
      fontFamily: fontFamily.primary,
      fontSize: fontSize.xl,
      fontWeight: fontWeight.semibold,
      lineHeight: fontSize.xl * lineHeight.tight,
      letterSpacing: letterSpacing.normal,
    },
    medium: {
      fontFamily: fontFamily.primary,
      fontSize: fontSize.lg,
      fontWeight: fontWeight.semibold,
      lineHeight: fontSize.lg * lineHeight.tight,
      letterSpacing: letterSpacing.normal,
    },
    small: {
      fontFamily: fontFamily.primary,
      fontSize: fontSize.base,
      fontWeight: fontWeight.medium,
      lineHeight: fontSize.base * lineHeight.tight,
      letterSpacing: letterSpacing.normal,
    },
  },
  
  // Utility exports
  fontFamily,
  fontWeight,
  fontSize,
  lineHeight,
  letterSpacing,
}; 