import { useState } from 'react';
import { AdminLayout } from '@/app/components/AdminLayout';
import { projectId, publicAnonKey } from '/utils/supabase/info';
import { UserPlus, CheckCircle, AlertCircle } from 'lucide-react';

export default function CreateUserPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const createNeelaveniAccount = async () => {
    setIsSubmitting(true);
    setSuccess(false);
    setError('');

    const menteeData = {
      email: 'neelaveniambati184@gmail.com',
      password: 'Neelu@123',
      name: 'Neelaveni Ambati',
      role: 'mentee',
      firstName: 'Neelaveni',
      lastName: 'Ambati',
      city: 'Guntur', // Assuming from Acharya Nagarjuna University
      country: 'India',
      cellPhone: '9951351124',
      highestDegree: 'bachelor',
      discipline: 'Computer Science',
      institutionOfDegree: 'Acharya Nagarjuna University',
      currentlyPursuing: 'yes',
      pursuingDegreeName: 'Bachelor of Technology',
      pursuingInstitution: 'Acharya Nagarjuna University',
      currentPosition: '',
      professionalInstitution: '',
      areaOfExpertise: 'Computer Science',
      academicAspirations: 'Wanna do masters in abroad',
      supportNeeded: 'Masters in Aboard guidance',
      socialEngagement: 'Interested in connecting with mentors for graduate school guidance',
      mentorInterest: 'no',
      confirmationName: 'Neelaveni Ambati',
      fieldOfStudy: 'Computer Science',
      currentEducationLevel: 'bachelor',
      targetDegree: 'Masters',
      motivation: 'Wanna do masters in abroad',
      menteeApplicationStatus: 'pending',
      profileComplete: true
    };

    try {
      console.log('🚀 Creating mentee account for Neelaveni...');
      
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-929e102c/signup`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`
          },
          body: JSON.stringify(menteeData)
        }
      );
      
      console.log('📡 Response status:', response.status);
      
      const data = await response.json();
      console.log('📦 Response data:', data);
      
      if (response.ok && data.success) {
        console.log('✅ Account created successfully!');
        setSuccess(true);
        
        // Try to send welcome email
        try {
          console.log('📧 Sending welcome email...');
          await fetch(
            `https://${projectId}.supabase.co/functions/v1/make-server-929e102c/send-welcome-email`,
            {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${publicAnonKey}`
              },
              body: JSON.stringify({
                email: menteeData.email,
                name: menteeData.name,
                role: 'mentee'
              })
            }
          );
          console.log('✅ Welcome email sent');
        } catch (emailError) {
          console.warn('⚠️ Welcome email failed (non-critical):', emailError);
        }
      } else {
        console.error('❌ Account creation failed:', data.error);
        setError(data.error || 'Failed to create account');
      }
    } catch (err: any) {
      console.error('❌ Error creating account:', err);
      setError(`Error: ${err.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AdminLayout>
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <UserPlus className="w-6 h-6 text-blue-900" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Create Mentee Account</h1>
              <p className="text-gray-600">Create account for Neelaveni Ambati</p>
            </div>
          </div>

          {/* Account Details */}
          <div className="bg-gray-50 rounded-lg p-6 mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Account Details</h2>
            <div className="space-y-3 text-sm">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-gray-600">Name:</span>
                  <span className="ml-2 font-medium">Neelaveni Ambati</span>
                </div>
                <div>
                  <span className="text-gray-600">Email:</span>
                  <span className="ml-2 font-medium">neelaveniambati184@gmail.com</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-gray-600">Phone:</span>
                  <span className="ml-2 font-medium">9951351124</span>
                </div>
                <div>
                  <span className="text-gray-600">Role:</span>
                  <span className="ml-2 font-medium text-blue-900">Mentee</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-gray-600">Education:</span>
                  <span className="ml-2 font-medium">Undergraduate</span>
                </div>
                <div>
                  <span className="text-gray-600">Field:</span>
                  <span className="ml-2 font-medium">Computer Science</span>
                </div>
              </div>
              <div>
                <span className="text-gray-600">Institution:</span>
                <span className="ml-2 font-medium">Acharya Nagarjuna University</span>
              </div>
              <div>
                <span className="text-gray-600">Goal:</span>
                <span className="ml-2 font-medium">Wanna do masters in abroad</span>
              </div>
              <div>
                <span className="text-gray-600">Seeking:</span>
                <span className="ml-2 font-medium">Masters in Aboard guidance</span>
              </div>
            </div>
          </div>

          {/* Success Message */}
          {success && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-green-900 mb-1">Account Created Successfully!</h3>
                  <p className="text-sm text-green-800 mb-2">
                    The mentee account has been created and is now pending admin approval.
                  </p>
                  <p className="text-sm text-green-800">
                    <strong>Next Steps:</strong>
                  </p>
                  <ul className="text-sm text-green-800 list-disc list-inside mt-1">
                    <li>A welcome email has been sent to neelaveniambati184@gmail.com</li>
                    <li>The account is pending approval in the Applications page</li>
                    <li>Once approved, Neelaveni can login at /login</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-red-900 mb-1">Error</h3>
                  <p className="text-sm text-red-800">{error}</p>
                </div>
              </div>
            </div>
          )}

          {/* Create Button */}
          <button
            onClick={createNeelaveniAccount}
            disabled={isSubmitting || success}
            className="w-full bg-blue-900 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-800 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            {isSubmitting ? 'Creating Account...' : success ? 'Account Created ✓' : 'Create Mentee Account'}
          </button>

          {success && (
            <div className="mt-4 text-center">
              <a
                href="/admin/applications"
                className="text-blue-900 font-medium hover:underline"
              >
                → Go to Applications Page to Approve
              </a>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}