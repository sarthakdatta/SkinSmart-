import AsyncStorage from '@react-native-async-storage/async-storage';

export interface SavedRoutine {
  id: string;
  name: string;
  date: string;
  symptoms: string[];
  budget: string;
  totalCost: string;
  morning: any[];
  evening: any[];
  tips: string[];
  aiInsights?: string;
}

const SAVED_ROUTINES_KEY = 'saved_routines';

export class StorageService {
  // Get all saved routines
  static async getSavedRoutines(): Promise<SavedRoutine[]> {
    try {
      const routinesJson = await AsyncStorage.getItem(SAVED_ROUTINES_KEY);
      if (routinesJson) {
        return JSON.parse(routinesJson);
      }
      return [];
    } catch (error) {
      console.error('Error getting saved routines:', error);
      return [];
    }
  }

  // Save a new routine
  static async saveRoutine(routine: Omit<SavedRoutine, 'id' | 'date'>): Promise<SavedRoutine> {
    try {
      const existingRoutines = await this.getSavedRoutines();
      
      const newRoutine: SavedRoutine = {
        ...routine,
        id: Date.now().toString(),
        date: new Date().toISOString().split('T')[0], // YYYY-MM-DD format
      };

      const updatedRoutines = [newRoutine, ...existingRoutines];
      await AsyncStorage.setItem(SAVED_ROUTINES_KEY, JSON.stringify(updatedRoutines));
      
      return newRoutine;
    } catch (error) {
      console.error('Error saving routine:', error);
      throw new Error('Failed to save routine');
    }
  }

  // Delete a routine by ID
  static async deleteRoutine(routineId: string): Promise<void> {
    try {
      const existingRoutines = await this.getSavedRoutines();
      const updatedRoutines = existingRoutines.filter(routine => routine.id !== routineId);
      await AsyncStorage.setItem(SAVED_ROUTINES_KEY, JSON.stringify(updatedRoutines));
    } catch (error) {
      console.error('Error deleting routine:', error);
      throw new Error('Failed to delete routine');
    }
  }

  // Get a specific routine by ID
  static async getRoutineById(routineId: string): Promise<SavedRoutine | null> {
    try {
      const routines = await this.getSavedRoutines();
      return routines.find(routine => routine.id === routineId) || null;
    } catch (error) {
      console.error('Error getting routine by ID:', error);
      return null;
    }
  }

  // Clear all saved routines
  static async clearAllRoutines(): Promise<void> {
    try {
      await AsyncStorage.removeItem(SAVED_ROUTINES_KEY);
    } catch (error) {
      console.error('Error clearing routines:', error);
      throw new Error('Failed to clear routines');
    }
  }

  // Generate a routine name based on symptoms
  static generateRoutineName(symptoms: string[]): string {
    if (symptoms.length === 0) return 'Custom Routine';
    
    const symptomNames = symptoms.map(symptom => 
      symptom.charAt(0).toUpperCase() + symptom.slice(1)
    );
    
    if (symptomNames.length === 1) {
      return `${symptomNames[0]}-Fighting Routine`;
    } else if (symptomNames.length === 2) {
      return `${symptomNames[0]} & ${symptomNames[1]} Routine`;
    } else {
      return `${symptomNames[0]}, ${symptomNames[1]} & More Routine`;
    }
  }
} 