import { PublicLayout } from '@/app/components/PublicLayout';
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/app/contexts/AuthContext';
import { LogIn, Eye, EyeOff } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const { login, user } = useAuth();
  const navigate = useNavigate();

  // Handle routing after user state updates
  useEffect(() => {
    if (user) {
      // Post-login routing logic based on role and approval status:

      // Priority 1: Admin → Admin Dashboard
      if (user.role === 'admin') {
        navigate('/admin');
        return;
      }
      
      // Priority 2: Mentors (Approved) → Mentor Dashboard
      if (user.role === 'mentor' && user.mentorApplicationStatus === 'approved') {
        navigate('/mentor-dashboard');
        return;
      }
      
      // Priority 3: Mentors (Pending) → Application Pending
      if (user.role === 'mentor' && user.mentorApplicationStatus === 'pending') {
        navigate('/application-pending');
        return;
      }

      // Priority 3.5: Approved mentors with incomplete profile → Complete Profile
      if (user.role === 'mentor' && user.mentorApplicationStatus === 'approved' && !user.profileComplete) {
        navigate('/complete-profile');
        return;
      }
      
      // Priority 4: Mentees (Approved) → Mentee Dashboard
      if (user.role === 'mentee' && user.menteeApplicationStatus === 'approved') {
        navigate('/dashboard');
        return;
      }
      
      // Priority 5: Mentees (Pending) → Application Pending
      if (user.role === 'mentee' && user.menteeApplicationStatus === 'pending') {
        navigate('/application-pending');
        return;
      }

      // Priority 5.5: Approved mentees with incomplete profile → Complete Profile
      if (user.role === 'mentee' && user.menteeApplicationStatus === 'approved' && !user.profileComplete) {
        navigate('/complete-profile');
        return;
      }

      // Priority 5.75: Members with incomplete profile → Complete Profile
      if (user.role === 'member' && !user.profileComplete) {
        navigate('/complete-profile');
        return;
      }
      
      // Priority 6: Community Members (Default) → Member Home
      navigate('/member-home');
    }
  }, [user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    
    try {
      console.log('🔐 Login attempt:', { email, passwordLength: password.length });
      await login(email, password);
      // Routing happens in useEffect above
    } catch (err: any) {
      console.error('❌ Login error:', err);
      setError('Invalid email or password. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <PublicLayout>
      {/* Sign In Form */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Welcome Heading */}
          <div className="text-center mb-8">
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
              Welcome Back
            </h1>
            <p className="text-lg text-gray-600">
              Sign in here
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Error Message */}
              {error && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-xl">
                  <p className="text-sm text-red-800">{error}</p>
                </div>
              )}

              {/* Email Address */}
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent transition-all"
                  placeholder="your@email.com"
                />
              </div>

              {/* Password */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label htmlFor="password" className="block text-sm font-semibold text-gray-700">
                    Password
                  </label>
                  <Link to="/forgot-password" className="text-sm text-teal-600 hover:underline">
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3 pr-12 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent transition-all"
                    placeholder="Enter your password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Sign In Button */}
              <button
                type="submit"
                disabled={isLoading}
                className={`w-full px-6 py-4 bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white font-semibold rounded-xl shadow-lg transition-all hover:shadow-xl flex items-center justify-center gap-2 ${
                  isLoading ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Signing in...
                  </>
                ) : (
                  <>
                    <LogIn className="w-5 h-5" />
                    Sign In
                  </>
                )}
              </button>

              {/* Demo Credentials */}
              
            </form>

            {/* Divider */}
            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-gray-500">OR</span>
              </div>
            </div>

            {/* Create Account Link */}
            <div className="text-center">
              <p className="text-gray-600 mb-3">
                Don't have an account?
              </p>
              <Link
                to="/signup"
                className="inline-block w-full px-6 py-3 border-2 border-teal-600 text-teal-600 font-semibold rounded-xl hover:bg-teal-50 transition-colors"
              >
                Create a new account
              </Link>
            </div>
          </div>

          {/* Footer Links */}
          <div className="mt-8 flex justify-center gap-6 text-sm">
            <Link to="/privacy-policy" className="text-gray-600 hover:text-gray-900 hover:underline">
              Privacy Policy
            </Link>
            <span className="text-gray-300">•</span>
            <Link to="/contact" className="text-gray-600 hover:text-gray-900 hover:underline">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}