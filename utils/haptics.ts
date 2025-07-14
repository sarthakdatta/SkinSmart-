import * as Haptics from 'expo-haptics';
import { HAPTIC_TYPES } from '../types';

/**
 * Centralized haptic feedback utility
 * Provides consistent haptic feedback across the app
 */
export class HapticService {
  /**
   * Trigger light haptic feedback
   * Used for subtle interactions like button taps
   */
  static light(): void {
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch (error) {
      console.warn('Haptic feedback not available:', error);
    }
  }

  /**
   * Trigger medium haptic feedback
   * Used for moderate interactions like camera switching
   */
  static medium(): void {
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    } catch (error) {
      console.warn('Haptic feedback not available:', error);
    }
  }

  /**
   * Trigger heavy haptic feedback
   * Used for significant interactions like photo capture
   */
  static heavy(): void {
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    } catch (error) {
      console.warn('Haptic feedback not available:', error);
    }
  }

  /**
   * Trigger success haptic feedback
   * Used for successful actions like saving routines
   */
  static success(): void {
    try {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch (error) {
      console.warn('Haptic feedback not available:', error);
    }
  }

  /**
   * Trigger warning haptic feedback
   * Used for warnings or important notifications
   */
  static warning(): void {
    try {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    } catch (error) {
      console.warn('Haptic feedback not available:', error);
    }
  }

  /**
   * Trigger error haptic feedback
   * Used for errors or failed actions
   */
  static error(): void {
    try {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    } catch (error) {
      console.warn('Haptic feedback not available:', error);
    }
  }

  /**
   * Trigger haptic feedback based on type
   * @param type - The type of haptic feedback to trigger
   */
  static trigger(type: keyof typeof HAPTIC_TYPES): void {
    switch (type) {
      case 'LIGHT':
        this.light();
        break;
      case 'MEDIUM':
        this.medium();
        break;
      case 'HEAVY':
        this.heavy();
        break;
      case 'SUCCESS':
        this.success();
        break;
      case 'WARNING':
        this.warning();
        break;
      case 'ERROR':
        this.error();
        break;
      default:
        this.light();
    }
  }

  /**
   * Check if haptic feedback is available on the device
   * @returns Promise<boolean> - Whether haptics are available
   */
  static async isAvailable(): Promise<boolean> {
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      return true;
    } catch {
      return false;
    }
  }
}

// Convenience functions for common interactions
export const haptics = {
  button: () => HapticService.light(),
  camera: () => HapticService.heavy(),
  switch: () => HapticService.medium(),
  success: () => HapticService.success(),
  error: () => HapticService.error(),
  warning: () => HapticService.warning(),
}; 