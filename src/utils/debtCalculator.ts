import { Participant, Expense, Settlement } from '../types';

/**
 * Calculate net balances for each participant
 * Positive balance means they are owed money
 * Negative balance means they owe money
 */
export function calculateNetBalances(
  participants: Participant[],
  expenses: Expense[]
): Map<string, number> {
  const balances = new Map<string, number>();
  
  // Initialize all participants with 0 balance
  participants.forEach(participant => {
    balances.set(participant.id, 0);
  });

  // Calculate total expenses and individual contributions
  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const perPersonShare = totalExpenses / participants.length;

  // Calculate what each person paid
  const paidAmounts = new Map<string, number>();
  participants.forEach(participant => {
    paidAmounts.set(participant.id, 0);
  });

  expenses.forEach(expense => {
    const currentPaid = paidAmounts.get(expense.paidBy) || 0;
    paidAmounts.set(expense.paidBy, currentPaid + expense.amount);
  });

  // Calculate net balance: what they paid minus what they should pay
  participants.forEach(participant => {
    const paid = paidAmounts.get(participant.id) || 0;
    const shouldPay = perPersonShare;
    balances.set(participant.id, paid - shouldPay);
  });

  return balances;
}

/**
 * Calculate minimum settlements using the net balance approach
 * This minimizes the number of transactions needed
 */
export function calculateSettlements(
  participants: Participant[],
  expenses: Expense[]
): Settlement[] {
  if (participants.length === 0 || expenses.length === 0) {
    return [];
  }

  const balances = calculateNetBalances(participants, expenses);
  const settlements: Settlement[] = [];

  // Create arrays of creditors (positive balance) and debtors (negative balance)
  const creditors: Array<{ id: string; name: string; amount: number }> = [];
  const debtors: Array<{ id: string; name: string; amount: number }> = [];

  participants.forEach(participant => {
    const balance = balances.get(participant.id) || 0;
    if (balance > 0.01) { // Small threshold to handle floating point precision
      creditors.push({ id: participant.id, name: participant.name, amount: balance });
    } else if (balance < -0.01) {
      debtors.push({ id: participant.id, name: participant.name, amount: -balance });
    }
  });

  // Sort creditors and debtors by amount (largest first) for optimal settlement
  creditors.sort((a, b) => b.amount - a.amount);
  debtors.sort((a, b) => b.amount - a.amount);

  let creditorIndex = 0;
  let debtorIndex = 0;

  while (creditorIndex < creditors.length && debtorIndex < debtors.length) {
    const creditor = creditors[creditorIndex];
    const debtor = debtors[debtorIndex];

    const settlementAmount = Math.min(creditor.amount, debtor.amount);

    if (settlementAmount > 0.01) { // Only create settlement if amount is significant
      settlements.push({
        from: debtor.name,
        to: creditor.name,
        amount: Math.round(settlementAmount * 100) / 100 // Round to 2 decimal places
      });
    }

    creditor.amount -= settlementAmount;
    debtor.amount -= settlementAmount;

    if (creditor.amount <= 0.01) {
      creditorIndex++;
    }
    if (debtor.amount <= 0.01) {
      debtorIndex++;
    }
  }

  return settlements;
}
