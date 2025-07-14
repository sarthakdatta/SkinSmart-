// Core application types and interfaces
export interface User {
  id: string;
  hasCompletedOnboarding: boolean;
  preferences?: UserPreferences;
}

export interface UserPreferences {
  skinType?: 'dry' | 'oily' | 'combination' | 'sensitive' | 'normal';
  skinConcerns?: string[];
  budget?: 'low' | 'medium' | 'high' | 'luxury';
  allergies?: string[];
}

export interface SkinConcern {
  id: string;
  label: string;
  severity?: 'mild' | 'moderate' | 'severe';
  category?: 'acne' | 'aging' | 'pigmentation' | 'sensitivity' | 'hydration';
}

export interface BudgetRange {
  id: string;
  label: string;
  minPrice: number;
  maxPrice: number;
}

export interface ProductRecommendation {
  id: string;
  name: string;
  price: string;
  description: string;
  affiliateLink: string;
  category: string;
  image: string;
  ingredients?: string[];
  usage?: string;
  benefits?: string[];
  skinTypes?: string[];
}

export interface SkincareRoutine {
  morning: ProductRecommendation[];
  evening: ProductRecommendation[];
  tips: string[];
  totalCost: string;
  aiInsights?: string;
  createdAt: Date;
  symptoms: string[];
  budget: string;
}

export interface SavedRoutine {
  id: string;
  name: string;
  date: string;
  symptoms: string[];
  budget: string;
  totalCost: string;
  morning: ProductRecommendation[];
  evening: ProductRecommendation[];
  tips: string[];
  aiInsights?: string;
}

export interface CameraState {
  capturedImages: string[];
  isCapturing: boolean;
  cameraType: 'front' | 'back';
  hasPermission: boolean | null;
}

export interface NavigationState {
  currentRoute: string;
  previousRoute?: string;
}

// Theme and styling types
export interface ThemeColors {
  background: string;
  surface: string;
  card: string;
  text: string;
  textSecondary: string;
  primary: string;
  secondary: string;
  accent: string;
  success: string;
  warning: string;
  error: string;
  info: string;
  border: string;
  shadow: string;
  icon: string;
  tabIconDefault: string;
  tabIconSelected: string;
  purple: string;
  purpleLight: string;
}

export type Theme = 'dark';

// Component prop types
export interface BaseComponentProps {
  children?: React.ReactNode;
  style?: any;
  testID?: string;
}

export interface ButtonProps extends BaseComponentProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
}

export interface CardProps extends BaseComponentProps {
  title?: string;
  subtitle?: string;
  onPress?: () => void;
  variant?: 'default' | 'elevated' | 'outlined';
}

export interface InputProps extends BaseComponentProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  label?: string;
  error?: string;
  multiline?: boolean;
  numberOfLines?: number;
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
}

// API and service types
export interface APIResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  error?: string;
}

export interface RateLimitStatus {
  callsMade: number;
  maxCalls: number;
  windowStart: number;
  windowEnd: number;
  canMakeCall: boolean;
}

// Animation types
export interface AnimationConfig {
  duration: number;
  delay?: number;
  easing?: 'linear' | 'ease-in' | 'ease-out' | 'ease-in-out';
}

export interface HapticFeedback {
  type: 'light' | 'medium' | 'heavy' | 'success' | 'warning' | 'error';
}

// Storage types
export interface StorageKeys {
  ONBOARDING_STATUS: 'hasCompletedOnboarding';
  SAVED_ROUTINES: 'savedRoutines';
  USER_PREFERENCES: 'userPreferences';
  CAMERA_PERMISSION: 'cameraPermission';
}

// Error types
export interface AppError {
  code: string;
  message: string;
  details?: any;
  timestamp: Date;
}

// Event tracking types
export interface AnalyticsEvent {
  name: string;
  properties?: Record<string, any>;
  timestamp: Date;
}

// Constants
export const STORAGE_KEYS: StorageKeys = {
  ONBOARDING_STATUS: 'hasCompletedOnboarding',
  SAVED_ROUTINES: 'savedRoutines',
  USER_PREFERENCES: 'userPreferences',
  CAMERA_PERMISSION: 'cameraPermission',
} as const;

export const ANIMATION_DURATIONS = {
  FAST: 200,
  NORMAL: 300,
  SLOW: 500,
  VERY_SLOW: 800,
} as const;

export const HAPTIC_TYPES = {
  LIGHT: 'light',
  MEDIUM: 'medium',
  HEAVY: 'heavy',
  SUCCESS: 'success',
  WARNING: 'warning',
  ERROR: 'error',
} as const; 