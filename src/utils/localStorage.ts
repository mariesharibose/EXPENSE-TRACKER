import { AppState } from '../types';

const STORAGE_KEY = 'expense-splitter-data';

/**
 * Save app state to localStorage
 */
export function saveToLocalStorage(state: AppState): void {
  try {
    const serializedState = JSON.stringify(state);
    localStorage.setItem(STORAGE_KEY, serializedState);
  } catch (error) {
    console.error('Failed to save to localStorage:', error);
  }
}

/**
 * Load app state from localStorage
 */
export function loadFromLocalStorage(): AppState | null {
  try {
    const serializedState = localStorage.getItem(STORAGE_KEY);
    if (serializedState === null) {
      return null;
    }
    
    const state = JSON.parse(serializedState);
    
    // Convert date strings back to Date objects
    if (state.expenses) {
      state.expenses = state.expenses.map((expense: any) => ({
        ...expense,
        createdAt: new Date(expense.createdAt)
      }));
    }
    
    return state;
  } catch (error) {
    console.error('Failed to load from localStorage:', error);
    return null;
  }
}

/**
 * Clear all data from localStorage
 */
export function clearLocalStorage(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear localStorage:', error);
  }
}
