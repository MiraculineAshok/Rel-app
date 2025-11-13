'use client';

import { useState } from 'react';
import { forecastFuture } from '@/utils/calculators';
import { FutureForecast } from '@/types';
import ResultsDisplay from '@/components/ResultsDisplay';

const questions = [
  { id: 'moodStability', label: 'Mood stability', min: 'Very unstable', max: 'Very stable' },
  { id: 'effort', label: 'Effort level', min: 'Low effort', max: 'High effort' },
  { id: 'timeInvestment', label: 'Time investment', min: 'Minimal', max: 'Significant' },
  { id: 'disagreements', label: 'Frequency of disagreements', min: 'Rare', max: 'Frequent' },
];

export default function FutureForecastCalculator() {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [result, setResult] = useState<FutureForecast | null>(null);

  const handleAnswer = (value: number) => {
    const questionId = questions[currentQuestion].id;
    setAnswers({ ...answers, [questionId]: value });
    
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      const calculatedResult = forecastFuture({ ...answers, [questionId]: value });
      setResult(calculatedResult);
    }
  };

  if (result) {
    return <ResultsDisplay type="future-forecast" result={result} />;
  }

  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="bg-white rounded-xl shadow-lg p-8">
      <h2 className="text-3xl font-bold mb-6">30-Day Future Forecast</h2>
      
      <div className="mb-6">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>Question {currentQuestion + 1} of {questions.length}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2 rounded-full transition-all"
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
              className="w-full p-4 border-2 border-gray-200 rounded-lg hover:border-indigo-500 hover:bg-indigo-50 transition-all text-left"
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

