import { X, Shield, Lock, Eye, FileText, Users, AlertCircle } from 'lucide-react';

interface PrivacyPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PrivacyPolicyModal({ isOpen, onClose }: PrivacyPolicyModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-2xl shadow-2xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-slate-900 to-gray-800 rounded-t-2xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-white">Privacy Policy</h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto px-6 py-6 flex-1">
          {/* Introduction */}
          <div className="mb-8">
            <p className="text-gray-700 leading-relaxed">
              At Bahujan Scholars, we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy outlines how we collect, use, store, and protect your data as part of our mentoring initiative.
            </p>
          </div>

          {/* 1. Information We Collect */}
          <div className="mb-8">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <FileText className="w-5 h-5 text-blue-900" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  1. Information We Collect
                </h3>
                <p className="text-gray-600 text-sm">
                  To facilitate our mentoring initiative, we collect the following types of information during the enrollment and application process:
                </p>
              </div>
            </div>

            <div className="ml-14 space-y-3">
              <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                <h4 className="font-semibold text-gray-900 mb-1 text-sm">Personal Identification</h4>
                <p className="text-gray-700 text-xs">
                  Full name, email address, contact details, Curriculum Vitae (CV), and a headshot.
                </p>
              </div>

              <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                <h4 className="font-semibold text-gray-900 mb-1 text-sm">Academic & Professional Background</h4>
                <p className="text-gray-700 text-xs">
                  Discipline focus, current institution, and scholarship/research area.
                </p>
              </div>

              <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                <h4 className="font-semibold text-gray-900 mb-1 text-sm">Engagement Records</h4>
                <p className="text-gray-700 text-xs">
                  Monthly feedback and meeting frequency.
                </p>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-200 my-6"></div>

          {/* 2. How We Use Your Data */}
          <div className="mb-8">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Eye className="w-5 h-5 text-emerald-800" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  2. How We Use Your Data
                </h3>
                <p className="text-gray-600 text-sm">
                  The data collected is used strictly for the following purposes:
                </p>
              </div>
            </div>

            <div className="ml-14 space-y-3">
              <div className="flex gap-2">
                <div className="w-1.5 h-1.5 bg-teal-600 rounded-full mt-1.5 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-0.5 text-sm">Strategic Matching</h4>
                  <p className="text-gray-700 text-xs">
                    To pair mentors and mentees based on academic discipline, social and professional background.
                  </p>
                </div>
              </div>

              <div className="flex gap-2">
                <div className="w-1.5 h-1.5 bg-teal-600 rounded-full mt-1.5 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-0.5 text-sm">Program Evaluation</h4>
                  <p className="text-gray-700 text-xs">
                    To collect monthly feedback to evaluate the mentoring process and ensure the needs of both parties are met.
                  </p>
                </div>
              </div>

              <div className="flex gap-2">
                <div className="w-1.5 h-1.5 bg-teal-600 rounded-full mt-1.5 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-0.5 text-sm">Communication</h4>
                  <p className="text-gray-700 text-xs">
                    To send announcements regarding new mentoring batches, discipline-focused programs, and program orientations.
                  </p>
                </div>
              </div>

              <div className="flex gap-2">
                <div className="w-1.5 h-1.5 bg-teal-600 rounded-full mt-1.5 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-0.5 text-sm">Reporting & Growth</h4>
                  <p className="text-gray-700 text-xs">
                    To assess project outcomes and improve the quality of future mentoring cycles.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-200 my-6"></div>

          {/* 3. Data Sharing and Disclosure */}
          <div className="mb-8">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Users className="w-5 h-5 text-purple-700" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  3. Data Sharing and Disclosure
                </h3>
              </div>
            </div>

            <div className="ml-14 space-y-3">
              <div className="flex gap-2">
                <div className="w-1.5 h-1.5 bg-purple-700 rounded-full mt-1.5 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-0.5 text-sm">Mentor-Mentee Confidentiality</h4>
                  <p className="text-gray-700 text-xs">
                    Once a match is made, basic professional information is shared between the paired mentor and mentee to facilitate the relationship.
                  </p>
                </div>
              </div>

              <div className="flex gap-2">
                <div className="w-1.5 h-1.5 bg-purple-700 rounded-full mt-1.5 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-0.5 text-sm">Third-Party Partnerships</h4>
                  <p className="text-gray-700 text-xs">
                    We collaborate with other registered non-profit organizations to sign MOUs under their banner; however, your personal data is not sold or shared for marketing purposes.
                  </p>
                </div>
              </div>

              <div className="flex gap-2">
                <div className="w-1.5 h-1.5 bg-purple-700 rounded-full mt-1.5 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-0.5 text-sm">Legal Compliance</h4>
                  <p className="text-gray-700 text-xs">
                    We may disclose information if required by law or to protect the safety of our mentees, mentors, and members.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-200 my-6"></div>

          {/* 4. Data Security */}
          <div className="mb-8">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Lock className="w-5 h-5 text-green-700" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  4. Data Security
                </h3>
                <p className="text-gray-600 text-sm">
                  We implement robust security measures to protect your information:
                </p>
              </div>
            </div>

            <div className="ml-14 space-y-3">
              <div className="flex gap-2">
                <div className="w-1.5 h-1.5 bg-green-700 rounded-full mt-1.5 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-0.5 text-sm">Access Control</h4>
                  <p className="text-gray-700 text-xs">
                    Access to scholar data is restricted to authorized Bahujan Scholars administrators who manage the shortlisting and matching process.
                  </p>
                </div>
              </div>

              <div className="flex gap-2">
                <div className="w-1.5 h-1.5 bg-green-700 rounded-full mt-1.5 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-0.5 text-sm">Storage</h4>
                  <p className="text-gray-700 text-xs">
                    We utilize secure cloud-based platforms to store program data and feedback forms.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-200 my-6"></div>

          {/* 5. Your Rights */}
          <div className="mb-8">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <AlertCircle className="w-5 h-5 text-amber-700" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  5. Your Rights
                </h3>
                <p className="text-gray-600 text-sm">
                  Participants have the right to:
                </p>
              </div>
            </div>

            <div className="ml-14 space-y-3">
              <div className="flex gap-2">
                <div className="w-1.5 h-1.5 bg-amber-700 rounded-full mt-1.5 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-0.5 text-sm">Review and Update</h4>
                  <p className="text-gray-700 text-xs">
                    Request a copy of their stored data or update their professional information at any time.
                  </p>
                </div>
              </div>

              <div className="flex gap-2">
                <div className="w-1.5 h-1.5 bg-amber-700 rounded-full mt-1.5 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-0.5 text-sm">Withdrawal</h4>
                  <p className="text-gray-700 text-xs">
                    Withdraw from the program and request the deletion of their profile from the active mentoring database.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="p-4 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl border border-emerald-200">
            <h4 className="text-base font-bold text-gray-900 mb-2">
              Questions About This Policy?
            </h4>
            <p className="text-gray-700 text-sm mb-3">
              If you have any questions or concerns about our Privacy Policy or how we handle your data, please contact us at:
            </p>
            <div className="space-y-1">
              <p className="text-gray-900 text-sm">
                <span className="font-semibold">Email:</span>{' '}
                <a 
                  href="mailto:bahujanscholars.org@gmail.com" 
                  className="text-emerald-800 hover:underline"
                >
                  bahujanscholars.org@gmail.com
                </a>
              </p>
              <p className="text-gray-900 text-sm">
                <span className="font-semibold">Website:</span>{' '}
                <a 
                  href="https://bahujanscholars.org" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-emerald-800 hover:underline"
                >
                  bahujanscholars.org
                </a>
              </p>
            </div>
          </div>

          {/* Last Updated */}
          <div className="mt-6 pt-4 border-t border-gray-200">
            <p className="text-xs text-gray-500 text-center">
              Last updated: February 2026
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 rounded-b-2xl">
          <button
            onClick={onClose}
            className="w-full px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}