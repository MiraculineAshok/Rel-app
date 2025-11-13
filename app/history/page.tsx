'use client';

import { useRouter } from 'next/navigation';
import { useStore } from '@/store/useStore';

export default function HistoryPage() {
  const router = useRouter();
  const { user } = useStore();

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
          <h1 className="text-3xl font-bold text-gray-900">Assessment History</h1>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {user.assessments.length === 0 ? (
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <p className="text-gray-600 text-lg">No assessments yet. Start your first assessment!</p>
            <button
              onClick={() => router.push('/dashboard')}
              className="mt-4 bg-gradient-to-r from-pink-500 to-red-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-pink-600 hover:to-red-600"
            >
              Go to Dashboard
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {user.assessments.map((assessment) => (
              <div key={assessment.id} className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-semibold capitalize">{assessment.type.replace('-', ' ')}</h3>
                    <p className="text-gray-600">{new Date(assessment.createdAt).toLocaleDateString()}</p>
                  </div>
                  <button className="text-blue-600 hover:text-blue-800">View Details</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

