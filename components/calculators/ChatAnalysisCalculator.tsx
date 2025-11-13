'use client';

import { useState } from 'react';
import { analyzeChatPattern } from '@/utils/calculators';
import { ChatAnalysisResult } from '@/types';
import ResultsDisplay from '@/components/ResultsDisplay';

export default function ChatAnalysisCalculator() {
  const [chatText, setChatText] = useState('');
  const [result, setResult] = useState<ChatAnalysisResult | null>(null);

  const handleAnalyze = () => {
    if (chatText.trim()) {
      const analyzedResult = analyzeChatPattern(chatText);
      setResult(analyzedResult);
    }
  };

  if (result) {
    return <ResultsDisplay type="chat-analysis" result={result} />;
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-8">
      <h2 className="text-3xl font-bold mb-6">Chat Pattern Analysis</h2>
      <p className="text-gray-600 mb-4">Paste sample chat conversations to analyze patterns:</p>

      <textarea
        value={chatText}
        onChange={(e) => setChatText(e.target.value)}
        placeholder="Paste your chat conversations here..."
        className="w-full h-64 p-4 border-2 border-gray-200 rounded-lg focus:border-teal-500 focus:outline-none mb-6"
      />

      <button
        onClick={handleAnalyze}
        disabled={!chatText.trim()}
        className="w-full bg-gradient-to-r from-teal-500 to-blue-500 text-white py-4 rounded-lg font-semibold hover:from-teal-600 hover:to-blue-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Analyze Chat Patterns
      </button>
    </div>
  );
}

