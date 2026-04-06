import { DashboardLayout } from '@/app/components/DashboardLayout';
import { useAuth } from '@/app/contexts/AuthContext';
import { Edit, MapPin, Award, BookOpen } from 'lucide-react';

export default function ProfilePage() {
  const { user } = useAuth();

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg border border-gray-200 p-8 mb-6">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 bg-blue-900 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                {user?.name?.[0] || 'U'}
              </div>
              <div>
                <h1 className="text-2xl font-bold">{user?.name || 'User'}</h1>
                <p className="text-gray-600">{user?.email}</p>
                <span className="inline-block px-3 py-1 bg-blue-100 text-blue-900 rounded-full text-sm mt-2 capitalize">
                  {user?.role}
                </span>
              </div>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Edit className="w-4 h-4" />
              Edit Profile
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5" />
              Academic Background
            </h2>
            <div className="space-y-3">
              <div>
                <label className="text-sm text-gray-600">Field of Study</label>
                <p className="font-medium">Computer Science</p>
              </div>
              <div>
                <label className="text-sm text-gray-600">Institution</label>
                <p className="font-medium">University of Delhi</p>
              </div>
              <div>
                <label className="text-sm text-gray-600">Level</label>
                <p className="font-medium">Undergraduate</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Award className="w-5 h-5" />
              Research Interests
            </h2>
            <div className="flex flex-wrap gap-2">
              {['Machine Learning', 'Artificial Intelligence', 'Data Science'].map((interest) => (
                <span key={interest} className="px-3 py-1 bg-blue-50 text-blue-900 rounded-full text-sm">
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-lg font-semibold mb-4">Goals & Aspirations</h2>
          <p className="text-gray-700">
            Interested in pursuing a PhD in Machine Learning at top universities in the US or Europe.
            Seeking guidance on application strategies, research opportunities, and funding options.
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
}
