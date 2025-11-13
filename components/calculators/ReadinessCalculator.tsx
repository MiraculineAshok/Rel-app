'use client';

import { useState } from 'react';
import { calculateReadiness } from '@/utils/calculators';
import { ReadinessResult } from '@/types';
import ResultsDisplay from '@/components/ResultsDisplay';

export default function ReadinessCalculator() {
  const [answers, setAnswers] = useState({
    mentallyReady: false,
    emotionallyStrong: false,
    stayingOutOfGuilt: false,
    preparedForHealing: false,
  });
  const [result, setResult] = useState<ReadinessResult | null>(null);

  const handleCalculate = () => {
    const calculatedResult = calculateReadiness(answers);
    setResult(calculatedResult);
  };

  if (result) {
    return <ResultsDisplay type="readiness" result={result} />;
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-8">
      <h2 className="text-3xl font-bold mb-6">Breakup Readiness Score</h2>
      <p className="text-gray-600 mb-8">Assess your readiness to end the relationship:</p>

      <div className="space-y-6 mb-8">
        <div>
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={answers.mentallyReady}
              onChange={(e) => setAnswers({ ...answers, mentallyReady: e.target.checked })}
              className="w-5 h-5 mr-3"
            />
            <span className="text-lg">I am mentally ready for a breakup</span>
          </label>
        </div>

        <div>
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={answers.emotionallyStrong}
              onChange={(e) => setAnswers({ ...answers, emotionallyStrong: e.target.checked })}
              className="w-5 h-5 mr-3"
            />
            <span className="text-lg">I am emotionally strong enough</span>
          </label>
        </div>

        <div>
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={answers.stayingOutOfGuilt}
              onChange={(e) => setAnswers({ ...answers, stayingOutOfGuilt: e.target.checked })}
              className="w-5 h-5 mr-3"
            />
            <span className="text-lg">I am NOT staying just out of guilt/loneliness</span>
          </label>
        </div>

        <div>
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={answers.preparedForHealing}
              onChange={(e) => setAnswers({ ...answers, preparedForHealing: e.target.checked })}
              className="w-5 h-5 mr-3"
            />
            <span className="text-lg">I am prepared for post-breakup healing</span>
          </label>
        </div>
      </div>

      <button
        onClick={handleCalculate}
        className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white py-4 rounded-lg font-semibold hover:from-blue-600 hover:to-cyan-600 transition-all"
      >
        Calculate Readiness Score
      </button>
    </div>
  );
}

