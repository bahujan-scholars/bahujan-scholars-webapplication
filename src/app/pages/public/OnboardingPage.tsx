import { PublicLayout } from '@/app/components/PublicLayout';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/app/contexts/AuthContext';

export default function OnboardingPage() {
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState({
    name: '',
    discipline: '',
    institution: '',
    year: '',
    interests: '',
    goals: ''
  });
  const { updateProfile } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name: profile.name, profileComplete: true });
    navigate('/dashboard');
  };

  return (
    <PublicLayout>
      <div className="max-w-2xl mx-auto px-4 py-16">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Complete Your Profile</h1>
            <p className="text-gray-600">Step {step} of 2</p>
            <div className="w-full bg-gray-200 h-2 rounded-full mt-4">
              <div 
                className="bg-blue-900 h-2 rounded-full transition-all"
                style={{ width: `${(step / 2) * 100}%` }}
              />
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {step === 1 && (
              <>
                <div>
                  <label className="block text-sm font-medium mb-2">Full Name *</label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    value={profile.name}
                    onChange={(e) => setProfile({...profile, name: e.target.value})}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Field of Study *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., Computer Science, Biology, History"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    value={profile.discipline}
                    onChange={(e) => setProfile({...profile, discipline: e.target.value})}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Current/Last Institution *</label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    value={profile.institution}
                    onChange={(e) => setProfile({...profile, institution: e.target.value})}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Academic Year/Level *</label>
                  <select
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    value={profile.year}
                    onChange={(e) => setProfile({...profile, year: e.target.value})}
                  >
                    <option value="">Select...</option>
                    <option value="undergraduate">Undergraduate</option>
                    <option value="masters">Master's Student</option>
                    <option value="phd">PhD Student</option>
                    <option value="postdoc">Postdoc</option>
                    <option value="recent-grad">Recent Graduate</option>
                  </select>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <div>
                  <label className="block text-sm font-medium mb-2">Research Interests</label>
                  <textarea
                    rows={4}
                    placeholder="What are you interested in studying?"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    value={profile.interests}
                    onChange={(e) => setProfile({...profile, interests: e.target.value})}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Your Goals & Aspirations</label>
                  <textarea
                    rows={4}
                    placeholder="What do you hope to achieve? What kind of guidance are you seeking?"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    value={profile.goals}
                    onChange={(e) => setProfile({...profile, goals: e.target.value})}
                  />
                </div>
              </>
            )}

            <div className="flex gap-4">
              {step > 1 && (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="flex-1 px-6 py-3 border-2 border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Back
                </button>
              )}
              {step < 2 ? (
                <button
                  type="button"
                  onClick={() => setStep(step + 1)}
                  className="flex-1 px-6 py-3 bg-blue-900 text-white rounded-lg hover:bg-blue-800"
                >
                  Continue
                </button>
              ) : (
                <button
                  type="submit"
                  className="flex-1 px-6 py-3 bg-blue-900 text-white rounded-lg hover:bg-blue-800"
                >
                  Complete Profile
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </PublicLayout>
  );
}