import { DashboardLayout } from '@/app/components/DashboardLayout';
import { Sparkles, UserCheck } from 'lucide-react';

export default function MentorMatchingPage() {
  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Mentor Matching</h1>
        
        <div className="bg-gradient-to-r from-purple-50 to-blue-50 border-2 border-purple-200 rounded-lg p-6 mb-6">
          <div className="flex items-start gap-3">
            <Sparkles className="w-6 h-6 text-purple-600" />
            <div>
              <h3 className="font-semibold text-purple-900 mb-2">AI-Powered Matching</h3>
              <p className="text-sm text-purple-800">
                Our algorithm considers your discipline, goals, personality, and mentor availability to find the best matches
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border p-6">
          <h2 className="text-xl font-semibold mb-4">Recommended Mentors</h2>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="p-4 border rounded-lg flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <UserCheck className="w-12 h-12 text-blue-900" />
                  <div>
                    <h3 className="font-semibold">Dr. Sample Mentor {i}</h3>
                    <p className="text-sm text-gray-600">95% compatibility match</p>
                  </div>
                </div>
                <button className="px-4 py-2 bg-blue-900 text-white rounded-lg">Request Match</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
