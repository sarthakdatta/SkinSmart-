/**
 * Modern color palette for SkinSmart - Light Mode Only
 * Deep ocean blue, soft lavender, and coral pink accents for a premium feel
 */

// Primary Colors
const primaryBlue = '#2563EB'; // Vibrant blue (more saturated)
const secondaryLavender = '#7C3AED'; // Rich purple
const accentCoral = '#F97316'; // Coral pink for CTAs

// Gradient Colors
const gradientStart = '#2563EB'; // Vibrant blue
const gradientMiddle = '#3B82F6'; // Medium blue
const gradientEnd = '#7C3AED'; // Rich purple

// Neutral Colors
const neutral900 = '#111827'; // Almost black
const neutral800 = '#1F2937'; // Dark gray
const neutral700 = '#374151'; // Medium dark gray
const neutral600 = '#4B5563'; // Medium gray
const neutral500 = '#6B7280'; // Light gray
const neutral400 = '#9CA3AF'; // Lighter gray
const neutral300 = '#D1D5DB'; // Very light gray
const neutral200 = '#E5E7EB'; // Almost white gray
const neutral100 = '#F3F4F6'; // Off white
const neutral50 = '#F9FAFB'; // Pure white

// Status Colors
const successGreen = '#10B981'; // Success green
const warningYellow = '#F59E0B'; // Warning yellow
const errorRed = '#EF4444'; // Error red
const infoBlue = '#3B82F6'; // Info blue

export const Colors = {
  // Primary Brand Colors
  primary: primaryBlue,
  secondary: secondaryLavender,
  accent: accentCoral,
  
  // Gradients
  gradient: {
    primary: ['#2563EB', '#3B82F6', '#7C3AED'] as const,
    blue: ['#2563EB', '#3B82F6', '#60A5FA'] as const,
    lavender: ['#7C3AED', '#A78BFA', '#C4B5FD'] as const,
    coral: ['#F97316', '#FB923C', '#FDBA74'] as const,
  },
  
  // Neutral Scale
  neutral: {
    50: neutral50,
    100: neutral100,
    200: neutral200,
    300: neutral300,
    400: neutral400,
    500: neutral500,
    600: neutral600,
    700: neutral700,
    800: neutral800,
    900: neutral900,
  },
  
  // Status Colors
  status: {
    success: successGreen,
    warning: warningYellow,
    error: errorRed,
    info: infoBlue,
  },
  
  // Light Mode Colors
  light: {
    text: neutral900,
    textSecondary: neutral600,
    background: neutral50,
    surface: neutral100,
    card: neutral100,
    tint: secondaryLavender,
    icon: neutral600,
    tabIconDefault: neutral400,
    tabIconSelected: secondaryLavender,
    border: neutral200,
    shadow: 'rgba(0, 0, 0, 0.1)',
  },
  
  // Legacy support (keeping for existing components)
  purple: secondaryLavender,
  purpleLight: '#A78BFA',
  card: neutral100,
};
