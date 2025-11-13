'use client';

import { useState } from 'react';
import { calculatePatchUp } from '@/utils/calculators';
import { PatchUpResult } from '@/types';
import ResultsDisplay from '@/components/ResultsDisplay';

export default function PatchUpCalculator() {
  const [factors, setFactors] = useState({
    blocked: false,
    initiator: 'mutual' as 'you' | 'them' | 'mutual',
    lastConvoTone: 'neutral' as 'positive' | 'neutral' | 'negative',
    mutualFriends: false,
    datingSomeone: false,
    watchingStories: false,
  });
  const [result, setResult] = useState<PatchUpResult | null>(null);

  const handleCalculate = () => {
    const calculatedResult = calculatePatchUp(factors);
    setResult(calculatedResult);
  };

  if (result) {
    return <ResultsDisplay type="patch-up" result={result} />;
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-8">
      <h2 className="text-3xl font-bold mb-6">Patch-Up Probability Calculator</h2>
      <p className="text-gray-600 mb-8">Answer these questions about your breakup:</p>

      <div className="space-y-6 mb-8">
        <div>
          <label className="block text-lg font-semibold mb-2">Did they block you?</label>
          <div className="flex gap-4">
            <button
              onClick={() => setFactors({ ...factors, blocked: true })}
              className={`px-6 py-2 rounded-lg ${factors.blocked ? 'bg-red-500 text-white' : 'bg-gray-200'}`}
            >
              Yes
            </button>
            <button
              onClick={() => setFactors({ ...factors, blocked: false })}
              className={`px-6 py-2 rounded-lg ${!factors.blocked ? 'bg-green-500 text-white' : 'bg-gray-200'}`}
            >
              No
            </button>
          </div>
        </div>

        <div>
          <label className="block text-lg font-semibold mb-2">Who initiated the breakup?</label>
          <div className="flex gap-4">
            {(['you', 'them', 'mutual'] as const).map((option) => (
              <button
                key={option}
                onClick={() => setFactors({ ...factors, initiator: option })}
                className={`px-6 py-2 rounded-lg capitalize ${factors.initiator === option ? 'bg-purple-500 text-white' : 'bg-gray-200'}`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-lg font-semibold mb-2">Last conversation tone?</label>
          <div className="flex gap-4">
            {(['positive', 'neutral', 'negative'] as const).map((option) => (
              <button
                key={option}
                onClick={() => setFactors({ ...factors, lastConvoTone: option })}
                className={`px-6 py-2 rounded-lg capitalize ${factors.lastConvoTone === option ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={factors.mutualFriends}
              onChange={(e) => setFactors({ ...factors, mutualFriends: e.target.checked })}
              className="w-5 h-5 mr-3"
            />
            <span className="text-lg">Mutual friends involved</span>
          </label>
        </div>

        <div>
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={factors.datingSomeone}
              onChange={(e) => setFactors({ ...factors, datingSomeone: e.target.checked })}
              className="w-5 h-5 mr-3"
            />
            <span className="text-lg">Are they dating someone else?</span>
          </label>
        </div>

        <div>
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={factors.watchingStories}
              onChange={(e) => setFactors({ ...factors, watchingStories: e.target.checked })}
              className="w-5 h-5 mr-3"
            />
            <span className="text-lg">Are they watching your stories?</span>
          </label>
        </div>
      </div>

      <button
        onClick={handleCalculate}
        className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-4 rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-all"
      >
        Calculate Patch-Up Probability
      </button>
    </div>
  );
}

