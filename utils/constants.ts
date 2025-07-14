import { Dimensions } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Screen dimensions
export const SCREEN = {
  WIDTH: SCREEN_WIDTH,
  HEIGHT: SCREEN_HEIGHT,
  PADDING: 20,
  PADDING_SMALL: 12,
  PADDING_LARGE: 32,
} as const;

// Spacing scale
export const SPACING = {
  XS: 4,
  SM: 8,
  MD: 16,
  LG: 24,
  XL: 32,
  XXL: 48,
} as const;

// Border radius scale
export const BORDER_RADIUS = {
  SM: 8,
  MD: 12,
  LG: 16,
  XL: 24,
  ROUND: 50,
} as const;

// Font sizes
export const FONT_SIZE = {
  XS: 12,
  SM: 14,
  MD: 16,
  LG: 18,
  XL: 20,
  XXL: 24,
  XXXL: 32,
} as const;

// Font weights
export const FONT_WEIGHT = {
  LIGHT: '300',
  REGULAR: '400',
  MEDIUM: '500',
  SEMIBOLD: '600',
  BOLD: '700',
} as const;

// Component sizes
export const SIZES = {
  BUTTON_HEIGHT: 48,
  BUTTON_HEIGHT_SMALL: 36,
  BUTTON_HEIGHT_LARGE: 56,
  INPUT_HEIGHT: 48,
  CARD_PADDING: 16,
  ICON_SIZE: 24,
  ICON_SIZE_SMALL: 16,
  ICON_SIZE_LARGE: 32,
  AVATAR_SIZE: 40,
  AVATAR_SIZE_LARGE: 80,
} as const;

// Animation durations
export const ANIMATION = {
  FAST: 200,
  NORMAL: 300,
  SLOW: 500,
  VERY_SLOW: 800,
} as const;

// Camera constants
export const CAMERA = {
  MIN_PHOTOS: 3,
  MAX_PHOTOS: 5,
  PHOTO_QUALITY: 0.9,
  ASPECT_RATIO: '4:3',
} as const;

// AI Service constants
export const AI = {
  RATE_LIMIT_WINDOW: 60000, // 1 minute
  MAX_CALLS_PER_WINDOW: 10,
  REQUEST_TIMEOUT: 30000, // 30 seconds
  MOCK_DELAY: 2000, // 2 seconds
} as const;

// Storage keys
export const STORAGE = {
  ONBOARDING_STATUS: 'hasCompletedOnboarding',
  SAVED_ROUTINES: 'savedRoutines',
  USER_PREFERENCES: 'userPreferences',
  CAMERA_PERMISSION: 'cameraPermission',
} as const;

// Navigation constants
export const ROUTES = {
  HOME: '/',
  CAMERA: '/',
  SYMPTOMS: '/symptoms',
  RESULTS: '/results',
  SAVED: '/saved',
  SAVED_ROUTINE: '/saved-routine',
  SETTINGS: '/settings',
  ONBOARDING: '/onboarding',
  EXPLORE: '/explore',
} as const;

// Product categories
export const PRODUCT_CATEGORIES = {
  CLEANSER: 'cleanser',
  SERUM: 'serum',
  MOISTURIZER: 'moisturizer',
  SUNSCREEN: 'sunscreen',
  TREATMENT: 'treatment',
} as const;

// Budget ranges
export const BUDGET_RANGES = {
  LOW: { min: 0, max: 50 },
  MEDIUM: { min: 50, max: 150 },
  HIGH: { min: 150, max: 300 },
  LUXURY: { min: 300, max: 1000 },
} as const;

// Skin concern categories
export const SKIN_CONCERN_CATEGORIES = {
  ACNE: 'acne',
  AGING: 'aging',
  PIGMENTATION: 'pigmentation',
  SENSITIVITY: 'sensitivity',
  HYDRATION: 'hydration',
} as const;

// Error messages
export const ERROR_MESSAGES = {
  CAMERA_PERMISSION_DENIED: 'Camera access is required to analyze your skin',
  NETWORK_ERROR: 'Network error. Please check your connection and try again',
  AI_SERVICE_ERROR: 'Unable to generate recommendations. Please try again',
  STORAGE_ERROR: 'Unable to save data. Please try again',
  UNKNOWN_ERROR: 'An unexpected error occurred. Please try again',
} as const;

// Success messages
export const SUCCESS_MESSAGES = {
  ROUTINE_SAVED: 'Routine saved successfully',
  ONBOARDING_COMPLETED: 'Welcome to SkinSmart!',
  PHOTO_CAPTURED: 'Photo captured successfully',
} as const;

// Accessibility labels
export const ACCESSIBILITY = {
  CAMERA_CAPTURE: 'Capture photo',
  CAMERA_SWITCH: 'Switch camera',
  CONTINUE_BUTTON: 'Continue to symptoms',
  SAVE_BUTTON: 'Save routine',
  SETTINGS_BUTTON: 'Open settings',
  BOOKMARK_BUTTON: 'View saved routines',
} as const;

// Z-index values for proper layering
export const Z_INDEX = {
  BASE: 0,
  CARD: 1,
  OVERLAY: 10,
  MODAL: 100,
  TOOLTIP: 200,
  TOAST: 300,
} as const; 