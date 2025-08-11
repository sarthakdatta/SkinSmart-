import { Colors } from '../constants/Colors';

export type Theme = 'light';

export interface ThemeColors {
  // Background colors
  background: string;
  surface: string;
  card: string;
  
  // Text colors
  text: string;
  textSecondary: string;
  
  // Interactive colors
  primary: string;
  secondary: string;
  accent: string;
  
  // Status colors
  success: string;
  warning: string;
  error: string;
  info: string;
  
  // Border and shadow
  border: string;
  shadow: string;
  
  // Icon colors
  icon: string;
  tabIconDefault: string;
  tabIconSelected: string;
  
  // Neutral colors
  neutral: {
    50: string;
    100: string;
    200: string;
    300: string;
    400: string;
    500: string;
    600: string;
    700: string;
    800: string;
    900: string;
  };
  
  // Legacy support
  purple: string;
  purpleLight: string;
}

export function useTheme(): { theme: Theme; colors: ThemeColors } {
  const theme: Theme = 'light';
  
  const colors: ThemeColors = {
    // Background colors
    background: Colors.light.background,
    surface: Colors.light.surface,
    card: Colors.light.card,
    
    // Text colors
    text: Colors.light.text,
    textSecondary: Colors.light.textSecondary,
    
    // Interactive colors
    primary: Colors.primary,
    secondary: Colors.secondary,
    accent: Colors.accent,
    
    // Status colors
    success: Colors.status.success,
    warning: Colors.status.warning,
    error: Colors.status.error,
    info: Colors.status.info,
    
    // Border and shadow
    border: Colors.light.border,
    shadow: Colors.light.shadow,
    
    // Icon colors
    icon: Colors.light.icon,
    tabIconDefault: Colors.light.tabIconDefault,
    tabIconSelected: Colors.light.tabIconSelected,
    
    // Neutral colors
    neutral: Colors.neutral,
    
    // Legacy support
    purple: Colors.purple,
    purpleLight: Colors.purpleLight,
  };
  
  return { theme, colors };
}

// Legacy hook for backward compatibility - always returns light mode colors
export function useThemeColor(
  props: { light?: string; dark?: string },
  colorName: keyof typeof Colors.light
) {
  const { colors } = useTheme();
  
  const colorFromProps = props.light;
  
  if (colorFromProps) {
    return colorFromProps;
  } else {
    return Colors.light[colorName];
  }
} 