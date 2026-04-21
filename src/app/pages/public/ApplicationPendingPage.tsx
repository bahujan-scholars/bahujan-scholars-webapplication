import { PublicLayout } from '@/app/components/PublicLayout';
import { useAuth } from '@/app/contexts/AuthContext';
import { Clock, CheckCircle2, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ApplicationPendingPage() {
  const { user } = useAuth();
  const roleLabel = user?.role === 'mentor' ? 'mentor' : 'mentee';

  return (
    <PublicLayout>
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 lg:p-10">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-4">
                <Clock className="w-8 h-8 text-amber-700" />
              </div>
              <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
                Application Submitted
              </h1>
              <p className="text-gray-600">
                Your {roleLabel} profile is under review by our admin team.
              </p>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 mb-6">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-blue-700 mt-0.5" />
                <p className="text-sm text-blue-900">
                  You will receive an email once your profile is approved. Until then,
                  your role-specific dashboard remains locked.
                </p>
              </div>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 mb-8">
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-gray-600 mt-0.5" />
                <p className="text-sm text-gray-700">
                  If you have questions about your application, contact us and include
                  your registered email address.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                to="/"
                className="flex-1 px-6 py-3 text-center bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white font-semibold rounded-xl transition-all"
              >
                Return Home
              </Link>
              <Link
                to="/contact"
                className="flex-1 px-6 py-3 text-center border-2 border-teal-600 text-teal-700 font-semibold rounded-xl hover:bg-teal-50 transition-colors"
              >
                Contact Support
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
