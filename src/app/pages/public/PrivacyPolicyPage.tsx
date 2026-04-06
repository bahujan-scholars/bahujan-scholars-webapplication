import { PublicLayout } from '@/app/components/PublicLayout';
import { Shield, Database, Users, Lock, FileCheck, Mail } from 'lucide-react';

export default function PrivacyPolicyPage() {
  return (
    <PublicLayout>
      {/* Hero Header */}
      <section className="relative bg-gradient-to-br from-blue-900 via-teal-800 to-blue-900 py-12 lg:py-16 overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-300 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-white/10 backdrop-blur-sm rounded-2xl mb-4">
            <Shield className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold text-white mb-3">
            Privacy Policy
          </h1>
          <p className="text-lg lg:text-xl text-teal-100 max-w-2xl mx-auto">
            How we collect, use, and protect your personal information
          </p>
          {/* Decorative underline */}
          <div className="flex justify-center pt-4">
            <div className="w-24 h-1 bg-white/30 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 lg:py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Introduction */}
          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6 mb-10">
            <p className="text-gray-700 leading-relaxed">
              At Bahujan Scholars, we are committed to protecting your privacy and handling your personal information with care and transparency. This Privacy Policy explains how we collect, use, and safeguard your data as part of our mentoring initiative.
            </p>
          </div>

          {/* Policy Sections */}
          <div className="space-y-10">
            {/* Section 1: Information We Collect */}
            <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="flex-shrink-0 w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center">
                  <Database className="w-6 h-6 text-teal-700" />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    1. Information We Collect
                  </h2>
                  <p className="text-gray-600 mb-4">
                    To facilitate our mentoring initiative, we collect the following types of information during the enrollment and application process:
                  </p>
                </div>
              </div>

              <div className="space-y-4 ml-16">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Personal Identification:</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-1 ml-2">
                    <li>Full name</li>
                    <li>Email address</li>
                    <li>Contact details</li>
                    <li>Curriculum Vitae (CV)</li>
                    <li>Headshot</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Academic & Professional Background:</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-1 ml-2">
                    <li>Discipline focus</li>
                    <li>Current institution</li>
                    <li>Scholarship/research area</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Engagement Records:</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-1 ml-2">
                    <li>Monthly feedback</li>
                    <li>Meeting frequency</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Section 2: How We Use Your Data */}
            <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <FileCheck className="w-6 h-6 text-blue-700" />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    2. How We Use Your Data
                  </h2>
                  <p className="text-gray-600 mb-4">
                    The data collected is used strictly for the following purposes:
                  </p>
                </div>
              </div>

              <div className="space-y-4 ml-16">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Strategic Matching:</h3>
                  <p className="text-gray-700">
                    To pair mentors and mentees based on academic discipline, social and professional background.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Program Evaluation:</h3>
                  <p className="text-gray-700">
                    To collect monthly feedback to evaluate the mentoring process and ensure the needs of both parties are met.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Communication:</h3>
                  <p className="text-gray-700">
                    To send announcements regarding new mentoring batches, discipline-focused programs, and program orientations.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Reporting & Growth:</h3>
                  <p className="text-gray-700">
                    To assess project outcomes and improve the quality of future mentoring cycles.
                  </p>
                </div>
              </div>
            </div>

            {/* Section 3: Data Sharing and Disclosure */}
            <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="flex-shrink-0 w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                  <Users className="w-6 h-6 text-purple-700" />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    3. Data Sharing and Disclosure
                  </h2>
                </div>
              </div>

              <div className="space-y-4 ml-16">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Mentor-Mentee Confidentiality:</h3>
                  <p className="text-gray-700">
                    Once a match is made, basic professional information is shared between the paired mentor and mentee to facilitate the relationship.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Third-Party Partnerships:</h3>
                  <p className="text-gray-700">
                    We collaborate with other registered non-profit organizations to sign MOUs under their banner; however, your personal data is not sold or shared for marketing purposes.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Legal Compliance:</h3>
                  <p className="text-gray-700">
                    We may disclose information if required by law or to protect the safety of our mentees, mentors, and members.
                  </p>
                </div>
              </div>
            </div>

            {/* Section 4: Data Security */}
            <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                  <Lock className="w-6 h-6 text-green-700" />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    4. Data Security
                  </h2>
                </div>
              </div>

              <div className="space-y-4 ml-16">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Access Control:</h3>
                  <p className="text-gray-700">
                    Access to scholar data is restricted to authorized Bahujan Scholars administrators who manage the shortlisting and matching process.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Storage:</h3>
                  <p className="text-gray-700">
                    We utilize secure cloud-based platforms to store program data and feedback forms.
                  </p>
                </div>
              </div>
            </div>

            {/* Section 5: Your Rights */}
            <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="flex-shrink-0 w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                  <Shield className="w-6 h-6 text-orange-700" />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    5. Your Rights
                  </h2>
                  <p className="text-gray-600 mb-4">
                    Participants have the right to:
                  </p>
                </div>
              </div>

              <div className="space-y-4 ml-16">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Review and Update:</h3>
                  <p className="text-gray-700">
                    Request a copy of their stored data or update their professional information at any time.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Withdrawal:</h3>
                  <p className="text-gray-700">
                    Withdraw from the program and request the deletion of their profile from the active mentoring database.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Section */}
          <div className="mt-12 bg-gradient-to-br from-teal-50 to-blue-50 rounded-2xl border border-teal-100 p-8">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-teal-600 rounded-xl flex items-center justify-center">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-gray-900 text-lg mb-2">
                  Questions About Privacy?
                </h3>
                <p className="text-gray-700 mb-4">
                  If you have questions about this Privacy Policy or how we handle your data, please contact us at:
                </p>
                <a 
                  href="mailto:bahujanscholars.org@gmail.com"
                  className="inline-flex items-center gap-2 text-teal-600 hover:text-teal-700 font-semibold hover:underline"
                >
                  bahujanscholars.org@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Last Updated */}
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500">
              Last updated: February 2026
            </p>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
