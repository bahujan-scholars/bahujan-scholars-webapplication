import { useState } from 'react';
import { projectId, publicAnonKey } from '/utils/supabase/info';
import { UserPlus, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

export default function CreateNeelaveniPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const createAccount = async () => {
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
      city: 'Guntur',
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
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-teal-800 to-blue-900 py-12 px-4 flex items-center justify-center">
      <div className="max-w-2xl w-full">
        <div className="bg-white rounded-2xl shadow-2xl p-8 lg:p-12">
          {/* Header */}
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl flex items-center justify-center">
              <UserPlus className="w-8 h-8 text-blue-900" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Create Mentee Account</h1>
              <p className="text-gray-600 mt-1">Setup account for Neelaveni Ambati</p>
            </div>
          </div>

          {/* Account Details */}
          <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl p-6 mb-6 border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <span className="w-6 h-6 bg-blue-900 rounded-full flex items-center justify-center text-white text-xs">✓</span>
              Account Details
            </h2>
            <div className="space-y-3 text-sm">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-white rounded-lg p-3">
                  <span className="text-gray-600 text-xs uppercase tracking-wide">Full Name</span>
                  <p className="font-semibold text-gray-900 mt-1">Neelaveni Ambati</p>
                </div>
                <div className="bg-white rounded-lg p-3">
                  <span className="text-gray-600 text-xs uppercase tracking-wide">Role</span>
                  <p className="font-semibold text-blue-900 mt-1">Mentee</p>
                </div>
              </div>
              
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-white rounded-lg p-3">
                  <span className="text-gray-600 text-xs uppercase tracking-wide">Email</span>
                  <p className="font-medium text-gray-900 mt-1 break-all">neelaveniambati184@gmail.com</p>
                </div>
                <div className="bg-white rounded-lg p-3">
                  <span className="text-gray-600 text-xs uppercase tracking-wide">Phone</span>
                  <p className="font-medium text-gray-900 mt-1">9951351124</p>
                </div>
              </div>
              
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-white rounded-lg p-3">
                  <span className="text-gray-600 text-xs uppercase tracking-wide">Education Level</span>
                  <p className="font-medium text-gray-900 mt-1">Undergraduate</p>
                </div>
                <div className="bg-white rounded-lg p-3">
                  <span className="text-gray-600 text-xs uppercase tracking-wide">Field of Study</span>
                  <p className="font-medium text-gray-900 mt-1">Computer Science</p>
                </div>
              </div>
              
              <div className="bg-white rounded-lg p-3">
                <span className="text-gray-600 text-xs uppercase tracking-wide">Institution</span>
                <p className="font-medium text-gray-900 mt-1">Acharya Nagarjuna University</p>
              </div>
              
              <div className="bg-white rounded-lg p-3">
                <span className="text-gray-600 text-xs uppercase tracking-wide">Career Goal</span>
                <p className="font-medium text-gray-900 mt-1">Wanna do masters in abroad</p>
              </div>
              
              <div className="bg-white rounded-lg p-3">
                <span className="text-gray-600 text-xs uppercase tracking-wide">Mentorship Need</span>
                <p className="font-medium text-gray-900 mt-1">Masters in Aboard guidance</p>
              </div>
            </div>
          </div>

          {/* Success Message */}
          {success && (
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-300 rounded-xl p-6 mb-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-7 h-7 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-green-900 text-lg mb-2">🎉 Account Created Successfully!</h3>
                  <p className="text-sm text-green-800 mb-3">
                    Your mentee account has been created and is now <strong>pending admin approval</strong>.
                  </p>
                  
                  <div className="bg-white rounded-lg p-4 mb-3">
                    <p className="text-sm font-semibold text-gray-900 mb-2">📧 Login Credentials:</p>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Email:</span>
                        <span className="font-mono text-xs">neelaveniambati184@gmail.com</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Password:</span>
                        <span className="font-mono text-xs">Neelu@123</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 mb-3">
                    <p className="text-sm font-semibold text-amber-900 mb-1">⏳ Next Steps:</p>
                    <ol className="text-sm text-amber-800 list-decimal list-inside space-y-1">
                      <li>Check your email for a welcome message</li>
                      <li>Wait for admin approval (usually 1-2 business days)</li>
                      <li>Once approved, login at <a href="/login" className="underline font-semibold">/login</a></li>
                    </ol>
                  </div>
                  
                  <div className="flex flex-wrap gap-3 mt-4">
                    <a
                      href="/login"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-900 text-white rounded-lg hover:bg-blue-800 transition-colors font-medium text-sm"
                    >
                      Go to Login Page →
                    </a>
                    <a
                      href="/"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium text-sm"
                    >
                      Back to Home
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6 mb-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <AlertCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-red-900 mb-1 text-lg">Error Creating Account</h3>
                  <p className="text-sm text-red-800">{error}</p>
                  {error.includes('already exists') && (
                    <p className="text-sm text-red-700 mt-2">
                      💡 The account already exists. Try logging in at <a href="/login" className="underline font-semibold">/login</a>
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Create Button */}
          {!success && (
            <button
              onClick={createAccount}
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-blue-900 to-purple-900 text-white py-4 px-6 rounded-xl font-semibold hover:from-blue-800 hover:to-purple-800 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-3 text-lg"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Creating Account...
                </>
              ) : (
                <>
                  <UserPlus className="w-5 h-5" />
                  Create Mentee Account
                </>
              )}
            </button>
          )}

          {/* Info Box */}
          {!success && (
            <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-4">
              <div className="flex gap-3">
                <div className="text-blue-600 text-xl">ℹ️</div>
                <div>
                  <p className="text-sm font-semibold text-blue-900 mb-1">What happens next?</p>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li>• Your account will be created with pending status</li>
                    <li>• Admin will review and approve your application</li>
                    <li>• You'll receive a welcome email</li>
                    <li>• Once approved, you can login and access the mentee dashboard</li>
                  </ul>
                </div>
              </div>
            </div>
          )}
          
          {/* Debug Link */}
          <div className="mt-4 text-center">
            <a
              href="/debug-auth"
              className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 transition-colors"
            >
              🐛 Having issues? Try the debug tool →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}