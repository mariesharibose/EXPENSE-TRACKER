import { calculateNetBalances, calculateSettlements } from './debtCalculator';
import { Participant, Expense } from '../types';

// Test data
const participants: Participant[] = [
  { id: '1', name: 'Alice' },
  { id: '2', name: 'Bob' },
  { id: '3', name: 'Charlie' },
];

const expenses: Expense[] = [
  {
    id: 'e1',
    description: 'Dinner',
    amount: 300,
    paidBy: '1', // Alice
    createdAt: new Date(),
  },
  {
    id: 'e2',
    description: 'Movie tickets',
    amount: 150,
    paidBy: '2', // Bob
    createdAt: new Date(),
  },
  {
    id: 'e3',
    description: 'Taxi',
    amount: 90,
    paidBy: '1', // Alice
    createdAt: new Date(),
  },
];

// Manual test function
export function runTests() {
  console.log('Running debt calculation tests...');
  
  // Test 1: Net balances calculation
  console.log('\n--- Test 1: Net Balances ---');
  const balances = calculateNetBalances(participants, expenses);
  
  const totalExpenses = 300 + 150 + 90; // 540
  const perPersonShare = totalExpenses / 3; // 180
  
  console.log(`Total expenses: ₹${totalExpenses}`);
  console.log(`Per person share: ₹${perPersonShare}`);
  
  participants.forEach(participant => {
    const balance = balances.get(participant.id) || 0;
    console.log(`${participant.name}: ₹${balance.toFixed(2)}`);
  });
  
  // Expected:
  // Alice paid: 300 + 90 = 390, should pay: 180, balance: +210
  // Bob paid: 150, should pay: 180, balance: -30
  // Charlie paid: 0, should pay: 180, balance: -180
  
  // Test 2: Settlement calculation
  console.log('\n--- Test 2: Settlements ---');
  const settlements = calculateSettlements(participants, expenses);
  
  console.log('Settlements needed:');
  settlements.forEach((settlement, index) => {
    console.log(`${index + 1}. ${settlement.from} owes ${settlement.to} ₹${settlement.amount}`);
  });
  
  // Verify total settlement amounts
  const totalSettlements = settlements.reduce((sum, s) => sum + s.amount, 0);
  console.log(`\nTotal settlement amount: ₹${totalSettlements}`);
  
  // Test 3: Edge case - no expenses
  console.log('\n--- Test 3: No Expenses ---');
  const noExpenseSettlements = calculateSettlements(participants, []);
  console.log(`Settlements with no expenses: ${noExpenseSettlements.length}`);
  
  // Test 4: Edge case - single participant
  console.log('\n--- Test 4: Single Participant ---');
  const singleParticipant = [participants[0]];
  const singleSettlements = calculateSettlements(singleParticipant, expenses);
  console.log(`Settlements with single participant: ${singleSettlements.length}`);
  
  console.log('\nAll tests completed!');
}

// Export for potential use in actual testing framework
export { participants as testParticipants, expenses as testExpenses };
