import { PublicLayout } from '@/app/components/PublicLayout';
import { UserCheck, Users, Heart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function GetInvolvedPage() {
  return (
    <PublicLayout>
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">Get Involved</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join our community as a mentor, mentee, or partner organization
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {/* Become a Mentee */}
          <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border-2 border-blue-200">
            <div className="w-16 h-16 bg-blue-900 rounded-xl flex items-center justify-center mb-6">
              <Users className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold mb-4">Join as a Mentee</h2>
            <p className="text-gray-700 mb-6">
              Are you a Bahujan student aspiring to pursue graduate education? Get guidance
              from experienced mentors, access resources, and join a supportive community.
            </p>
            
            <h3 className="font-semibold mb-3">As a mentee, you'll get:</h3>
            <ul className="space-y-2 mb-6">
              {[
                'Free access to group mentoring sessions',
                'Eligibility to apply for 1-on-1 mentorship',
                'Curated academic resources and templates',
                'Networking with peers and mentors',
                'AI-powered opportunity recommendations'
              ].map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-blue-900">•</span>
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>

            <Link
              to="/signup?role=mentee"
              className="flex items-center justify-center gap-2 px-6 py-3 bg-blue-900 text-white rounded-lg hover:bg-blue-800"
            >
              Sign Up as Mentee
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          {/* Become a Mentor */}
          <div className="bg-gradient-to-br from-maroon-50 to-white p-8 rounded-2xl border-2 border-maroon-200">
            <div className="w-16 h-16 bg-maroon-700 rounded-xl flex items-center justify-center mb-6">
              <UserCheck className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold mb-4">Become a Mentor</h2>
            <p className="text-gray-700 mb-6">
              Have you successfully navigated graduate education? Share your experience and
              help the next generation of Bahujan scholars achieve their academic goals.
            </p>

            <h3 className="font-semibold mb-3">Mentor requirements:</h3>
            <ul className="space-y-2 mb-6">
              {[
                'Graduate degree (Masters or PhD)',
                'Experience with international/Indian graduate programs',
                'Commitment to equity and social justice',
                'Available for regular mentoring sessions',
                'Willingness to provide guidance and support'
              ].map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-maroon-700">•</span>
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>

            <Link
              to="/signup?role=mentor"
              className="flex items-center justify-center gap-2 px-6 py-3 bg-maroon-700 text-white rounded-lg hover:bg-maroon-800"
            >
              Apply to be a Mentor
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>

        {/* Partner with Us */}
        <div className="bg-gradient-to-br from-amber-50 to-white p-8 rounded-2xl border-2 border-amber-200">
          <div className="flex items-start gap-6">
            <div className="w-16 h-16 bg-amber-500 rounded-xl flex items-center justify-center flex-shrink-0">
              <Heart className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold mb-4">Partner with Bahujan Scholars</h2>
              <p className="text-gray-700 mb-6">
                Organizations and institutions interested in supporting Bahujan scholars
                can collaborate with us through sponsorships, event partnerships, or
                resource sharing.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-white rounded-lg hover:bg-amber-600"
              >
                Contact Us About Partnerships
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}