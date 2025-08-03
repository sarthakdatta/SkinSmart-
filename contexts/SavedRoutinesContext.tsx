import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { SavedRoutine } from '../types';
import { AppStorage } from '../utils/storage';

interface SavedRoutinesContextType {
  savedRoutines: SavedRoutine[];
  loading: boolean;
  saveRoutine: (routine: Omit<SavedRoutine, 'id' | 'date'>) => Promise<SavedRoutine>;
  deleteRoutine: (routineId: string) => Promise<void>;
  refreshRoutines: () => Promise<void>;
  clearAllRoutines: () => Promise<void>;
}

const SavedRoutinesContext = createContext<SavedRoutinesContextType | undefined>(undefined);

interface SavedRoutinesProviderProps {
  children: ReactNode;
}

export const SavedRoutinesProvider: React.FC<SavedRoutinesProviderProps> = ({ children }) => {
  const [savedRoutines, setSavedRoutines] = useState<SavedRoutine[]>([]);
  const [loading, setLoading] = useState(true);

  const loadRoutines = async () => {
    try {
      setLoading(true);
      const routines = await AppStorage.getSavedRoutines();
      setSavedRoutines(routines ?? []);
    } catch (error) {
      console.error('Error loading saved routines:', error);
    } finally {
      setLoading(false);
    }
  };

  const saveRoutine = async (routine: Omit<SavedRoutine, 'id' | 'date'>): Promise<SavedRoutine> => {
    try {
      // Generate id and date for the new routine
      const newRoutine: SavedRoutine = {
        ...routine,
        id: Date.now().toString(),
        date: new Date().toISOString().split('T')[0],
      };
      await AppStorage.saveRoutine(newRoutine);
      setSavedRoutines(prev => [newRoutine, ...prev]);
      return newRoutine;
    } catch (error) {
      console.error('Error saving routine:', error);
      throw error;
    }
  };

  const deleteRoutine = async (routineId: string): Promise<void> => {
    try {
      await AppStorage.deleteRoutine(routineId);
      setSavedRoutines(prev => prev.filter(routine => routine.id !== routineId));
    } catch (error) {
      console.error('Error deleting routine:', error);
      throw error;
    }
  };

  const refreshRoutines = async (): Promise<void> => {
    await loadRoutines();
  };

  const clearAllRoutines = async (): Promise<void> => {
    try {
      await AppStorage.clearSavedRoutines();
      setSavedRoutines([]);
    } catch (error) {
      console.error('Error clearing routines:', error);
      throw error;
    }
  };

  useEffect(() => {
    loadRoutines();
  }, []);

  const value = {
    savedRoutines,
    loading,
    saveRoutine,
    deleteRoutine,
    refreshRoutines,
    clearAllRoutines,
  };

  return (
    <SavedRoutinesContext.Provider value={value}>
      {children}
    </SavedRoutinesContext.Provider>
  );
};

export const useSavedRoutines = (): SavedRoutinesContextType => {
  const context = useContext(SavedRoutinesContext);
  if (context === undefined) {
    throw new Error('useSavedRoutines must be used within a SavedRoutinesProvider');
  }
  return context;
}; 