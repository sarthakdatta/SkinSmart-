import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE } from './constants';

/**
 * Centralized storage utility for AsyncStorage operations
 * Provides type-safe storage with error handling and logging
 */
export class StorageService {
  /**
   * Store a value in AsyncStorage
   * @param key - Storage key
   * @param value - Value to store (will be JSON stringified)
   * @returns Promise<void>
   */
  static async set<T>(key: string, value: T): Promise<void> {
    try {
      const jsonValue = JSON.stringify(value);
      await AsyncStorage.setItem(key, jsonValue);
    } catch (error) {
      console.error(`StorageService: Failed to set ${key}:`, error);
      throw new Error(`Failed to save data for key: ${key}`);
    }
  }

  /**
   * Retrieve a value from AsyncStorage
   * @param key - Storage key
   * @returns Promise<T | null> - The stored value or null if not found
   */
  static async get<T>(key: string): Promise<T | null> {
    try {
      const jsonValue = await AsyncStorage.getItem(key);
      return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (error) {
      console.error(`StorageService: Failed to get ${key}:`, error);
      return null;
    }
  }

  /**
   * Remove a value from AsyncStorage
   * @param key - Storage key
   * @returns Promise<void>
   */
  static async remove(key: string): Promise<void> {
    try {
      await AsyncStorage.removeItem(key);
    } catch (error) {
      console.error(`StorageService: Failed to remove ${key}:`, error);
      throw new Error(`Failed to remove data for key: ${key}`);
    }
  }

  /**
   * Clear all data from AsyncStorage
   * @returns Promise<void>
   */
  static async clear(): Promise<void> {
    try {
      await AsyncStorage.clear();
    } catch (error) {
      console.error('StorageService: Failed to clear storage:', error);
      throw new Error('Failed to clear storage');
    }
  }

  /**
   * Get all keys from AsyncStorage
   * @returns Promise<string[]> - Array of storage keys
   */
  static async getAllKeys(): Promise<string[]> {
    try {
      const keys = await AsyncStorage.getAllKeys();
      return [...keys];
    } catch (error) {
      console.error('StorageService: Failed to get all keys:', error);
      return [];
    }
  }

  /**
   * Check if a key exists in AsyncStorage
   * @param key - Storage key
   * @returns Promise<boolean> - Whether the key exists
   */
  static async hasKey(key: string): Promise<boolean> {
    try {
      const keys = await AsyncStorage.getAllKeys();
      return keys.includes(key);
    } catch (error) {
      console.error(`StorageService: Failed to check key ${key}:`, error);
      return false;
    }
  }

  /**
   * Get storage size information
   * @returns Promise<{ used: number; total: number }> - Storage usage info
   */
  static async getStorageInfo(): Promise<{ used: number; total: number }> {
    try {
      const keys = await AsyncStorage.getAllKeys();
      let totalSize = 0;

      for (const key of keys) {
        const value = await AsyncStorage.getItem(key);
        if (value) {
          totalSize += value.length;
        }
      }

      return {
        used: totalSize,
        total: 6 * 1024 * 1024, // 6MB typical limit
      };
    } catch (error) {
      console.error('StorageService: Failed to get storage info:', error);
      return { used: 0, total: 0 };
    }
  }
}

// Specific storage methods for app data
export class AppStorage {
  /**
   * Save onboarding completion status
   * @param completed - Whether onboarding is completed
   */
  static async setOnboardingStatus(completed: boolean): Promise<void> {
    await StorageService.set(STORAGE.ONBOARDING_STATUS, completed);
  }

  /**
   * Get onboarding completion status
   * @returns Promise<boolean | null> - Onboarding status
   */
  static async getOnboardingStatus(): Promise<boolean | null> {
    return await StorageService.get<boolean>(STORAGE.ONBOARDING_STATUS);
  }

  /**
   * Save user preferences
   * @param preferences - User preferences object
   */
  static async setUserPreferences(preferences: any): Promise<void> {
    await StorageService.set(STORAGE.USER_PREFERENCES, preferences);
  }

  /**
   * Get user preferences
   * @returns Promise<any | null> - User preferences
   */
  static async getUserPreferences(): Promise<any | null> {
    return await StorageService.get(STORAGE.USER_PREFERENCES);
  }

  /**
   * Save camera permission status
   * @param granted - Whether camera permission is granted
   */
  static async setCameraPermission(granted: boolean): Promise<void> {
    await StorageService.set(STORAGE.CAMERA_PERMISSION, granted);
  }

  /**
   * Get camera permission status
   * @returns Promise<boolean | null> - Camera permission status
   */
  static async getCameraPermission(): Promise<boolean | null> {
    return await StorageService.get<boolean>(STORAGE.CAMERA_PERMISSION);
  }

  /**
   * Save a skincare routine
   * @param routine - Skincare routine object
   */
  static async saveRoutine(routine: any): Promise<void> {
    try {
      const existingRoutines = await this.getSavedRoutines();
      const updatedRoutines = [...(existingRoutines || []), routine];
      await StorageService.set(STORAGE.SAVED_ROUTINES, updatedRoutines);
    } catch (error) {
      console.error('AppStorage: Failed to save routine:', error);
      throw new Error('Failed to save routine');
    }
  }

  /**
   * Get all saved routines
   * @returns Promise<any[] | null> - Array of saved routines
   */
  static async getSavedRoutines(): Promise<any[] | null> {
    return await StorageService.get<any[]>(STORAGE.SAVED_ROUTINES);
  }

  /**
   * Delete a specific routine
   * @param routineId - ID of the routine to delete
   */
  static async deleteRoutine(routineId: string): Promise<void> {
    try {
      const existingRoutines = await this.getSavedRoutines();
      if (existingRoutines) {
        const updatedRoutines = existingRoutines.filter(
          (routine) => routine.id !== routineId
        );
        await StorageService.set(STORAGE.SAVED_ROUTINES, updatedRoutines);
      }
    } catch (error) {
      console.error('AppStorage: Failed to delete routine:', error);
      throw new Error('Failed to delete routine');
    }
  }

  /**
   * Clear all saved routines
   */
  static async clearSavedRoutines(): Promise<void> {
    await StorageService.set(STORAGE.SAVED_ROUTINES, []);
  }
}

// Review prompt tracking keys
const FIRST_LAUNCH_DATE_KEY = 'firstLaunchDate';
const LAUNCH_COUNT_KEY = 'launchCount';
const HAS_SHOWN_REVIEW_PROMPT_KEY = 'hasShownReviewPrompt';

export const ReviewPromptStorage = {
  async incrementLaunchCount() {
    const count = await StorageService.get<number>(LAUNCH_COUNT_KEY);
    const newCount = (count ?? 0) + 1;
    await StorageService.set(LAUNCH_COUNT_KEY, newCount);
    return newCount;
  },
  async getLaunchCount() {
    return (await StorageService.get<number>(LAUNCH_COUNT_KEY)) ?? 0;
  },
  async getFirstLaunchDate() {
    return await StorageService.get<string>(FIRST_LAUNCH_DATE_KEY);
  },
  async setFirstLaunchDate(date: string) {
    await StorageService.set(FIRST_LAUNCH_DATE_KEY, date);
  },
  async hasShownReviewPrompt() {
    return (await StorageService.get<boolean>(HAS_SHOWN_REVIEW_PROMPT_KEY)) ?? false;
  },
  async setHasShownReviewPrompt() {
    await StorageService.set(HAS_SHOWN_REVIEW_PROMPT_KEY, true);
  },
};

// Export convenience functions
export const storage = {
  set: StorageService.set,
  get: StorageService.get,
  remove: StorageService.remove,
  clear: StorageService.clear,
  hasKey: StorageService.hasKey,
  getInfo: StorageService.getStorageInfo,
}; 