'use client';

import { useParams, useRouter } from 'next/navigation';
import { CalculatorType } from '@/types';
import HealthScoreCalculator from '@/components/calculators/HealthScoreCalculator';
import RedFlagScanner from '@/components/calculators/RedFlagScanner';
import PatchUpCalculator from '@/components/calculators/PatchUpCalculator';
import ReadinessCalculator from '@/components/calculators/ReadinessCalculator';
import FutureForecastCalculator from '@/components/calculators/FutureForecastCalculator';
import TimelineAnalyzer from '@/components/calculators/TimelineAnalyzer';
import ChatAnalysisCalculator from '@/components/calculators/ChatAnalysisCalculator';
import CompatibilityCalculator from '@/components/calculators/CompatibilityCalculator';
import TriggersCalculator from '@/components/calculators/TriggersCalculator';

export default function CalculatorPage() {
  const params = useParams();
  const router = useRouter();
  const type = params?.type as CalculatorType;

  const renderCalculator = () => {
    switch (type) {
      case 'health-score':
        return <HealthScoreCalculator />;
      case 'red-flags':
        return <RedFlagScanner />;
      case 'patch-up':
        return <PatchUpCalculator />;
      case 'readiness':
        return <ReadinessCalculator />;
      case 'future-forecast':
        return <FutureForecastCalculator />;
      case 'timeline':
        return <TimelineAnalyzer />;
      case 'chat-analysis':
        return <ChatAnalysisCalculator />;
      case 'compatibility':
        return <CompatibilityCalculator />;
      case 'triggers':
        return <TriggersCalculator />;
      default:
        return <div>Calculator not found</div>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <button
            onClick={() => router.back()}
            className="text-gray-600 hover:text-gray-900 mb-2"
          >
            ← Back
          </button>
        </div>
      </header>
      <main className="max-w-4xl mx-auto px-4 py-8">
        {renderCalculator()}
      </main>
    </div>
  );
}

