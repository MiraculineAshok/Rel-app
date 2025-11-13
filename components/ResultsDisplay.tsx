'use client';

import { useRouter } from 'next/navigation';
import { CalculatorType, HealthScoreResult, RedFlagResult, PatchUpResult, ReadinessResult, FutureForecast, ChatAnalysisResult, CompatibilityResult, Trigger } from '@/types';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

interface ResultsDisplayProps {
  type: CalculatorType;
  result: any;
}

export default function ResultsDisplay({ type, result }: ResultsDisplayProps) {
  const router = useRouter();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'safe':
        return 'text-green-600 bg-green-100';
      case 'unstable':
        return 'text-yellow-600 bg-yellow-100';
      case 'critical':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const renderHealthScore = (result: HealthScoreResult) => {
    const breakdownData = Object.entries(result.breakdown).map(([key, value]) => ({
      name: key.charAt(0).toUpperCase() + key.slice(1),
      value,
    }));

    return (
      <div className="space-y-6">
        <div className="text-center">
          <div className={`inline-block px-6 py-2 rounded-full font-semibold ${getStatusColor(result.status)}`}>
            {result.status.toUpperCase()}
          </div>
          <div className="text-6xl font-bold mt-4">{result.score}/100</div>
          <p className="text-xl mt-2">{result.message}</p>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-4">Score Breakdown</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={breakdownData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#ef4444" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
  };

  const renderRedFlags = (result: RedFlagResult) => {
    const detectedFlags = result.flags.filter(f => f.detected);
    
    return (
      <div className="space-y-6">
        <div className="text-center">
          <div className="text-6xl font-bold text-red-600">{result.count}</div>
          <p className="text-xl mt-2">Red Flags Detected</p>
          <p className="text-lg text-gray-600 mt-2">Severity Score: {result.severityScore}</p>
          <p className="text-lg font-semibold mt-4">Potential Breakup Timeframe: {result.timeframe}</p>
        </div>

        {detectedFlags.length > 0 && (
          <div>
            <h3 className="text-xl font-semibold mb-4">Detected Flags</h3>
            <div className="space-y-2">
              {detectedFlags.map((flag) => (
                <div key={flag.id} className="p-3 bg-red-50 border-l-4 border-red-500 rounded">
                  <span className="font-semibold">{flag.name}</span>
                  <span className={`ml-2 px-2 py-1 rounded text-xs ${flag.severity === 'critical' ? 'bg-red-600 text-white' : flag.severity === 'high' ? 'bg-red-400 text-white' : 'bg-red-200'}`}>
                    {flag.severity}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderPatchUp = (result: PatchUpResult) => {
    const recommendationColors = {
      wait: 'bg-yellow-100 text-yellow-800',
      message: 'bg-green-100 text-green-800',
      'dont-contact': 'bg-red-100 text-red-800',
    };

    const recommendationText = {
      wait: 'Wait and give space',
      message: 'Safe to reach out',
      'dont-contact': "Don't contact - move on",
    };

    return (
      <div className="space-y-6">
        <div className="text-center">
          <div className="text-6xl font-bold text-purple-600">{result.probability}%</div>
          <p className="text-xl mt-2">Patch-Up Probability</p>
          <div className={`inline-block px-6 py-2 rounded-full font-semibold mt-4 ${recommendationColors[result.recommendation]}`}>
            {recommendationText[result.recommendation]}
          </div>
        </div>
      </div>
    );
  };

  const renderReadiness = (result: ReadinessResult) => {
    return (
      <div className="space-y-6">
        <div className="text-center">
          <div className="text-6xl font-bold text-blue-600">{result.score}%</div>
          <p className="text-xl mt-2">Breakup Readiness Score</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className={`p-4 rounded-lg ${result.mentallyReady ? 'bg-green-100' : 'bg-red-100'}`}>
            <p className="font-semibold">Mentally Ready</p>
            <p>{result.mentallyReady ? 'Yes' : 'No'}</p>
          </div>
          <div className={`p-4 rounded-lg ${result.emotionallyStrong ? 'bg-green-100' : 'bg-red-100'}`}>
            <p className="font-semibold">Emotionally Strong</p>
            <p>{result.emotionallyStrong ? 'Yes' : 'No'}</p>
          </div>
          <div className={`p-4 rounded-lg ${result.stayingOutOfGuilt ? 'bg-green-100' : 'bg-red-100'}`}>
            <p className="font-semibold">Not Staying Out of Guilt</p>
            <p>{result.stayingOutOfGuilt ? 'Yes' : 'No'}</p>
          </div>
          <div className={`p-4 rounded-lg ${result.preparedForHealing ? 'bg-green-100' : 'bg-red-100'}`}>
            <p className="font-semibold">Prepared for Healing</p>
            <p>{result.preparedForHealing ? 'Yes' : 'No'}</p>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-2">Coping Tips</h3>
          <ul className="list-disc list-inside space-y-1">
            {result.copingTips.map((tip, i) => (
              <li key={i}>{tip}</li>
            ))}
          </ul>
        </div>
      </div>
    );
  };

  const renderFutureForecast = (result: FutureForecast) => {
    const forecastData = [
      { name: 'Patch-Up', value: result.patchUpChance },
      { name: 'Major Fight', value: result.majorFightChance },
      { name: 'Silent Distancing', value: result.silentDistancingChance },
      { name: 'Stability', value: result.stabilityPercentage },
    ];

    return (
      <div className="space-y-6">
        <div className="text-center">
          <div className="text-6xl font-bold text-indigo-600">{result.stabilityPercentage}%</div>
          <p className="text-xl mt-2">30-Day Stability</p>
        </div>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={forecastData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" fill="#6366f1" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  };

  const renderChatAnalysis = (result: ChatAnalysisResult) => {
    return (
      <div className="space-y-6">
        <div className="text-center">
          <div className="text-6xl font-bold text-teal-600">{result.interestLevel}%</div>
          <p className="text-xl mt-2">Interest Level</p>
          <div className="mt-4">
            <p className="text-lg">Ghosting Probability: {result.ghostingProbability}%</p>
            <p className="text-lg mt-2">Attachment Style: <span className="font-semibold capitalize">{result.attachmentStyle}</span></p>
          </div>
        </div>
      </div>
    );
  };

  const renderCompatibility = (result: CompatibilityResult) => {
    return (
      <div className="space-y-6">
        <div className="text-center">
          <div className="text-6xl font-bold text-rose-600">{result.percentage}%</div>
          <p className="text-xl mt-2">Compatibility Score</p>
          <p className="text-lg mt-2 font-semibold">{result.coupleType}</p>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-2">Strengths</h3>
          <ul className="list-disc list-inside space-y-1">
            {result.strengths.map((strength, i) => (
              <li key={i} className="text-green-600">{strength}</li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-2">Weaknesses</h3>
          <ul className="list-disc list-inside space-y-1">
            {result.weaknesses.map((weakness, i) => (
              <li key={i} className="text-red-600">{weakness}</li>
            ))}
          </ul>
        </div>
      </div>
    );
  };

  const renderTriggers = (result: Trigger[]) => {
    return (
      <div className="space-y-6">
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-4">Top 3 Breakup Triggers</h3>
        </div>

        <div className="space-y-4">
          {result.map((trigger, index) => (
            <div key={trigger.id} className="p-4 border-l-4 border-yellow-500 bg-yellow-50 rounded">
              <div className="flex justify-between items-start mb-2">
                <span className="text-lg font-semibold">{index + 1}. {trigger.name}</span>
                <span className="text-xl font-bold text-yellow-600">{trigger.probability}%</span>
              </div>
              <p className="text-gray-700">{trigger.explanation}</p>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderResult = () => {
    switch (type) {
      case 'health-score':
        return renderHealthScore(result);
      case 'red-flags':
        return renderRedFlags(result);
      case 'patch-up':
        return renderPatchUp(result);
      case 'readiness':
        return renderReadiness(result);
      case 'future-forecast':
        return renderFutureForecast(result);
      case 'chat-analysis':
        return renderChatAnalysis(result);
      case 'compatibility':
        return renderCompatibility(result);
      case 'triggers':
        return renderTriggers(result);
      default:
        return <div>Unknown result type</div>;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-8">
      <div className="mb-6">
        <button
          onClick={() => router.push('/dashboard')}
          className="text-gray-600 hover:text-gray-900 mb-4"
        >
          ← Back to Dashboard
        </button>
      </div>
      {renderResult()}
      <div className="mt-8 flex gap-4">
        <button
          onClick={() => router.push('/dashboard')}
          className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-all"
        >
          New Assessment
        </button>
        <button
          onClick={() => router.push('/healing')}
          className="flex-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white py-3 rounded-lg font-semibold hover:from-green-600 hover:to-emerald-600 transition-all"
        >
          Healing Toolkit
        </button>
      </div>
    </div>
  );
}

