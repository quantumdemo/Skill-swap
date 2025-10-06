"use client";

import { useState } from 'react';
import api from '@/lib/api';

interface User {
  _id: string;
  name: string;
  skillsToOffer: string[];
}

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  responder: User;
  currentUserSkills: string[];
}

const RequestSwapModal = ({ isOpen, onClose, responder, currentUserSkills }: ModalProps) => {
  const [skillOffered, setSkillOffered] = useState('');
  const [skillRequested, setSkillRequested] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!skillOffered || !skillRequested) {
      setError('Please select both a skill to offer and a skill to request.');
      return;
    }
    setError('');
    try {
      await api.post('/skill-swaps', {
        responder: responder._id,
        skillOffered,
        skillRequested,
      });
      alert('Swap request sent successfully!');
      onClose();
    } catch (err) {
      console.error('Failed to send swap request', err);
      setError('Failed to send swap request. Please try again.');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">Request a Skill Swap</h2>
        <p className="mb-6">You are requesting a swap with <span className="font-semibold">{responder.name}</span>.</p>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="skillRequested" className="block text-sm font-medium text-gray-700 mb-1">
              Skill you want to learn:
            </label>
            <select
              id="skillRequested"
              value={skillRequested}
              onChange={(e) => setSkillRequested(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-md"
            >
              <option value="" disabled>Select a skill</option>
              {responder.skillsToOffer.map(skill => (
                <option key={skill} value={skill}>{skill}</option>
              ))}
            </select>
          </div>

          <div className="mb-6">
            <label htmlFor="skillOffered" className="block text-sm font-medium text-gray-700 mb-1">
              Skill you will offer in return:
            </label>
            <select
              id="skillOffered"
              value={skillOffered}
              onChange={(e) => setSkillOffered(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-md"
            >
              <option value="" disabled>Select a skill</option>
              {currentUserSkills.map(skill => (
                <option key={skill} value={skill}>{skill}</option>
              ))}
            </select>
          </div>

          {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

          <div className="flex justify-end gap-4">
            <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 rounded-md">
              Cancel
            </button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
              Send Request
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RequestSwapModal;