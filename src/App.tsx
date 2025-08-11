import { useState, useEffect } from 'react';
import { Participant, Expense, AppState } from './types';
import { ParticipantManager, ExpenseForm, ExpenseList, SettlementDisplay } from './components';
import { saveToLocalStorage, loadFromLocalStorage, clearLocalStorage } from './utils';
// import { runTests } from './utils/debtCalculator.test'; // Uncomment for testing

function App() {
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [activeTab, setActiveTab] = useState<'participants' | 'expenses' | 'settlement'>('participants');

  // Load data from localStorage on component mount
  useEffect(() => {
    const savedData = loadFromLocalStorage();
    if (savedData) {
      setParticipants(savedData.participants || []);
      setExpenses(savedData.expenses || []);
    }
  }, []);

  // Save data to localStorage whenever state changes
  useEffect(() => {
    const appState: AppState = { participants, expenses };
    saveToLocalStorage(appState);
  }, [participants, expenses]);

  const handleAddParticipant = (participant: Participant) => {
    setParticipants(prev => [...prev, participant]);
  };

  const handleRemoveParticipant = (participantId: string) => {
    // Remove participant and their expenses
    setParticipants(prev => prev.filter(p => p.id !== participantId));
    setExpenses(prev => prev.filter(e => e.paidBy !== participantId));
  };

  const handleAddExpense = (expense: Expense) => {
    setExpenses(prev => [...prev, expense]);
  };

  const handleDeleteExpense = (expenseId: string) => {
    setExpenses(prev => prev.filter(e => e.id !== expenseId));
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all data? This action cannot be undone.')) {
      setParticipants([]);
      setExpenses([]);
      clearLocalStorage();
    }
  };

  const tabs = [
    { id: 'participants' as const, label: 'Participants', icon: '👥' },
    { id: 'expenses' as const, label: 'Expenses', icon: '💰' },
    { id: 'settlement' as const, label: 'Settlement', icon: '⚖️' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Expense Splitter</h1>
              <p className="text-sm text-gray-600 mt-1">
                Split expenses fairly among friends
              </p>
            </div>
            
            {(participants.length > 0 || expenses.length > 0) && (
              <button
                onClick={handleClearAll}
                className="mt-3 sm:mt-0 text-sm text-red-600 hover:text-red-800 transition-colors"
              >
                Clear All Data
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex space-x-8 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                  activeTab === tab.id
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
                {tab.id === 'participants' && participants.length > 0 && (
                  <span className="bg-primary-100 text-primary-600 text-xs rounded-full px-2 py-1">
                    {participants.length}
                  </span>
                )}
                {tab.id === 'expenses' && expenses.length > 0 && (
                  <span className="bg-primary-100 text-primary-600 text-xs rounded-full px-2 py-1">
                    {expenses.length}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-6">
        <div className="space-y-6">
          {activeTab === 'participants' && (
            <ParticipantManager
              participants={participants}
              onAddParticipant={handleAddParticipant}
              onRemoveParticipant={handleRemoveParticipant}
            />
          )}

          {activeTab === 'expenses' && (
            <>
              <ExpenseForm
                participants={participants}
                onAddExpense={handleAddExpense}
              />
              <ExpenseList
                expenses={expenses}
                participants={participants}
                onDeleteExpense={handleDeleteExpense}
              />
            </>
          )}

          {activeTab === 'settlement' && (
            <SettlementDisplay
              participants={participants}
              expenses={expenses}
            />
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 py-6 text-center text-sm text-gray-500 border-t border-gray-200">
        <p>Built with React & Tailwind CSS</p>
      </footer>
    </div>
  );
}

export default App;
