import { AccessibilityInfo, findNodeHandle } from 'react-native';

// Accessibility utilities for ensuring app accessibility

/**
 * Accessibility configuration for common UI elements
 */
export const accessibilityConfig = {
  // Button accessibility
  button: (label: string, hint?: string) => ({
    accessible: true,
    accessibilityLabel: label,
    accessibilityHint: hint,
    accessibilityRole: 'button' as const,
  }),

  // Image accessibility
  image: (label: string, hint?: string) => ({
    accessible: true,
    accessibilityLabel: label,
    accessibilityHint: hint,
    accessibilityRole: 'image',
  }),

  // Text accessibility
  text: (label: string, hint?: string) => ({
    accessible: true,
    accessibilityLabel: label,
    accessibilityHint: hint,
    accessibilityRole: 'text',
  }),

  // Input accessibility
  input: (label: string, hint?: string, value?: string) => ({
    accessible: true,
    accessibilityLabel: label,
    accessibilityHint: hint,
    accessibilityRole: 'text',
    accessibilityValue: value ? { text: value } : undefined,
  }),

  // Link accessibility
  link: (label: string, hint?: string) => ({
    accessible: true,
    accessibilityLabel: label,
    accessibilityHint: hint,
    accessibilityRole: 'link',
  }),

  // Header accessibility
  header: (label: string, level: 1 | 2 | 3 | 4 | 5 | 6 = 1) => ({
    accessible: true,
    accessibilityLabel: label,
    accessibilityRole: 'header',
    accessibilityLevel: level,
  }),

  // List item accessibility
  listItem: (label: string, hint?: string) => ({
    accessible: true,
    accessibilityLabel: label,
    accessibilityHint: hint,
    accessibilityRole: 'listitem',
  }),

  // Switch accessibility
  switch: (label: string, value: boolean, hint?: string) => ({
    accessible: true,
    accessibilityLabel: label,
    accessibilityHint: hint,
    accessibilityRole: 'switch',
    accessibilityValue: { text: value ? 'on' : 'off' },
  }),

  // Tab accessibility
  tab: (label: string, selected: boolean, hint?: string) => ({
    accessible: true,
    accessibilityLabel: label,
    accessibilityHint: hint,
    accessibilityRole: 'tab',
    accessibilityState: { selected },
  }),

  // Checkbox accessibility
  checkbox: (label: string, checked: boolean, hint?: string) => ({
    accessible: true,
    accessibilityLabel: label,
    accessibilityHint: hint,
    accessibilityRole: 'checkbox',
    accessibilityState: { checked },
  }),

  // Radio button accessibility
  radio: (label: string, selected: boolean, hint?: string) => ({
    accessible: true,
    accessibilityLabel: label,
    accessibilityHint: hint,
    accessibilityRole: 'radio',
    accessibilityState: { selected },
  }),
};

/**
 * Focus management utilities
 */
export const focusManagement = {
  // Focus a component by ref
  focus: (ref: React.RefObject<any>): void => {
    if (ref.current) {
      const node = findNodeHandle(ref.current);
      if (node) {
        AccessibilityInfo.setAccessibilityFocus(node);
      }
    }
  },

  // Announce a message to screen readers
  announce: (message: string): void => {
    AccessibilityInfo.announceForAccessibility(message);
  },

  // Check if screen reader is active
  isScreenReaderEnabled: (): Promise<boolean> => {
    return AccessibilityInfo.isScreenReaderEnabled();
  },

  // Listen for screen reader changes
  addScreenReaderListener: (callback: (enabled: boolean) => void): () => void => {
    const subscription = AccessibilityInfo.addEventListener(
      'screenReaderChanged',
      callback
    );
    return () => subscription?.remove();
  },
};

/**
 * Color contrast utilities
 */
export const colorContrast = {
  // Calculate relative luminance
  getRelativeLuminance: (r: number, g: number, b: number): number => {
    const [rs, gs, bs] = [r, g, b].map(c => {
      c = c / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
  },

  // Calculate contrast ratio
  getContrastRatio: (l1: number, l2: number): number => {
    const lighter = Math.max(l1, l2);
    const darker = Math.min(l1, l2);
    return (lighter + 0.05) / (darker + 0.05);
  },

  // Check if contrast meets WCAG AA standards
  meetsWCAGAA: (contrastRatio: number, isLargeText: boolean = false): boolean => {
    return isLargeText ? contrastRatio >= 3 : contrastRatio >= 4.5;
  },

  // Check if contrast meets WCAG AAA standards
  meetsWCAGAAA: (contrastRatio: number, isLargeText: boolean = false): boolean => {
    return isLargeText ? contrastRatio >= 4.5 : contrastRatio >= 7;
  },
};

/**
 * Semantic markup utilities
 */
export const semanticMarkup = {
  // Create semantic heading
  heading: (level: 1 | 2 | 3 | 4 | 5 | 6, text: string) => ({
    ...accessibilityConfig.header(text, level),
    style: { fontWeight: 'bold' as const },
  }),

  // Create semantic list
  list: (items: string[]) => ({
    accessible: true,
    accessibilityRole: 'list',
    children: items.map((item, index) => ({
      ...accessibilityConfig.listItem(item),
      key: index,
    })),
  }),

  // Create semantic navigation
  navigation: (label: string) => ({
    accessible: true,
    accessibilityLabel: label,
    accessibilityRole: 'navigation',
  }),

  // Create semantic main content
  main: (label: string) => ({
    accessible: true,
    accessibilityLabel: label,
    accessibilityRole: 'main',
  }),

  // Create semantic article
  article: (label: string) => ({
    accessible: true,
    accessibilityLabel: label,
    accessibilityRole: 'article',
  }),

  // Create semantic section
  section: (label: string) => ({
    accessible: true,
    accessibilityLabel: label,
    accessibilityRole: 'region',
  }),
};

/**
 * Error handling for accessibility
 */
export const accessibilityErrorHandling = {
  // Handle accessibility errors gracefully
  handleError: (error: Error, context: string): void => {
    console.warn(`Accessibility error in ${context}:`, error);
    
    // Announce error to screen reader if possible
    try {
      focusManagement.announce('An error occurred. Please try again.');
    } catch (announceError) {
      console.warn('Failed to announce accessibility error:', announceError);
    }
  },

  // Validate accessibility props
  validateProps: (props: Record<string, any>): boolean => {
    const requiredProps = ['accessible', 'accessibilityLabel'];
    return requiredProps.every(prop => props.hasOwnProperty(prop));
  },
};

/**
 * Dynamic accessibility utilities
 */
export const dynamicAccessibility = {
  // Generate accessibility label based on content
  generateLabel: (content: string, type: 'button' | 'link' | 'image' | 'text'): string => {
    switch (type) {
      case 'button':
        return `Button: ${content}`;
      case 'link':
        return `Link: ${content}`;
      case 'image':
        return `Image: ${content}`;
      case 'text':
        return content;
      default:
        return content;
    }
  },

  // Generate accessibility hint based on action
  generateHint: (action: string, context?: string): string => {
    if (context) {
      return `${action} ${context}`;
    }
    return action;
  },

  // Create live region for dynamic content
  liveRegion: (label: string, type: 'polite' | 'assertive' = 'polite') => ({
    accessible: true,
    accessibilityLabel: label,
    accessibilityRole: 'text',
    accessibilityLiveRegion: type,
  }),
};

/**
 * Testing utilities for accessibility
 */
export const accessibilityTesting = {
  // Mock accessibility info for testing
  mockAccessibilityInfo: () => ({
    isScreenReaderEnabled: jest.fn().mockResolvedValue(false),
    announceForAccessibility: jest.fn(),
    setAccessibilityFocus: jest.fn(),
    addEventListener: jest.fn().mockReturnValue({ remove: jest.fn() }),
  }),

  // Test accessibility props
  testAccessibilityProps: (component: any, expectedProps: Record<string, any>): void => {
    Object.entries(expectedProps).forEach(([key, value]) => {
      expect(component.props[key]).toBe(value);
    });
  },
}; 