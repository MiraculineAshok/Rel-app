'use client';

import { useRouter } from 'next/navigation';
import { CalculatorType } from '@/types';
import CalculatorCard from '@/components/CalculatorCard';

const calculators: { type: CalculatorType; title: string; description: string; emoji: string; color: string }[] = [
  {
    type: 'health-score',
    title: 'Relationship Health Score',
    description: 'Comprehensive assessment of your relationship health',
    emoji: '💚',
    color: 'from-green-500 to-emerald-600',
  },
  {
    type: 'red-flags',
    title: 'Red Flag Scanner',
    description: 'Identify warning signs in your relationship',
    emoji: '🚩',
    color: 'from-red-500 to-pink-600',
  },
  {
    type: 'patch-up',
    title: 'Patch-Up Probability',
    description: 'Calculate chances of getting back together',
    emoji: '💔',
    color: 'from-purple-500 to-pink-600',
  },
  {
    type: 'readiness',
    title: 'Breakup Readiness',
    description: 'Assess if you\'re ready to end the relationship',
    emoji: '💪',
    color: 'from-blue-500 to-cyan-600',
  },
  {
    type: 'future-forecast',
    title: 'Future Forecast',
    description: '30-day relationship prediction',
    emoji: '🔮',
    color: 'from-indigo-500 to-purple-600',
  },
  {
    type: 'timeline',
    title: 'Timeline Analyzer',
    description: 'Analyze relationship timeline and patterns',
    emoji: '📅',
    color: 'from-orange-500 to-red-600',
  },
  {
    type: 'chat-analysis',
    title: 'Chat Pattern Analysis',
    description: 'Analyze communication patterns',
    emoji: '💬',
    color: 'from-teal-500 to-blue-600',
  },
  {
    type: 'compatibility',
    title: 'Compatibility Meter',
    description: 'Measure emotional compatibility',
    emoji: '💑',
    color: 'from-rose-500 to-pink-600',
  },
  {
    type: 'triggers',
    title: 'Breakup Triggers',
    description: 'Predict potential breakup reasons',
    emoji: '⚡',
    color: 'from-yellow-500 to-orange-600',
  },
];

export default function Dashboard() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900">Breakup Calculator</h1>
          <p className="text-gray-600 mt-1">Choose an assessment tool</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {calculators.map((calc) => (
            <CalculatorCard
              key={calc.type}
              type={calc.type}
              title={calc.title}
              description={calc.description}
              emoji={calc.emoji}
              color={calc.color}
              onClick={() => router.push(`/calculator/${calc.type}`)}
            />
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div
            onClick={() => router.push('/healing')}
            className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl p-6 text-white cursor-pointer hover:shadow-lg transition-shadow"
          >
            <div className="text-4xl mb-2">💚</div>
            <h3 className="text-xl font-bold mb-2">Healing Toolkit</h3>
            <p className="text-white/90">Access coping strategies and healing resources</p>
          </div>

          <div
            onClick={() => router.push('/history')}
            className="bg-gradient-to-r from-gray-600 to-gray-800 rounded-xl p-6 text-white cursor-pointer hover:shadow-lg transition-shadow"
          >
            <div className="text-4xl mb-2">📊</div>
            <h3 className="text-xl font-bold mb-2">Assessment History</h3>
            <p className="text-white/90">View your previous assessments</p>
          </div>
        </div>
      </main>
    </div>
  );
}

