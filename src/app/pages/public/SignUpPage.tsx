import { PublicLayout } from '@/app/components/PublicLayout';
import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '@/app/contexts/AuthContext';
import { Users, GraduationCap, User, ArrowRight, Check, Eye, EyeOff, Info } from 'lucide-react';
import { PrivacyPolicyModal } from '@/app/components/PrivacyPolicyModal';
import { checkSignupEmailAvailability } from '@/app/utils/emailAvailability';

type UserRole = 'member' | 'mentee' | 'mentor';

export default function SignUpPage() {
  const [searchParams] = useSearchParams();
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCheckingEmail, setIsCheckingEmail] = useState(false);
  const [emailStatus, setEmailStatus] = useState<'idle' | 'checking' | 'available' | 'taken' | 'error'>('idle');
  const emailCheckTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  
  // Account fields
  const [fullName, setFullName] = useState('Ananya Singh');
  const [email, setEmail] = useState('ananya.singh@example.com');
  const [password, setPassword] = useState('Password123!');
  const [confirmPassword, setConfirmPassword] = useState('Password123!');
  const [acceptedPrivacy, setAcceptedPrivacy] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  const { signup } = useAuth();
  const navigate = useNavigate();

  // Auto-redirect if role is specified in URL parameter
  useEffect(() => {
    const roleParam = searchParams.get('role');
    if (roleParam === 'member') {
      navigate('/signup-community-member');
    } else if (roleParam === 'mentor') {
      navigate('/register-mentor');
    } else if (roleParam === 'mentee') {
      navigate('/mentee-interest-form');
    }
  }, [searchParams, navigate]);

  useEffect(() => {
    if (emailCheckTimeoutRef.current) {
      clearTimeout(emailCheckTimeoutRef.current);
    }

    const normalizedEmail = email.trim();
    if (!normalizedEmail) {
      setIsCheckingEmail(false);
      setEmailStatus('idle');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      setIsCheckingEmail(false);
      setEmailStatus('idle');
      return;
    }

    let isActive = true;
    emailCheckTimeoutRef.current = setTimeout(async () => {
      setIsCheckingEmail(true);
      setEmailStatus('checking');

      const result = await checkSignupEmailAvailability(normalizedEmail);
      if (!isActive) return;

      setIsCheckingEmail(false);
      if (result.available) {
        setEmailStatus('available');
        setErrors((prev) => {
          const next = { ...prev };
          delete next.email;
          return next;
        });
      } else {
        setEmailStatus(result.reason === 'taken' ? 'taken' : 'error');
        setErrors((prev) => ({ ...prev, email: result.message }));
      }
    }, 700);

    return () => {
      isActive = false;
      if (emailCheckTimeoutRef.current) {
        clearTimeout(emailCheckTimeoutRef.current);
      }
    };
  }, [email]);

  const handleRoleSelection = (role: UserRole) => {
    // Redirect to detailed signup pages
    if (role === 'member') {
      navigate('/signup-community-member');
    } else if (role === 'mentor') {
      navigate('/register-mentor');
    } else if (role === 'mentee') {
      navigate('/mentee-interest-form');
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }
    
    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    } else if (emailStatus !== 'available') {
      newErrors.email = isCheckingEmail
        ? 'Please wait while we check your email availability.'
        : 'Please use an unused email address.';
    }
    
    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }
    
    if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    if (!acceptedPrivacy) {
      newErrors.privacy = 'You must accept the Privacy Policy';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    if (isCheckingEmail || emailStatus !== 'available') {
      setErrors((prev) => ({
        ...prev,
        email: isCheckingEmail
          ? 'Please wait while we check your email availability.'
          : 'Please use an unused email address.'
      }));
      return;
    }
    
    setIsSubmitting(true);
    try {
      await signup(email, password, selectedRole!, {
        name: fullName,
        profileComplete: false
      });

      navigate(`/confirm-email-sent?email=${encodeURIComponent(email)}&role=${encodeURIComponent(selectedRole || '')}`);
    } catch (error) {
      setErrors({ submit: 'Failed to create account. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const roleCards = [
    {
      id: 'member' as UserRole,
      title: 'Community Member',
      description: 'Access events, resources, opportunities, and the scholar directory.',
      icon: Users,
      iconBg: 'bg-teal-100',
      iconColor: 'text-teal-600',
      hoverBorder: 'hover:border-teal-600',
      hoverBg: 'hover:bg-teal-50'
    },
    {
      id: 'mentee' as UserRole,
      title: 'Mentee',
      description: 'Express interest in one-on-one mentoring programs.',
      icon: GraduationCap,
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-900',
      hoverBorder: 'hover:border-blue-900',
      hoverBg: 'hover:bg-blue-50'
    },
    {
      id: 'mentor' as UserRole,
      title: 'Mentor',
      description: 'Support scholars through mentoring and knowledge sharing.',
      icon: User,
      iconBg: 'bg-purple-100',
      iconColor: 'text-purple-700',
      hoverBorder: 'hover:border-purple-700',
      hoverBg: 'hover:bg-purple-50'
    }
  ];

  return (
    <PublicLayout>
      {/* Header */}
      <section className="relative bg-gradient-to-br from-blue-900 via-teal-800 to-blue-900 py-12 lg:py-16 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-300 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl lg:text-4xl font-bold text-white mb-3">
            Sign Up
          </h1>
          <p className="text-lg lg:text-xl text-teal-100">
            Join the Bahujan Scholars community
          </p>
          <p className="text-sm text-teal-200 mt-2">
            Select how you would like to participate.
          </p>
        </div>
      </section>

      {/* Progress Indicator */}
      <section className="bg-white border-b border-gray-200 py-4">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-4">
            <div className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                step === 1 ? 'bg-teal-600 text-white' : 'bg-green-100 text-green-600'
              }`}>
                {step === 2 ? <Check className="w-5 h-5" /> : '1'}
              </div>
              <span className={`text-sm font-medium ${
                step === 1 ? 'text-gray-900' : 'text-gray-600'
              }`}>
                Choose Role
              </span>
            </div>
            
            <div className={`w-16 h-0.5 ${step === 2 ? 'bg-teal-600' : 'bg-gray-300'}`}></div>
            
            <div className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                step === 2 ? 'bg-teal-600 text-white' : 'bg-gray-200 text-gray-500'
              }`}>
                2
              </div>
              <span className={`text-sm font-medium ${
                step === 2 ? 'text-gray-900' : 'text-gray-500'
              }`}>
                Create Account
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Step 1: Role Selection */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  How would you like to join?
                </h2>
                <p className="text-gray-600">
                  Select the option that best describes your interest
                </p>
              </div>

              <div className="space-y-4">
                {roleCards.map((role) => (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => handleRoleSelection(role.id)}
                    className={`w-full bg-white border-2 border-gray-200 ${role.hoverBorder} ${role.hoverBg} rounded-2xl p-6 text-left transition-all group hover:shadow-lg`}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`w-14 h-14 ${role.iconBg} rounded-xl flex items-center justify-center flex-shrink-0`}>
                        <role.icon className={`w-7 h-7 ${role.iconColor}`} />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">
                          {role.title}
                        </h3>
                        <p className="text-gray-600">
                          {role.description}
                        </p>
                      </div>
                      <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-teal-600 flex-shrink-0 mt-1" />
                    </div>
                  </button>
                ))}
              </div>

              {/* Important Note */}
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex gap-3">
                <Info className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-amber-900 mb-1">
                    Important Note
                  </p>
                  <p className="text-sm text-amber-800">
                    Mentoring participation is selective and subject to review. All mentor and mentee applications will be reviewed by our team.
                  </p>
                </div>
              </div>

              {/* Sign In Link */}
              <div className="text-center pt-4">
                <p className="text-gray-600">
                  Already have an account?{' '}
                  <Link to="/login" className="text-teal-600 font-semibold hover:underline">
                    Sign In
                  </Link>
                </p>
              </div>
            </div>
          )}

          {/* Step 2: Account Creation */}
          {step === 2 && selectedRole && (
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
              <div className="mb-8">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-sm text-gray-600 hover:text-gray-900 mb-4 flex items-center gap-1"
                >
                  ← Back to role selection
                </button>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Create Your Account
                </h2>
                <p className="text-gray-600">
                  You're signing up as a{' '}
                  <span className="font-semibold text-teal-600">
                    {selectedRole === 'member' ? 'Community Member' : 
                     selectedRole === 'mentee' ? 'Mentee' : 'Mentor'}
                  </span>
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Error Message */}
                {errors.submit && (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-xl">
                    <p className="text-sm text-red-800">{errors.submit}</p>
                  </div>
                )}

                {/* Full Name */}
                <div>
                  <label htmlFor="fullName" className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className={`w-full px-4 py-3 border-2 ${
                      errors.fullName ? 'border-red-500' : 'border-gray-200'
                    } rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent`}
                    placeholder="Enter your full name"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-sm text-red-600">{errors.fullName}</p>
                  )}
                </div>

                {/* Email Address */}
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setEmailStatus('idle');
                      if (errors.email) {
                        setErrors((prev) => {
                          const next = { ...prev };
                          delete next.email;
                          return next;
                        });
                      }
                    }}
                    className={`w-full px-4 py-3 border-2 ${
                      errors.email ? 'border-red-500' : 'border-gray-200'
                    } rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent`}
                    placeholder="your@email.com"
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                  )}
                  {!errors.email && isCheckingEmail && (
                    <p className="mt-1 text-sm text-gray-500">Checking email availability...</p>
                  )}
                  {!errors.email && !isCheckingEmail && emailStatus === 'available' && (
                    <p className="mt-1 text-sm text-green-600">Email is available.</p>
                  )}
                </div>

                {/* Password */}
                <div>
                  <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">
                    Password <span className="text-red-600">*</span>
                  </label>
                  <div className="relative">
                    <input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className={`w-full px-4 py-3 pr-12 border-2 ${
                        errors.password ? 'border-red-500' : 'border-gray-200'
                      } rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent`}
                      placeholder="At least 8 characters"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="mt-1 text-sm text-red-600">{errors.password}</p>
                  )}
                </div>

                {/* Confirm Password */}
                <div>
                  <label htmlFor="confirmPassword" className="block text-sm font-semibold text-gray-700 mb-2">
                    Confirm Password <span className="text-red-600">*</span>
                  </label>
                  <div className="relative">
                    <input
                      id="confirmPassword"
                      type={showConfirmPassword ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className={`w-full px-4 py-3 pr-12 border-2 ${
                        errors.confirmPassword ? 'border-red-500' : 'border-gray-200'
                      } rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent`}
                      placeholder="Re-enter your password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                  {errors.confirmPassword && (
                    <p className="mt-1 text-sm text-red-600">{errors.confirmPassword}</p>
                  )}
                </div>

                {/* Privacy Policy Checkbox */}
                <div>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={acceptedPrivacy}
                      onChange={(e) => setAcceptedPrivacy(e.target.checked)}
                      className="mt-1 w-4 h-4 text-teal-600 border-gray-300 rounded focus:ring-teal-600"
                    />
                    <span className="text-sm text-gray-700">
                      I agree to the{' '}
                      <button
                        type="button"
                        onClick={() => setShowPrivacyModal(true)}
                        className="text-teal-600 font-semibold hover:underline"
                      >
                        Privacy Policy
                      </button>
                      <span className="text-red-600"> *</span>
                    </span>
                  </label>
                  {errors.privacy && (
                    <p className="mt-1 text-sm text-red-600 ml-7">{errors.privacy}</p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting || isCheckingEmail || emailStatus !== 'available'}
                  className="w-full px-6 py-4 bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white font-semibold rounded-xl shadow-lg transition-all hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Creating Account...' : 'Create Account'}
                </button>

                {/* Sign In Link */}
                <div className="text-center pt-2">
                  <p className="text-sm text-gray-600">
                    Already have an account?{' '}
                    <Link to="/login" className="text-teal-600 font-semibold hover:underline">
                      Sign In
                    </Link>
                  </p>
                </div>
              </form>
            </div>
          )}
        </div>
      </section>

      {/* Privacy Policy Modal */}
      <PrivacyPolicyModal isOpen={showPrivacyModal} onClose={() => setShowPrivacyModal(false)} />

      {/* Coming Soon Overlay */}
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/70 backdrop-blur-sm pointer-events-auto">
        <div className="bg-white rounded-2xl shadow-2xl p-10 max-w-sm w-full mx-4 text-center">
          <div className="text-5xl mb-4">🚀</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Coming Soon</h2>
          <p className="text-gray-600 text-sm mb-6">Signup is currently under development. Please check back soon!</p>
          <a href="/" className="inline-flex items-center justify-center px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg transition-colors text-sm">Go to Home</a>
        </div>
      </div>
    </PublicLayout>
  );
}