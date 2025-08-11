
import { Participant, Expense } from '../types';
import { formatCurrency } from '../utils';

interface ExpenseListProps {
  expenses: Expense[];
  participants: Participant[];
  onDeleteExpense: (expenseId: string) => void;
}

export default function ExpenseList({ expenses, participants, onDeleteExpense }: ExpenseListProps) {
  const getParticipantName = (participantId: string) => {
    const participant = participants.find(p => p.id === participantId);
    return participant ? participant.name : 'Unknown';
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-IN', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  const totalAmount = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  if (expenses.length === 0) {
    return (
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Expenses</h2>
        <div className="text-center py-8 text-gray-500">
          <div className="text-4xl mb-2">📝</div>
          <p>No expenses recorded yet</p>
          <p className="text-sm">Add your first expense to get started</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
        <h2 className="text-xl font-semibold text-gray-800">
          Expenses ({expenses.length})
        </h2>
        <div className="text-lg font-semibold text-primary-600 mt-1 sm:mt-0">
          Total: {formatCurrency(totalAmount)}
        </div>
      </div>

      <div className="space-y-3">
        {expenses.map((expense) => (
          <div
            key={expense.id}
            className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
          >
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between">
              {/* Main expense info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-gray-900 truncate">
                      {expense.description}
                    </h3>
                    <div className="mt-1 flex flex-col sm:flex-row sm:items-center text-sm text-gray-600 space-y-1 sm:space-y-0 sm:space-x-4">
                      <span className="flex items-center">
                        <span className="font-medium">Paid by:</span>
                        <span className="ml-1 px-2 py-1 bg-primary-100 text-primary-700 rounded-full text-xs">
                          {getParticipantName(expense.paidBy)}
                        </span>
                      </span>
                      <span className="text-gray-500">
                        {formatDate(expense.createdAt)}
                      </span>
                    </div>
                  </div>
                  
                  {/* Amount and delete button */}
                  <div className="flex items-center space-x-3 ml-4">
                    <span className="text-lg font-semibold text-gray-900">
                      {formatCurrency(expense.amount)}
                    </span>
                    <button
                      onClick={() => onDeleteExpense(expense.id)}
                      className="text-red-600 hover:text-red-800 p-1 rounded transition-colors"
                      title="Delete expense"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="flex justify-between items-center text-sm text-gray-600">
          <span>Average per person:</span>
          <span className="font-medium">
            {formatCurrency(totalAmount / participants.length)}
          </span>
        </div>
      </div>
    </div>
  );
}
