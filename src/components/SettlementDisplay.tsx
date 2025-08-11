
import { Participant, Expense } from '../types';
import { calculateSettlements, formatCurrency } from '../utils';

interface SettlementDisplayProps {
  participants: Participant[];
  expenses: Expense[];
}

export default function SettlementDisplay({ participants, expenses }: SettlementDisplayProps) {
  const settlements = calculateSettlements(participants, expenses);

  if (participants.length < 2 || expenses.length === 0) {
    return (
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Settlement</h2>
        <div className="text-center py-8 text-gray-500">
          <div className="text-4xl mb-2">⚖️</div>
          <p>Add participants and expenses to see settlement</p>
          <p className="text-sm">The app will calculate who owes whom</p>
        </div>
      </div>
    );
  }

  if (settlements.length === 0) {
    return (
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Settlement</h2>
        <div className="text-center py-8 text-green-600">
          <div className="text-4xl mb-2">✅</div>
          <p className="font-medium">All settled!</p>
          <p className="text-sm text-gray-600">Everyone has paid their fair share</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-gray-800">Settlement</h2>
        <span className="text-sm text-gray-600 bg-gray-100 px-2 py-1 rounded">
          {settlements.length} transaction{settlements.length !== 1 ? 's' : ''}
        </span>
      </div>

      <div className="space-y-3">
        {settlements.map((settlement, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-4 bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200 rounded-lg"
          >
            <div className="flex items-center space-x-3 flex-1 min-w-0">
              {/* From person */}
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-red-100 text-red-600 rounded-full flex items-center justify-center font-medium text-sm">
                  {settlement.from.charAt(0).toUpperCase()}
                </div>
                <span className="font-medium text-gray-900 truncate">
                  {settlement.from}
                </span>
              </div>

              {/* Arrow */}
              <div className="flex items-center text-gray-400">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>

              {/* To person */}
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-green-100 text-green-600 rounded-full flex items-center justify-center font-medium text-sm">
                  {settlement.to.charAt(0).toUpperCase()}
                </div>
                <span className="font-medium text-gray-900 truncate">
                  {settlement.to}
                </span>
              </div>
            </div>

            {/* Amount */}
            <div className="ml-4 text-right">
              <div className="text-lg font-bold text-red-600">
                {formatCurrency(settlement.amount)}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="text-center">
          <p className="text-sm text-gray-600">
            <span className="font-medium">{settlements.length}</span> transaction{settlements.length !== 1 ? 's' : ''} needed to settle all debts
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Optimized to minimize the number of payments
          </p>
        </div>
      </div>

      {/* Instructions */}
      <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
        <h4 className="text-sm font-medium text-blue-800 mb-1">How to settle:</h4>
        <ul className="text-xs text-blue-700 space-y-1">
          <li>• Each person in red owes money to the person in green</li>
          <li>• Complete payments in any order</li>
          <li>• Mark expenses as paid outside this app</li>
        </ul>
      </div>
    </div>
  );
}
