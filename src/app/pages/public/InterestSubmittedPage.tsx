import { PublicLayout } from '@/app/components/PublicLayout';
import { Link } from 'react-router-dom';
import { CheckCircle2, Mail, Calendar, Users } from 'lucide-react';

export default function InterestSubmittedPage() {
  return (
    <PublicLayout>
      {/* Header */}
      <section className="relative bg-gradient-to-br from-green-900 via-teal-800 to-green-900 py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-green-300 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 backdrop-blur-sm rounded-full mb-6">
            <CheckCircle2 className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Thank You for Your Interest!
          </h1>
          <p className="text-xl text-green-100 max-w-2xl mx-auto">
            Your interest form has been successfully submitted. We'll notify you about future mentoring cohorts and opportunities.
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Success Card */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 lg:p-12 mb-8">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                <CheckCircle2 className="w-8 h-8 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Your Information Has Been Received
              </h2>
              <p className="text-gray-600">
                We appreciate your interest in becoming a mentee with Bahujan Scholars.
              </p>
            </div>

            {/* What Happens Next */}
            <div className="space-y-6">
              <h3 className="text-lg font-bold text-gray-900">What happens next?</h3>
              
              <div className="space-y-4">
                <div className="flex gap-4 p-4 bg-blue-50 rounded-xl border border-blue-200">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Mail className="w-5 h-5 text-blue-600" />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">
                      Confirmation Email
                    </h4>
                    <p className="text-sm text-gray-700">
                      You will receive a confirmation email shortly acknowledging your submission.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 p-4 bg-purple-50 rounded-xl border border-purple-200">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-purple-600" />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">
                      Cohort Announcements
                    </h4>
                    <p className="text-sm text-gray-700">
                      We'll notify you when new mentoring cohorts are announced and applications open.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 p-4 bg-teal-50 rounded-xl border border-teal-200">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
                      <Users className="w-5 h-5 text-teal-600" />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">
                      Community Access
                    </h4>
                    <p className="text-sm text-gray-700">
                      Consider joining as a Community Member to access events, resources, and the scholar directory while you wait.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Important Note */}
            <div className="mt-8 p-4 bg-amber-50 rounded-xl border border-amber-200">
              <p className="text-sm text-amber-900">
                <span className="font-semibold">Please note:</span> This interest form is not an application for mentorship. When cohorts are announced, you will need to complete a full application form to be considered for the program.
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            <Link
              to="/"
              className="px-6 py-4 bg-white border-2 border-gray-200 hover:border-teal-600 text-gray-900 font-semibold rounded-xl transition-all text-center"
            >
              Return to Homepage
            </Link>
            <Link
              to="/signup?role=member"
              className="px-6 py-4 bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white font-semibold rounded-xl shadow-lg transition-all hover:shadow-xl text-center"
            >
              Join as Community Member
            </Link>
          </div>

          {/* Contact Section */}
          <div className="bg-gradient-to-br from-blue-50 to-teal-50 rounded-xl border border-teal-200 p-6 text-center">
            <h3 className="font-bold text-gray-900 mb-2">
              Have Questions?
            </h3>
            <p className="text-sm text-gray-700 mb-4">
              If you have any questions about the mentorship program or your submission, feel free to contact us.
            </p>
            <Link
              to="/contact"
              className="inline-block px-6 py-2 bg-white border border-gray-300 hover:border-teal-600 text-gray-900 font-semibold rounded-lg transition-all"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}