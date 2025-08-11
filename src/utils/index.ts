export * from './debtCalculator';
export * from './localStorage';

/**
 * Generate a unique ID
 */
export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

/**
 * Format currency amount
 */
export function formatCurrency(amount: number): string {
  return `₹${amount.toFixed(2)}`;
}

/**
 * Validate participant name
 */
export function validateParticipantName(name: string, existingNames: string[]): string | null {
  const trimmedName = name.trim();
  
  if (!trimmedName) {
    return 'Name cannot be empty';
  }
  
  if (trimmedName.length < 2) {
    return 'Name must be at least 2 characters long';
  }
  
  if (trimmedName.length > 50) {
    return 'Name must be less than 50 characters';
  }
  
  if (existingNames.includes(trimmedName)) {
    return 'This name already exists';
  }
  
  return null;
}

/**
 * Validate expense amount
 */
export function validateExpenseAmount(amount: string): string | null {
  const numAmount = parseFloat(amount);
  
  if (isNaN(numAmount)) {
    return 'Please enter a valid number';
  }
  
  if (numAmount <= 0) {
    return 'Amount must be greater than 0';
  }
  
  if (numAmount > 1000000) {
    return 'Amount must be less than ₹10,00,000';
  }
  
  return null;
}
