import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/app/contexts/AuthContext';
import { DashboardLayout } from '@/app/components/DashboardLayout';
import { Users, ArrowRight, BookOpen, Calendar, Shield } from 'lucide-react';

export default function DirectoryWelcomePage() {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Header */}
        <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-2xl shadow-xl p-8 mb-8 text-white">
          <h1 className="text-3xl font-bold mb-3">
            Welcome, {user?.name || 'Member'}!
          </h1>
          <p className="text-emerald-100 text-lg">
            Explore our community directory and connect with fellow scholars, mentors, and activists.
          </p>
        </div>

        {/* About the Directory */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-6">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
              <Users className="w-6 h-6 text-emerald-700" />
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                About the Members Directory
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                The Bahujan Scholars Directory is a confidential, member-only resource designed to foster 
                collaboration, mentorship, and knowledge exchange within our community. This platform connects 
                scholars, researchers, activists, and students working toward social justice and equity.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Use this directory to find mentors, connect with peers in your field, discover collaboration 
                opportunities, and build meaningful relationships with community members who share your interests 
                and goals.
              </p>
            </div>
          </div>

          {/* Primary CTA */}
          <button
            onClick={() => navigate('/directory')}
            className="w-full px-8 py-4 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-3 text-lg"
          >
            <Users className="w-6 h-6" />
            View Members Directory
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-6">
          {/* Feature 1 */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-blue-700" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              Connect with Mentors
            </h3>
            <p className="text-sm text-gray-600">
              Browse profiles of experienced mentors across various fields and reach out for guidance.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center mb-4">
              <BookOpen className="w-6 h-6 text-purple-700" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              Find Peers
            </h3>
            <p className="text-sm text-gray-600">
              Discover fellow scholars and students working in similar academic areas.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-lg bg-emerald-100 flex items-center justify-center mb-4">
              <Calendar className="w-6 h-6 text-emerald-700" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              Build Community
            </h3>
            <p className="text-sm text-gray-600">
              Network with community organizers and activists driving social change.
            </p>
          </div>
        </div>

        {/* Privacy Notice */}
        <div className="bg-amber-50 border-l-4 border-amber-400 rounded-r-xl p-6">
          <div className="flex items-start gap-4">
            <Shield className="w-6 h-6 text-amber-700 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-amber-900 mb-2">
                Privacy & Confidentiality
              </h3>
              <p className="text-sm text-amber-800 leading-relaxed">
                This directory is a protected resource available only to authenticated members. 
                Please respect the privacy of our community members and do not share or distribute 
                this information outside the platform. By accessing this directory, you agree to use 
                it responsibly and in accordance with our{' '}
                <button 
                  onClick={() => navigate('/privacy-policy')}
                  className="underline hover:text-amber-900 font-semibold"
                >
                  Privacy Policy
                </button>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
