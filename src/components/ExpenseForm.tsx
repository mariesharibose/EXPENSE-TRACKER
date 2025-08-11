import React, { useState } from 'react';
import { Participant, Expense } from '../types';
import { generateId, validateExpenseAmount } from '../utils';

interface ExpenseFormProps {
  participants: Participant[];
  onAddExpense: (expense: Expense) => void;
}

export default function ExpenseForm({ participants, onAddExpense }: ExpenseFormProps) {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [paidBy, setPaidBy] = useState('');
  const [errors, setErrors] = useState<{
    description?: string;
    amount?: string;
    paidBy?: string;
  }>({});

  const validateForm = () => {
    const newErrors: typeof errors = {};

    // Validate description
    if (!description.trim()) {
      newErrors.description = 'Description is required';
    } else if (description.trim().length < 3) {
      newErrors.description = 'Description must be at least 3 characters';
    } else if (description.trim().length > 100) {
      newErrors.description = 'Description must be less than 100 characters';
    }

    // Validate amount
    const amountError = validateExpenseAmount(amount);
    if (amountError) {
      newErrors.amount = amountError;
    }

    // Validate paidBy
    if (!paidBy) {
      newErrors.paidBy = 'Please select who paid';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    const newExpense: Expense = {
      id: generateId(),
      description: description.trim(),
      amount: parseFloat(amount),
      paidBy,
      createdAt: new Date(),
    };

    onAddExpense(newExpense);
    
    // Reset form
    setDescription('');
    setAmount('');
    setPaidBy('');
    setErrors({});
  };

  const handleInputChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const value = e.target.value;
    
    switch (field) {
      case 'description':
        setDescription(value);
        break;
      case 'amount':
        setAmount(value);
        break;
      case 'paidBy':
        setPaidBy(value);
        break;
    }

    // Clear error for this field when user starts typing
    if (errors[field as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  if (participants.length < 2) {
    return (
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Add Expense</h2>
        <div className="text-center py-8 text-gray-500">
          <div className="text-4xl mb-2">💰</div>
          <p>Add at least 2 participants to start recording expenses</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Add Expense</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Description */}
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <input
            type="text"
            id="description"
            value={description}
            onChange={handleInputChange('description')}
            placeholder="e.g., Dinner at restaurant"
            className={`input-field ${errors.description ? 'border-red-500 focus:ring-red-500' : ''}`}
            maxLength={100}
          />
          {errors.description && (
            <p className="text-red-600 text-sm mt-1">{errors.description}</p>
          )}
        </div>

        {/* Amount and Paid By - Side by side on larger screens */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Amount */}
          <div>
            <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-1">
              Amount (₹)
            </label>
            <input
              type="number"
              id="amount"
              value={amount}
              onChange={handleInputChange('amount')}
              placeholder="0.00"
              step="0.01"
              min="0"
              className={`input-field ${errors.amount ? 'border-red-500 focus:ring-red-500' : ''}`}
            />
            {errors.amount && (
              <p className="text-red-600 text-sm mt-1">{errors.amount}</p>
            )}
          </div>

          {/* Paid By */}
          <div>
            <label htmlFor="paidBy" className="block text-sm font-medium text-gray-700 mb-1">
              Paid by
            </label>
            <select
              id="paidBy"
              value={paidBy}
              onChange={handleInputChange('paidBy')}
              className={`input-field ${errors.paidBy ? 'border-red-500 focus:ring-red-500' : ''}`}
            >
              <option value="">Select participant</option>
              {participants.map((participant) => (
                <option key={participant.id} value={participant.id}>
                  {participant.name}
                </option>
              ))}
            </select>
            {errors.paidBy && (
              <p className="text-red-600 text-sm mt-1">{errors.paidBy}</p>
            )}
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="btn-primary w-full"
          disabled={!description.trim() || !amount || !paidBy}
        >
          Add Expense
        </button>
      </form>
    </div>
  );
}
