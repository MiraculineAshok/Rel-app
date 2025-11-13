'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function HealingPage() {
  const router = useRouter();
  const [noContactDays, setNoContactDays] = useState(0);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <button
            onClick={() => router.back()}
            className="text-gray-600 hover:text-gray-900 mb-2"
          >
            ← Back
          </button>
          <h1 className="text-3xl font-bold text-gray-900">Healing Toolkit</h1>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-4">30-Day Healing Challenge</h2>
            <p className="text-gray-600 mb-4">Follow this structured healing plan:</p>
            <ul className="list-disc list-inside space-y-2">
              <li>Week 1: Focus on self-care and rest</li>
              <li>Week 2: Reconnect with friends and hobbies</li>
              <li>Week 3: Reflect and learn from the experience</li>
              <li>Week 4: Set new goals and move forward</li>
            </ul>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-4">No-Contact Tracker</h2>
            <div className="text-center mb-4">
              <div className="text-5xl font-bold text-green-600">{noContactDays}</div>
              <p className="text-gray-600">Days completed</p>
            </div>
            <button
              onClick={() => setNoContactDays(noContactDays + 1)}
              className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600"
            >
              Add Day
            </button>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-4">Journaling Prompts</h2>
            <ul className="space-y-2">
              <li className="p-3 bg-gray-50 rounded">What did I learn from this relationship?</li>
              <li className="p-3 bg-gray-50 rounded">What are my relationship needs?</li>
              <li className="p-3 bg-gray-50 rounded">What am I grateful for today?</li>
              <li className="p-3 bg-gray-50 rounded">How have I grown?</li>
            </ul>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-4">Self-Care Tips</h2>
            <ul className="list-disc list-inside space-y-2">
              <li>Get enough sleep (7-9 hours)</li>
              <li>Exercise regularly</li>
              <li>Eat nutritious meals</li>
              <li>Spend time in nature</li>
              <li>Practice mindfulness or meditation</li>
              <li>Limit social media</li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}

