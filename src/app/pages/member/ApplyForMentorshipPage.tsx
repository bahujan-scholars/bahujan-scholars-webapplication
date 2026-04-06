import { MemberLayout } from '@/app/components/MemberLayout';
import { GraduationCap, Info, CheckCircle, X, Loader } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function ApplyForMentorshipPage() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [formData, setFormData] = useState({
    educationLevel: '',
    academicGoals: '',
    fieldOfInterest: '',
    whyMentorship: '',
    availability: ''
  });

  const isFormValid = () => {
    return (
      formData.educationLevel &&
      formData.academicGoals.trim() &&
      formData.fieldOfInterest.trim() &&
      formData.whyMentorship.trim() &&
      formData.availability.trim()
    );
  };

  const handleSaveDraft = () => {
    console.log('Saving draft:', formData);
    setToastMessage('Draft saved successfully');
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid()) return;

    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    console.log('Submitting application:', formData);
    setIsSubmitting(false);
    setToastMessage('Application submitted successfully!');
    setShowToast(true);

    // Redirect to dashboard after 2 seconds
    setTimeout(() => {
      navigate('/member');
    }, 2000);
  };

  return (
    <MemberLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <GraduationCap className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Apply for One-on-One Mentoring (Scholar Access)
          </h1>
          <p className="text-gray-600">
            Complete this application to unlock personalized mentoring and full platform access
          </p>
        </div>

        {/* Info Banner */}
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 rounded-xl p-5 mb-8">
          <div className="flex gap-3">
            <Info className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-blue-900 mb-2">What Happens Next?</h3>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• Our team will review your application carefully</li>
                <li>• You'll receive an email notification once reviewed</li>
                <li>• Upon approval, your account will automatically upgrade to Scholar status</li>
                <li>• You'll get matched with a mentor based on your goals and field</li>
                <li>• Full access to personalized mentoring, progress tracking, and AI tools unlocked</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Application Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-200 shadow-sm">
          <div className="p-8 space-y-6">
            {/* Education Level */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Current Education Level <span className="text-red-600">*</span>
              </label>
              <select
                value={formData.educationLevel}
                onChange={(e) => setFormData({ ...formData, educationLevel: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                required
              >
                <option value="">Select your education level</option>
                <option value="undergraduate">Undergraduate Student</option>
                <option value="senior">Undergraduate Senior</option>
                <option value="graduate">Graduate Student (Master's)</option>
                <option value="phd">PhD Student</option>
                <option value="postdoc">Postdoctoral Researcher</option>
                <option value="professional">Working Professional</option>
              </select>
              <p className="text-xs text-gray-500 mt-1">This helps us match you with the right mentor</p>
            </div>

            {/* Academic Goals */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Academic & Career Goals <span className="text-red-600">*</span>
              </label>
              <textarea
                value={formData.academicGoals}
                onChange={(e) => setFormData({ ...formData, academicGoals: e.target.value })}
                placeholder="Describe your academic and career goals (e.g., pursuing a PhD in Computer Science, becoming a professor, entering industry research, etc.)"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition-all"
                rows={5}
                required
              />
              <p className="text-xs text-gray-500 mt-1">
                {formData.academicGoals.length}/500 characters
              </p>
            </div>

            {/* Field of Interest */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Field of Interest <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                value={formData.fieldOfInterest}
                onChange={(e) => setFormData({ ...formData, fieldOfInterest: e.target.value })}
                placeholder="e.g., Computer Science, Sociology, Engineering, Public Health, Psychology"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                required
              />
              <p className="text-xs text-gray-500 mt-1">Your primary academic discipline or area of study</p>
            </div>

            {/* Why Mentorship */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Why do you need mentorship? <span className="text-red-600">*</span>
              </label>
              <textarea
                value={formData.whyMentorship}
                onChange={(e) => setFormData({ ...formData, whyMentorship: e.target.value })}
                placeholder="Tell us why you're seeking one-on-one mentorship and how it will help you achieve your goals. What specific challenges are you facing? What kind of guidance would be most valuable to you?"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition-all"
                rows={6}
                required
              />
              <p className="text-xs text-gray-500 mt-1">
                {formData.whyMentorship.length}/1000 characters
              </p>
            </div>

            {/* Availability */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Availability for Mentorship Sessions <span className="text-red-600">*</span>
              </label>
              <textarea
                value={formData.availability}
                onChange={(e) => setFormData({ ...formData, availability: e.target.value })}
                placeholder="Share your typical weekly availability for mentorship sessions (e.g., weekday evenings 6-8pm EST, weekend mornings, flexible schedule, etc.)"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition-all"
                rows={4}
                required
              />
              <p className="text-xs text-gray-500 mt-1">This helps us coordinate with potential mentors</p>
            </div>

            {/* Review Info */}
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <div className="flex gap-3">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-green-900 mb-2">Application Review Process</h4>
                  <p className="text-sm text-green-700 leading-relaxed mb-3">
                    Our team reviews all applications carefully to ensure the best mentor-mentee matches.
                    You'll receive an email notification once your application is reviewed.
                  </p>
                  <p className="text-sm font-medium text-green-900">
                    Scholar access is granted after approval, giving you full access to:
                  </p>
                  <ul className="text-sm text-green-700 space-y-1 mt-2 ml-4">
                    <li>• One-on-one mentoring sessions</li>
                    <li>• Personalized guidance and feedback</li>
                    <li>• Structured mentoring timeline</li>
                    <li>• Curated opportunity alerts</li>
                    <li>• Document uploads and reviews</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Form Footer */}
          <div className="bg-gray-50 px-8 py-5 rounded-b-xl flex items-center justify-between border-t border-gray-200">
            <button
              type="button"
              onClick={handleSaveDraft}
              disabled={isSubmitting}
              className="px-6 py-3 border border-gray-300 hover:bg-gray-100 text-gray-700 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Save Draft
            </button>
            <button
              type="submit"
              disabled={isSubmitting || !isFormValid()}
              className="px-8 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 shadow-md hover:shadow-lg"
            >
              {isSubmitting ? (
                <>
                  <Loader className="w-5 h-5 animate-spin" />
                  Submitting Application...
                </>
              ) : (
                <>
                  Submit Application
                  <CheckCircle className="w-5 h-5" />
                </>
              )}
            </button>
          </div>
        </form>

        {/* Additional Info */}
        <div className="mt-8 text-center text-sm text-gray-600">
          <p>
            Have questions about the application process?{' '}
            <button className="text-blue-600 hover:text-blue-700 font-medium">
              Contact Support
            </button>
          </p>
          <p className="mt-2 text-xs text-gray-500">
            No application fee • Rolling admissions • Commitment to diversity and inclusion
          </p>
        </div>
      </div>

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-20 right-4 z-50 animate-slide-in-right">
          <div className="bg-green-600 text-white px-6 py-4 rounded-lg shadow-xl flex items-center gap-3">
            <CheckCircle className="w-5 h-5" />
            <p className="font-medium">{toastMessage}</p>
            <button
              onClick={() => setShowToast(false)}
              className="ml-2 p-1 hover:bg-green-700 rounded transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </MemberLayout>
  );
}