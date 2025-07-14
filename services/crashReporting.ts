import { Platform } from 'react-native';

// Crash reporting service interface
export interface CrashReporter {
  init(): void;
  captureException(error: Error, context?: Record<string, any>): void;
  captureMessage(message: string, level?: 'info' | 'warning' | 'error'): void;
  setUser(userId: string, email?: string, name?: string): void;
  setTag(key: string, value: string): void;
  setContext(key: string, context: Record<string, any>): void;
}

// Simple crash reporter implementation (can be replaced with Sentry)
class SimpleCrashReporter implements CrashReporter {
  private isInitialized = false;
  private userInfo: { id?: string; email?: string; name?: string } = {};
  private tags: Record<string, string> = {};
  private context: Record<string, any> = {};

  init(): void {
    if (this.isInitialized) return;
    
    // Set up global error handler
    this.setupGlobalErrorHandler();
    this.isInitialized = true;
    
    console.log('Crash reporter initialized');
  }

  captureException(error: Error, context?: Record<string, any>): void {
    const errorInfo = {
      message: error.message,
      stack: error.stack,
      name: error.name,
      timestamp: new Date().toISOString(),
      user: this.userInfo,
      tags: this.tags,
      context: { ...this.context, ...context },
    };

    // Log to console in development
    if (__DEV__) {
      console.error('Crash Report:', errorInfo);
    }

    // In production, you would send this to your crash reporting service
    // Example: Sentry.captureException(error, { extra: errorInfo });
    
    // For now, we'll just store it locally
    this.storeError(errorInfo);
  }

  captureMessage(message: string, level: 'info' | 'warning' | 'error' = 'info'): void {
    const messageInfo = {
      message,
      level,
      timestamp: new Date().toISOString(),
      user: this.userInfo,
      tags: this.tags,
      context: this.context,
    };

    if (__DEV__) {
      console.log(`Crash Report [${level.toUpperCase()}]:`, messageInfo);
    }

    this.storeError(messageInfo);
  }

  setUser(userId: string, email?: string, name?: string): void {
    this.userInfo = { id: userId, email, name };
  }

  setTag(key: string, value: string): void {
    this.tags[key] = value;
  }

  setContext(key: string, context: Record<string, any>): void {
    this.context[key] = context;
  }

  private setupGlobalErrorHandler(): void {
    // Add event listener for unhandled promise rejections (web only)
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      window.addEventListener('unhandledrejection', this.unhandledRejectionHandler.bind(this));
    } else if (Platform.OS !== 'web' && (global as any).ErrorUtils) {
      (global as any).ErrorUtils.setGlobalHandler((error: Error, isFatal: boolean) => {
        this.captureException(error, { isFatal });
      });
    }
  }

  private unhandledRejectionHandler(event: any) {
    const error = event.reason || new Error('Unhandled Promise Rejection');
    this.captureException(error, { type: 'unhandledRejection' });
  }

  private storeError(errorInfo: any): void {
    try {
      // Store in AsyncStorage for debugging purposes
      // In production, you'd send this to your crash reporting service
      const existingErrors = this.getStoredErrors();
      existingErrors.push(errorInfo);
      
      // Keep only last 10 errors
      if (existingErrors.length > 10) {
        existingErrors.splice(0, existingErrors.length - 10);
      }
      
      // AsyncStorage.setItem('crash_reports', JSON.stringify(existingErrors));
      console.log('Error stored locally:', errorInfo);
    } catch (error) {
      console.error('Failed to store error:', error);
    }
  }

  private getStoredErrors(): any[] {
    try {
      // const stored = await AsyncStorage.getItem('crash_reports');
      // return stored ? JSON.parse(stored) : [];
      return [];
    } catch {
      return [];
    }
  }
}

// Export singleton instance
export const crashReporter = new SimpleCrashReporter();

// Helper function to wrap async functions with error handling
export function withErrorHandling<T extends any[], R>(
  fn: (...args: T) => Promise<R>,
  context?: Record<string, any>
): (...args: T) => Promise<R> {
  return async (...args: T): Promise<R> => {
    try {
      return await fn(...args);
    } catch (error) {
      crashReporter.captureException(error as Error, context);
      throw error;
    }
  };
}

// Helper function to wrap synchronous functions with error handling
export function withSyncErrorHandling<T extends any[], R>(
  fn: (...args: T) => R,
  context?: Record<string, any>
): (...args: T) => R {
  return (...args: T): R => {
    try {
      return fn(...args);
    } catch (error) {
      crashReporter.captureException(error as Error, context);
      throw error;
    }
  };
} 