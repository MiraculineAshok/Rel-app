'use client';

import { useState } from 'react';
import { predictTriggers } from '@/utils/calculators';
import { Trigger } from '@/types';
import ResultsDisplay from '@/components/ResultsDisplay';

const triggerQuestions = [
  { id: 'timePriority', label: 'Lack of time priority', min: 'Not an issue', max: 'Major issue' },
  { id: 'trustIssues', label: 'Trust issues / jealousy', min: 'No issues', max: 'Severe issues' },
  { id: 'longDistance', label: 'Long distance strain', min: 'Not applicable', max: 'Very strained' },
  { id: 'emotionalBurnout', label: 'Emotional burnout', min: 'Not burned out', max: 'Very burned out' },
  { id: 'valueMismatch', label: 'Value mismatch', min: 'Aligned values', max: 'Mismatched values' },
  { id: 'careerPriority', label: 'Career priorities', min: 'Balanced', max: 'Career-focused' },
];

export default function TriggersCalculator() {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [result, setResult] = useState<Trigger[] | null>(null);

  const handleAnswer = (value: number) => {
    const questionId = triggerQuestions[currentQuestion].id;
    setAnswers({ ...answers, [questionId]: value });
    
    if (currentQuestion < triggerQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      const calculatedResult = predictTriggers({ ...answers, [questionId]: value });
      setResult(calculatedResult);
    }
  };

  if (result) {
    return <ResultsDisplay type="triggers" result={result} />;
  }

  const question = triggerQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / triggerQuestions.length) * 100;

  return (
    <div className="bg-white rounded-xl shadow-lg p-8">
      <h2 className="text-3xl font-bold mb-6">Breakup Triggers Predictor</h2>
      
      <div className="mb-6">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>Question {currentQuestion + 1} of {triggerQuestions.length}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-yellow-500 to-orange-500 h-2 rounded-full transition-all"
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
              className="w-full p-4 border-2 border-gray-200 rounded-lg hover:border-yellow-500 hover:bg-yellow-50 transition-all text-left"
            >
              <div className="flex justify-between items-center">
                <span className="font-medium">
                  {value === 0 && question.min}
                  {value === 25 && 'Minor issue'}
                  {value === 50 && 'Moderate issue'}
                  {value === 75 && 'Significant issue'}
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

