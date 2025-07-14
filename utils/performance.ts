import React from 'react';
import { InteractionManager } from 'react-native';

// Performance utilities for optimizing app performance

/**
 * Debounce function to limit how often a function can be called
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

/**
 * Throttle function to limit function execution frequency
 */
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean;
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

/**
 * Lazy load components to reduce initial bundle size
 */
export function lazyLoad<T extends React.ComponentType<any>>(
  importFunc: () => Promise<{ default: T }>,
  fallback?: React.ComponentType
): React.LazyExoticComponent<T> {
  return React.lazy(() => 
    importFunc().catch(() => {
      if (fallback) {
        return { default: fallback as T };
      }
      throw new Error('Failed to load component');
    })
  );
}

/**
 * Memoize expensive calculations
 */
export function memoize<T extends (...args: any[]) => any>(
  func: T,
  resolver?: (...args: Parameters<T>) => string
): T {
  const cache = new Map<string, ReturnType<T>>();
  
  return ((...args: Parameters<T>) => {
    const key = resolver ? resolver(...args) : JSON.stringify(args);
    
    if (cache.has(key)) {
      return cache.get(key);
    }
    
    const result = func(...args);
    cache.set(key, result);
    return result;
  }) as T;
}

/**
 * Run function after interactions are complete
 */
export function runAfterInteractions(task: () => void): void {
  InteractionManager.runAfterInteractions(() => {
    task();
  });
}

/**
 * Batch multiple state updates together
 */
export function batchUpdates(updates: (() => void)[]): void {
  InteractionManager.runAfterInteractions(() => {
    updates.forEach(update => update());
  });
}

/**
 * Optimize image loading
 */
export const imageOptimization = {
  // Preload critical images
  preloadImages: (imageSources: string[]): void => {
    imageSources.forEach(source => {
      const img = new Image();
      img.src = source;
    });
  },

  // Lazy load images
  lazyLoadImage: (source: string, placeholder?: string): string => {
    // In a real implementation, you'd use a proper image lazy loading library
    return source;
  },
};

/**
 * Memory management utilities
 */
export const memoryManagement = {
  // Clear non-essential caches
  clearCaches: (): void => {
    // Clear image cache, etc.
    if ((global as any).ImageCache) {
      (global as any).ImageCache.clearCache();
    }
  },

  // Monitor memory usage
  getMemoryUsage: (): number => {
    if (global.performance && (global.performance as any).memory) {
      return (global.performance as any).memory.usedJSHeapSize;
    }
    return 0;
  },
};

/**
 * Network optimization utilities
 */
export const networkOptimization = {
  // Retry failed requests with exponential backoff
  retryWithBackoff: async <T>(
    fn: () => Promise<T>,
    maxRetries: number = 3,
    baseDelay: number = 1000
  ): Promise<T> => {
    let lastError: Error;
    
    for (let i = 0; i < maxRetries; i++) {
      try {
        return await fn();
      } catch (error) {
        lastError = error as Error;
        if (i < maxRetries - 1) {
          const delay = baseDelay * Math.pow(2, i);
          await new Promise(resolve => setTimeout(resolve, delay));
        }
      }
    }
    
    throw lastError!;
  },

  // Cache API responses
  cacheResponse: <T>(key: string, data: T, ttl: number = 300000): void => {
    const cacheData = {
      data,
      timestamp: Date.now(),
      ttl,
    };
    
    try {
      localStorage.setItem(key, JSON.stringify(cacheData));
    } catch (error) {
      console.warn('Failed to cache response:', error);
    }
  },

  // Get cached response
  getCachedResponse: <T>(key: string): T | null => {
    try {
      const cached = localStorage.getItem(key);
      if (!cached) return null;
      
      const cacheData = JSON.parse(cached);
      const now = Date.now();
      
      if (now - cacheData.timestamp > cacheData.ttl) {
        localStorage.removeItem(key);
        return null;
      }
      
      return cacheData.data;
    } catch (error) {
      console.warn('Failed to get cached response:', error);
      return null;
    }
  },
};

/**
 * Bundle size optimization utilities
 */
export const bundleOptimization = {
  // Dynamic imports for code splitting
  dynamicImport: async <T>(modulePath: string): Promise<T> => {
    try {
      const module = await import(modulePath);
      return module.default || module;
    } catch (error) {
      console.error('Failed to dynamically import module:', error);
      throw error;
    }
  },

  // Tree shaking helpers
  treeShake: {
    // Only import what you need
    importOnly: <T>(module: any, keys: (keyof T)[]): Partial<T> => {
      const result: Partial<T> = {};
      keys.forEach(key => {
        if (module[key] !== undefined) {
          result[key] = module[key];
        }
      });
      return result;
    },
  },
};

/**
 * Animation performance utilities
 */
export const animationOptimization = {
  // Use native driver when possible
  useNativeDriver: (property: string): boolean => {
    const nativeProperties = ['opacity', 'transform', 'translateX', 'translateY'];
    return nativeProperties.includes(property);
  },

  // Optimize animation timing
  optimizeTiming: (duration: number, complexity: number = 1): number => {
    // Adjust duration based on device performance
    const baseDuration = duration;
    const adjustedDuration = baseDuration * Math.min(complexity, 2);
    return Math.max(adjustedDuration, 100); // Minimum 100ms
  },
};

/**
 * Component optimization utilities
 */
export const componentOptimization = {
  // Prevent unnecessary re-renders
  shouldComponentUpdate: <T extends Record<string, any>>(
    prevProps: T,
    nextProps: T,
    keysToCompare: (keyof T)[]
  ): boolean => {
    return keysToCompare.some(key => prevProps[key] !== nextProps[key]);
  },

  // Optimize list rendering
  optimizeList: {
    // Get item key for FlatList optimization
    getItemKey: (item: any, index: number): string => {
      return item.id || item.key || `item-${index}`;
    },

    // Optimize item rendering
    shouldItemUpdate: (prevItem: any, nextItem: any): boolean => {
      return JSON.stringify(prevItem) !== JSON.stringify(nextItem);
    },
  },
}; 