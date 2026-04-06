import { DashboardLayout } from '@/app/components/DashboardLayout';
import { Clock, CheckCircle, Calendar, BookOpen, Users, Video, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function MenteeApplicationStatusPage() {
  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-4">Your Mentee Application is Under Review</h1>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-100 text-amber-800 rounded-full font-medium">
            <Clock className="w-5 h-5" />
            <span>Pending Review</span>
          </div>
        </div>

        {/* Explanation */}
        <div className="bg-blue-50 border-l-4 border-blue-900 rounded-lg p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">
            Thank you for applying for one-to-one mentoring. Our team is reviewing your application 
            to find the best mentor match based on your academic interests and goals.
          </p>
        </div>

        {/* What Happens Next */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <CheckCircle className="w-6 h-6 text-blue-900" />
            What Happens Next
          </h2>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 font-semibold text-blue-900 text-sm">
                1
              </div>
              <div>
                <p className="font-medium text-gray-900">Application Review</p>
                <p className="text-sm text-gray-600">Our team carefully reviews your application and academic background</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 font-semibold text-blue-900 text-sm">
                2
              </div>
              <div>
                <p className="font-medium text-gray-900">Mentor Matching</p>
                <p className="text-sm text-gray-600">We find an experienced mentor aligned with your field and goals</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 font-semibold text-blue-900 text-sm">
                3
              </div>
              <div>
                <p className="font-medium text-gray-900">Email Notification</p>
                <p className="text-sm text-gray-600">You'll receive an email once you're approved and your mentor is assigned</p>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <Calendar className="w-4 h-4" />
              <span className="font-medium">Typical timeline:</span>
              <span>7–14 days</span>
            </div>
          </div>
        </div>

        {/* What You Can Do Meanwhile */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4">What You Can Do Meanwhile</h2>
          <p className="text-gray-600 mb-6">
            While waiting for your application review, you can explore our community resources and join group mentoring activities.
          </p>

          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
              <Video className="w-8 h-8 text-blue-900 mb-3" />
              <h3 className="font-semibold text-gray-900 mb-1">Group Mentoring</h3>
              <p className="text-sm text-gray-600">Join monthly webinars and group sessions</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
              <Calendar className="w-8 h-8 text-blue-900 mb-3" />
              <h3 className="font-semibold text-gray-900 mb-1">Events</h3>
              <p className="text-sm text-gray-600">Browse workshops and networking sessions</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
              <BookOpen className="w-8 h-8 text-blue-900 mb-3" />
              <h3 className="font-semibold text-gray-900 mb-1">Resources</h3>
              <p className="text-sm text-gray-600">Access guides and learning materials</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              to="/mentorship/group-sessions"
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-blue-900 text-white rounded-lg hover:bg-blue-800 transition-colors font-medium"
            >
              Explore Group Mentoring
              <ChevronRight className="w-5 h-5" />
            </Link>
            <Link
              to="/events-upcoming"
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 border-2 border-blue-900 text-blue-900 rounded-lg hover:bg-blue-50 transition-colors font-medium"
            >
              Browse Events
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
        </div>

        {/* Important Note */}
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-6">
          <p className="text-sm text-gray-700">
            <strong className="text-gray-900">Important:</strong> One-to-one mentoring and your personal mentee dashboard 
            will unlock automatically after your application is approved and a mentor is assigned to you.
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
}
