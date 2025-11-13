'use client';

import { useState } from 'react';
import { scanRedFlags } from '@/utils/calculators';
import { RedFlagResult } from '@/types';
import ResultsDisplay from '@/components/ResultsDisplay';

const redFlags = [
  'hot-cold',
  'calls-decreasing',
  'fights-increasing',
  'secretive-social',
  'too-busy',
  'celebrations-skipped',
  'comparisons',
  'avoiding-future',
];

const flagLabels: Record<string, string> = {
  'hot-cold': 'Hot-cold behavior',
  'calls-decreasing': 'Calls decreasing',
  'fights-increasing': 'Fights increasing',
  'secretive-social': 'Secretive social media behavior',
  'too-busy': 'Suddenly "too busy"',
  'celebrations-skipped': 'Celebrations skipped',
  'comparisons': 'Comparisons & criticism',
  'avoiding-future': 'Avoiding conversations about future',
};

export default function RedFlagScanner() {
  const [selectedFlags, setSelectedFlags] = useState<string[]>([]);
  const [result, setResult] = useState<RedFlagResult | null>(null);

  const toggleFlag = (flag: string) => {
    setSelectedFlags(prev =>
      prev.includes(flag) ? prev.filter(f => f !== flag) : [...prev, flag]
    );
  };

  const handleCalculate = () => {
    const calculatedResult = scanRedFlags(selectedFlags);
    setResult(calculatedResult);
  };

  if (result) {
    return <ResultsDisplay type="red-flags" result={result} />;
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-8">
      <h2 className="text-3xl font-bold mb-6">Red Flag Scanner</h2>
      <p className="text-gray-600 mb-8">Select all red flags that apply to your relationship:</p>

      <div className="space-y-3 mb-8">
        {redFlags.map((flag) => (
          <label
            key={flag}
            className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-red-500 hover:bg-red-50 transition-all"
          >
            <input
              type="checkbox"
              checked={selectedFlags.includes(flag)}
              onChange={() => toggleFlag(flag)}
              className="w-5 h-5 text-red-500 rounded focus:ring-red-500"
            />
            <span className="ml-3 text-lg">{flagLabels[flag]}</span>
          </label>
        ))}
      </div>

      <button
        onClick={handleCalculate}
        disabled={selectedFlags.length === 0}
        className="w-full bg-gradient-to-r from-red-500 to-pink-500 text-white py-4 rounded-lg font-semibold hover:from-red-600 hover:to-pink-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Calculate Red Flag Score
      </button>
    </div>
  );
}

