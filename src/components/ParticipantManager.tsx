import React, { useState } from 'react';
import { Participant } from '../types';
import { generateId, validateParticipantName } from '../utils';

interface ParticipantManagerProps {
  participants: Participant[];
  onAddParticipant: (participant: Participant) => void;
  onRemoveParticipant: (participantId: string) => void;
}

export default function ParticipantManager({
  participants,
  onAddParticipant,
  onRemoveParticipant,
}: ParticipantManagerProps) {
  const [newParticipantName, setNewParticipantName] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const existingNames = participants.map(p => p.name);
    const validationError = validateParticipantName(newParticipantName, existingNames);
    
    if (validationError) {
      setError(validationError);
      return;
    }

    const newParticipant: Participant = {
      id: generateId(),
      name: newParticipantName.trim(),
    };

    onAddParticipant(newParticipant);
    setNewParticipantName('');
    setError(null);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNewParticipantName(e.target.value);
    if (error) {
      setError(null);
    }
  };

  return (
    <div className="card">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        Participants ({participants.length})
      </h2>
      
      {/* Add Participant Form */}
      <form onSubmit={handleSubmit} className="mb-6">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <input
              type="text"
              value={newParticipantName}
              onChange={handleInputChange}
              placeholder="Enter participant name"
              className={`input-field ${error ? 'border-red-500 focus:ring-red-500' : ''}`}
              maxLength={50}
            />
            {error && (
              <p className="text-red-600 text-sm mt-1">{error}</p>
            )}
          </div>
          <button
            type="submit"
            className="btn-primary whitespace-nowrap"
            disabled={!newParticipantName.trim()}
          >
            Add Participant
          </button>
        </div>
      </form>

      {/* Participants List */}
      {participants.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <div className="text-4xl mb-2">👥</div>
          <p>No participants added yet</p>
          <p className="text-sm">Add participants to start splitting expenses</p>
        </div>
      ) : (
        <div className="space-y-2">
          {participants.map((participant) => (
            <div
              key={participant.id}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center font-medium">
                  {participant.name.charAt(0).toUpperCase()}
                </div>
                <span className="font-medium text-gray-800">{participant.name}</span>
              </div>
              
              <button
                onClick={() => onRemoveParticipant(participant.id)}
                className="text-red-600 hover:text-red-800 p-1 rounded transition-colors"
                title={`Remove ${participant.name}`}
                disabled={participants.length === 1}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      )}
      
      {participants.length === 1 && (
        <p className="text-sm text-gray-500 mt-3 text-center">
          Add at least one more participant to split expenses
        </p>
      )}
    </div>
  );
}
