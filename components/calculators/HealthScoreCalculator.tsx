'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { calculateHealthScore } from '@/utils/calculators';
import { HealthScoreResult } from '@/types';
import ResultsDisplay from '@/components/ResultsDisplay';

const questions = [
  { id: 'communication', label: 'Communication frequency & quality', min: 'Poor', max: 'Excellent' },
  { id: 'trust', label: 'Trust level (no jealousy issues)', min: 'Low trust', max: 'High trust' },
  { id: 'support', label: 'Emotional support level', min: 'No support', max: 'Very supportive' },
  { id: 'conflicts', label: 'Conflict frequency & intensity', min: 'Rare & mild', max: 'Frequent & intense' },
  { id: 'alignment', label: 'Alignment of goals & values', min: 'Mismatched', max: 'Aligned' },
  { id: 'behavior', label: 'Recent behavioral changes', min: 'Positive changes', max: 'Negative changes' },
  { id: 'affection', label: 'Emotional availability & affection', min: 'Consistent', max: 'Distant' },
];

export default function HealthScoreCalculator() {
  const router = useRouter();
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [result, setResult] = useState<HealthScoreResult | null>(null);

  const handleAnswer = (value: number) => {
    const questionId = questions[currentQuestion].id;
    setAnswers({ ...answers, [questionId]: value });
    
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      const calculatedResult = calculateHealthScore({ ...answers, [questionId]: value });
      setResult(calculatedResult);
    }
  };

  if (result) {
    return <ResultsDisplay type="health-score" result={result} />;
  }

  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="bg-white rounded-xl shadow-lg p-8">
      <h2 className="text-3xl font-bold mb-6">Relationship Health Score</h2>
      
      <div className="mb-6">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>Question {currentQuestion + 1} of {questions.length}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-pink-500 to-red-500 h-2 rounded-full transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="mb-8">
        <h3 className="text-xl font-semibold mb-6">{question.label}</h3>
        
        <div className="space-y-4">
          {[0, 25, 50, 75, 100].map((value) => (
            <button
              key={value}
              onClick={() => handleAnswer(value)}
              className="w-full p-4 border-2 border-gray-200 rounded-lg hover:border-pink-500 hover:bg-pink-50 transition-all text-left"
            >
              <div className="flex justify-between items-center">
                <span className="font-medium">
                  {value === 0 && question.min}
                  {value === 25 && 'Below Average'}
                  {value === 50 && 'Average'}
                  {value === 75 && 'Above Average'}
                  {value === 100 && question.max}
                </span>
                <span className="text-gray-500">{value}%</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

