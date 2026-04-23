import { PublicLayout } from '@/app/components/PublicLayout';
import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Users, GraduationCap, Briefcase, MapPin, Mail, Phone, ArrowRight, Check, Eye, EyeOff, Loader2, ChevronDown } from 'lucide-react';
import { PrivacyPolicyModal } from '@/app/components/PrivacyPolicyModal';
import { projectId, publicAnonKey } from '/utils/supabase/info';
import { useAuth } from '@/app/contexts/AuthContext';
import { COUNTRIES, PROFESSIONS, ACADEMIC_DISCIPLINES, COUNTRY_CODES } from '@/app/data/dropdownData';

type EducationLevel = 'bachelor' | 'master' | 'mphil' | 'phd';
type CurrentStatus = 'student' | 'faculty' | 'professional' | 'other';

export default function CommunityMemberSignUpPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCheckingEmail, setIsCheckingEmail] = useState(false);
  const [showComingSoon, setShowComingSoon] = useState(false);
  
  // Personal Information
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [mobile, setMobile] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  // Email validation
  const emailCheckTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  
  // Education
  const [educationLevel, setEducationLevel] = useState<EducationLevel | ''>('');
  const [institutionName, setInstitutionName] = useState('');
  const [subjectArea, setSubjectArea] = useState('');
  
  // Get available disciplines based on education level
  const availableDisciplines = educationLevel ? ACADEMIC_DISCIPLINES[educationLevel] || [] : [];
  
  // Current Status
  const [currentStatus, setCurrentStatus] = useState<CurrentStatus | ''>('');
  const [otherStatusText, setOtherStatusText] = useState('');
  
  // Conditional fields - Student
  const [studentDegreeProgram, setStudentDegreeProgram] = useState('');
  const [studentCollege, setStudentCollege] = useState('');
  
  // Conditional fields - Faculty
  const [facultyPosition, setFacultyPosition] = useState('');
  const [facultyDiscipline, setFacultyDiscipline] = useState('');
  const [facultyCollege, setFacultyCollege] = useState('');
  
  // Conditional fields - Professional
  const [professionalPosition, setProfessionalPosition] = useState('');
  const [professionalArea, setProfessionalArea] = useState('');
  
  // Additional
  const [associatedInstitution, setAssociatedInstitution] = useState('');
  const [researchArea, setResearchArea] = useState('');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('');
  
  // Mentor Interest
  const [mentorInterest, setMentorInterest] = useState<'yes' | 'no' | 'maybe' | ''>('');
  
  // Consent
  const [acceptedPrivacy, setAcceptedPrivacy] = useState(false);
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const navigate = useNavigate();
  const { signup } = useAuth();

  // Check email availability with backend and local storage fallback
  const checkEmailAvailability = async (emailToCheck: string) => {
    if (!emailToCheck || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailToCheck)) {
      return; // Don't check if email is empty or invalid format
    }
    
    setIsCheckingEmail(true);
    
    try {
      console.log('🔍 Checking email availability:', emailToCheck);

      // Local storage check first
      try {
        const registered = JSON.parse(localStorage.getItem('registered_users') || '[]');
        const exists = registered.some((u: any) => u.email && u.email.toLowerCase() === emailToCheck.toLowerCase());
        if (exists) {
          console.log('❌ Email already registered locally:', emailToCheck);
          setErrors(prev => ({ ...prev, email: 'This email is already registered' }));
          setIsCheckingEmail(false);
          return;
        }
      } catch (err) {
        console.warn('Could not read registered_users from localStorage:', err);
      }

      // Try backend check
      try {
        const response = await fetch(
          `https://${projectId}.supabase.co/functions/v1/make-server-929e102c/check-email`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${publicAnonKey}`
            },
            body: JSON.stringify({ email: emailToCheck })
          }
        );
        
        const data = await response.json();
        
        if (response.ok && !data.available) {
          console.log('❌ Email not available:', data.message);
          setErrors(prev => ({ ...prev, email: data.message }));
        } else if (response.ok && data.available) {
          console.log('✅ Email is available');
          setErrors(prev => {
            const newErrors = { ...prev };
            delete newErrors.email;
            return newErrors;
          });
        }
      } catch (backendError) {
        console.warn('⚠️ Backend check unavailable, using local validation only:', backendError);
        setErrors(prev => {
          const newErrors = { ...prev };
          delete newErrors.email;
          return newErrors;
        });
      }
    } catch (error) {
      console.error('❌ Email check error:', error);
    } finally {
      setIsCheckingEmail(false);
    }
  };

  // Debounced email check on email change
  useEffect(() => {
    // Clear previous timeout
    if (emailCheckTimeoutRef.current) {
      clearTimeout(emailCheckTimeoutRef.current);
    }
    
    // Set new timeout for debounced check
    emailCheckTimeoutRef.current = setTimeout(() => {
      checkEmailAvailability(email);
    }, 800); // Check 800ms after user stops typing
    
    // Cleanup
    return () => {
      if (emailCheckTimeoutRef.current) {
        clearTimeout(emailCheckTimeoutRef.current);
      }
    };
  }, [email]);

  const validateStep1 = () => {
    const newErrors: Record<string, string> = {};
    
    if (!firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }
    
    if (!lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }
    
    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    } else if (errors.email) {
      // Keep the email availability error from checkEmailAvailability
      newErrors.email = errors.email;
    }
    
    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }
    
    if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors: Record<string, string> = {};
    
    if (!educationLevel) {
      newErrors.educationLevel = 'Please select your highest level of education';
    }
    
    if (!institutionName.trim()) {
      newErrors.institutionName = 'Institution name is required';
    }
    
    if (!subjectArea.trim()) {
      newErrors.subjectArea = 'Subject area is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep3 = () => {
    const newErrors: Record<string, string> = {};
    
    if (!currentStatus) {
      newErrors.currentStatus = 'Please select your current status';
    }
    
    if (currentStatus === 'other' && !otherStatusText.trim()) {
      newErrors.otherStatusText = 'Please specify your status';
    }
    
    // Conditional validations based on current status
    if (currentStatus === 'student') {
      if (!studentDegreeProgram.trim()) {
        newErrors.studentDegreeProgram = 'Degree program is required';
      }
      if (!studentCollege.trim()) {
        newErrors.studentCollege = 'College/University is required';
      }
    }
    
    if (currentStatus === 'faculty') {
      if (!facultyPosition.trim()) {
        newErrors.facultyPosition = 'Position is required';
      }
      if (!facultyDiscipline.trim()) {
        newErrors.facultyDiscipline = 'Discipline is required';
      }
      if (!facultyCollege.trim()) {
        newErrors.facultyCollege = 'College/University is required';
      }
    }
    
    if (currentStatus === 'professional') {
      if (!professionalPosition.trim()) {
        newErrors.professionalPosition = 'Position is required';
      }
      if (!professionalArea.trim()) {
        newErrors.professionalArea = 'Area of work is required';
      }
    }
    
    if (!associatedInstitution.trim()) {
      newErrors.associatedInstitution = 'Institution/organization is required';
    }
    
    if (!city.trim()) {
      newErrors.city = 'City/Town is required';
    }
    
    if (!country.trim()) {
      newErrors.country = 'Country is required';
    }
    
    if (!acceptedPrivacy) {
      newErrors.privacy = 'You must accept the Privacy Policy';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    // Don't allow progression if email is still being checked
    if (isCheckingEmail) {
      setErrors({ email: 'Please wait while we check your email availability.' });
      return;
    }

    let isValid = false;

    if (currentStep === 1) {
      isValid = validateStep1();
    } else if (currentStep === 2) {
      isValid = validateStep2();
    }

    if (isValid) {
      setCurrentStep(currentStep + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBack = () => {
    setCurrentStep(currentStep - 1);
    setErrors({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateStep3()) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setIsSubmitting(true);
    setErrors({});
    try {
      await signup(email, password, 'member', {
        firstName,
        lastName,
        name: `${firstName} ${lastName}`.trim(),
        educationLevel,
        institutionName,
        subjectArea,
        currentStatus,
        city,
        country,
        mobile: mobile ? `${countryCode} ${mobile}` : '',
        mentorInterest
      });
      navigate('/member-home');
    } catch (error: any) {
      setErrors({ submit: error?.message || 'Failed to create account. Please try again.' });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PublicLayout>
      {/* Header */}
      <section className="relative bg-gradient-to-br from-blue-900 via-teal-800 to-blue-900 py-12 lg:py-16 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-300 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-white/10 backdrop-blur-sm rounded-2xl mb-4">
            <Users className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold text-white mb-3">
            Join as Community Member
          </h1>
          <p className="text-lg text-teal-100">
            Create your account to access events, resources, opportunities, and the scholar directory
          </p>
        </div>
      </section>

      {/* Progress Indicator */}
      <section className="bg-white border-b border-gray-200 py-6">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Step 1 */}
            <div className="flex items-center gap-3 flex-1">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                currentStep === 1 ? 'bg-teal-600 text-white' : 
                currentStep > 1 ? 'bg-green-100 text-green-600' : 
                'bg-gray-200 text-gray-500'
              }`}>
                {currentStep > 1 ? <Check className="w-5 h-5" /> : '1'}
              </div>
              <div className="hidden sm:block">
                <div className={`text-sm font-semibold ${
                  currentStep === 1 ? 'text-gray-900' : 'text-gray-600'
                }`}>
                  Personal Info
                </div>
              </div>
            </div>
            
            <div className={`flex-1 h-1 mx-2 ${currentStep > 1 ? 'bg-teal-600' : 'bg-gray-300'}`}></div>
            
            {/* Step 2 */}
            <div className="flex items-center gap-3 flex-1">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                currentStep === 2 ? 'bg-teal-600 text-white' : 
                currentStep > 2 ? 'bg-green-100 text-green-600' : 
                'bg-gray-200 text-gray-500'
              }`}>
                {currentStep > 2 ? <Check className="w-5 h-5" /> : '2'}
              </div>
              <div className="hidden sm:block">
                <div className={`text-sm font-semibold ${
                  currentStep === 2 ? 'text-gray-900' : 'text-gray-600'
                }`}>
                  Education
                </div>
              </div>
            </div>
            
            <div className={`flex-1 h-1 mx-2 ${currentStep > 2 ? 'bg-teal-600' : 'bg-gray-300'}`}></div>
            
            {/* Step 3 */}
            <div className="flex items-center gap-3 flex-1">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                currentStep === 3 ? 'bg-teal-600 text-white' : 'bg-gray-200 text-gray-500'
              }`}>
                3
              </div>
              <div className="hidden sm:block">
                <div className={`text-sm font-semibold ${
                  currentStep === 3 ? 'text-gray-900' : 'text-gray-600'
                }`}>
                  Additional Info
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Coming Soon Banner - shows on steps 2 and 3 */}
          {showComingSoon && currentStep > 1 && (
            <div className="bg-amber-50 border-2 border-amber-200 rounded-xl p-6 mb-6 shadow-sm">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8 h-8 bg-amber-200 rounded-lg flex items-center justify-center">
                  <span className="text-amber-800 text-xl">🚀</span>
                </div>
                <div>
                  <h3 className="text-amber-900 font-semibold mb-1">
                    Coming Soon
                  </h3>
                  <p className="text-sm text-amber-800">
                    Account creation and dashboard access are currently under development. Feel free to explore the remaining steps, but note that signup functionality is not yet available.
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 lg:p-12">

            {/* Step 1: Personal Information */}
            {currentStep === 1 && (
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                    <Mail className="w-6 h-6 text-blue-900" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      Personal Information
                    </h2>
                    <p className="text-sm text-gray-600">Step 1 of 3</p>
                  </div>
                </div>

                {/* Error Message */}
                {errors.submit && (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-xl mb-6">
                    <p className="text-sm text-red-800">{errors.submit}</p>
                  </div>
                )}

                <div className="space-y-5">
                  {/* First Name & Last Name */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-semibold text-gray-700 mb-2">
                        First Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="firstName"
                        type="text"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className={`w-full px-4 py-3 border-2 ${
                          errors.firstName ? 'border-red-500' : 'border-gray-200'
                        } rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent transition-all`}
                        placeholder="First name"
                      />
                      {errors.firstName && (
                        <p className="mt-1 text-sm text-red-600">{errors.firstName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="lastName" className="block text-sm font-semibold text-gray-700 mb-2">
                        Last Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="lastName"
                        type="text"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        className={`w-full px-4 py-3 border-2 ${
                          errors.lastName ? 'border-red-500' : 'border-gray-200'
                        } rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent transition-all`}
                        placeholder="Last name"
                      />
                      {errors.lastName && (
                        <p className="mt-1 text-sm text-red-600">{errors.lastName}</p>
                      )}
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                      Email <span className="text-red-600">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          // Clear email error when user starts typing
                          if (errors.email) {
                            setErrors(prev => {
                              const newErrors = { ...prev };
                              delete newErrors.email;
                              return newErrors;
                            });
                          }
                        }}
                        className={`w-full pl-11 pr-4 py-3 border-2 ${
                          errors.email ? 'border-red-500' : 'border-gray-200'
                        } rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent transition-all`}
                        placeholder="your@email.com"
                      />
                      {isCheckingEmail && (
                        <div className="absolute right-3 top-1/2 -translate-y-1/2">
                          <div className="w-5 h-5 border-2 border-teal-600 border-t-transparent rounded-full animate-spin"></div>
                        </div>
                      )}
                    </div>
                    {errors.email && (
                      <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                    )}
                    {isCheckingEmail && (
                      <p className="mt-1 text-sm text-gray-500">Checking email availability...</p>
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
                        } rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent transition-all`}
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
                        } rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent transition-all`}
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

                  {/* Mobile (Optional) */}
                  <div>
                    <label htmlFor="mobile" className="block text-sm font-semibold text-gray-700 mb-2">
                      Mobile <span className="text-gray-400 text-xs">(optional)</span>
                    </label>
                    <div className="flex">
                      <div className="relative">
                        <select
                          value={countryCode}
                          onChange={(e) => setCountryCode(e.target.value)}
                          className="absolute left-3 top-1/2 -translate-y-1/2 w-20 h-8 bg-gray-100 border-r border-gray-300 rounded-l-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
                        >
                          {COUNTRY_CODES.map((cc) => (
                            <option key={cc.code} value={cc.code}>
                              {cc.code}
                            </option>
                          ))}
                        </select>
                      </div>
                      <input
                        id="mobile"
                        type="tel"
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        className="flex-1 pl-24 pr-4 py-3 border-2 border-gray-200 rounded-r-xl focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent transition-all"
                        placeholder="12345 67890"
                      />
                    </div>
                  </div>
                </div>

                {/* Navigation */}
                <div className="flex justify-between items-center pt-8 mt-8 border-t border-gray-200">
                  <Link
                    to="/signup"
                    className="text-sm text-gray-600 hover:text-gray-900"
                  >
                    ← Back to role selection
                  </Link>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="px-6 py-3 bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white font-semibold rounded-xl shadow-lg transition-all hover:shadow-xl flex items-center gap-2"
                  >
                    Continue
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Education */}
            {currentStep === 2 && (
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                    <GraduationCap className="w-6 h-6 text-purple-700" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      Education
                    </h2>
                    <p className="text-sm text-gray-600">Step 2 of 3</p>
                  </div>
                </div>

                <div className="space-y-5">
                  {/* Highest Level of Education */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      What is your highest level of education? 
 <span className="text-red-600">*</span>
                    </label>
                    <div className="space-y-3">
                      <label className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all ${
                        educationLevel === 'bachelor' ? 'border-teal-600 bg-teal-50' : 'border-gray-200 hover:border-gray-300'
                      }`}>
                        <input
                          type="radio"
                          name="educationLevel"
                          value="bachelor"
                          checked={educationLevel === 'bachelor'}
                          onChange={(e) => setEducationLevel(e.target.value as EducationLevel)}
                          className="w-4 h-4 text-teal-600 border-gray-300 focus:ring-teal-600"
                        />
                        <span className="ml-3 text-gray-900">Bachelor</span>
                      </label>

                      <label className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all ${
                        educationLevel === 'master' ? 'border-teal-600 bg-teal-50' : 'border-gray-200 hover:border-gray-300'
                      }`}>
                        <input
                          type="radio"
                          name="educationLevel"
                          value="master"
                          checked={educationLevel === 'master'}
                          onChange={(e) => setEducationLevel(e.target.value as EducationLevel)}
                          className="w-4 h-4 text-teal-600 border-gray-300 focus:ring-teal-600"
                        />
                        <span className="ml-3 text-gray-900">Master's</span>
                      </label>

                      <label className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all ${
                        educationLevel === 'mphil' ? 'border-teal-600 bg-teal-50' : 'border-gray-200 hover:border-gray-300'
                      }`}>
                        <input
                          type="radio"
                          name="educationLevel"
                          value="mphil"
                          checked={educationLevel === 'mphil'}
                          onChange={(e) => setEducationLevel(e.target.value as EducationLevel)}
                          className="w-4 h-4 text-teal-600 border-gray-300 focus:ring-teal-600"
                        />
                        <span className="ml-3 text-gray-900">MPhil or similar</span>
                      </label>

                      <label className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all ${
                        educationLevel === 'phd' ? 'border-teal-600 bg-teal-50' : 'border-gray-200 hover:border-gray-300'
                      }`}>
                        <input
                          type="radio"
                          name="educationLevel"
                          value="phd"
                          checked={educationLevel === 'phd'}
                          onChange={(e) => setEducationLevel(e.target.value as EducationLevel)}
                          className="w-4 h-4 text-teal-600 border-gray-300 focus:ring-teal-600"
                        />
                        <span className="ml-3 text-gray-900">PhD</span>
                      </label>
                    </div>
                    {errors.educationLevel && (
                      <p className="mt-2 text-sm text-red-600">{errors.educationLevel}</p>
                    )}
                  </div>

                  {/* Name of Institution */}
                  <div>
                    <label htmlFor="institutionName" className="block text-sm font-semibold text-gray-700 mb-2">
                      Name of Institution (of highest degree attained from): <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="institutionName"
                      type="text"
                      value={institutionName}
                      onChange={(e) => setInstitutionName(e.target.value)}
                      className={`w-full px-4 py-3 border-2 ${
                        errors.institutionName ? 'border-red-500' : 'border-gray-200'
                      } rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent transition-all`}
                      placeholder="e.g., University of Delhi, IIT Bombay"
                    />
                    {errors.institutionName && (
                      <p className="mt-1 text-sm text-red-600">{errors.institutionName}</p>
                    )}
                  </div>

                  {/* Subject Area / Discipline */}
                  <div>
                    <label htmlFor="subjectArea" className="block text-sm font-semibold text-gray-700 mb-2">
                      Subject area or discipline of highest degree attained in: <span className="text-red-600">*</span>
                    </label>
                    <div className="relative">
                      <select
                        id="subjectArea"
                        value={subjectArea}
                        onChange={(e) => setSubjectArea(e.target.value)}
                        className={`w-full px-4 py-3 pr-10 border-2 ${
                          errors.subjectArea ? 'border-red-500' : 'border-gray-200'
                        } rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent transition-all appearance-none bg-white`}
                        disabled={!educationLevel}
                      >
                        <option value="">
                          {educationLevel ? 'Select your discipline' : 'Please select education level first'}
                        </option>
                        {availableDisciplines.map((discipline) => (
                          <option key={discipline} value={discipline}>
                            {discipline}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                    </div>
                    {errors.subjectArea && (
                      <p className="mt-1 text-sm text-red-600">{errors.subjectArea}</p>
                    )}
                  </div>
                </div>

                {/* Navigation */}
                <div className="flex justify-between items-center pt-8 mt-8 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="text-sm text-gray-600 hover:text-gray-900"
                  >
                    ← Back
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="px-6 py-3 bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white font-semibold rounded-xl shadow-lg transition-all hover:shadow-xl flex items-center gap-2"
                  >
                    Continue
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Additional Information */}
            {currentStep === 3 && (
              <form onSubmit={handleSubmit}>
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center">
                    <Briefcase className="w-6 h-6 text-teal-600" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      Additional Information
                    </h2>
                    <p className="text-sm text-gray-600">Step 3 of 3</p>
                  </div>
                </div>

                <div className="space-y-6">
                  {/* Current Status */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Currently, I am <span className="text-red-600">*</span>
                    </label>
                    <div className="space-y-3">
                      <label className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all ${
                        currentStatus === 'student' ? 'border-teal-600 bg-teal-50' : 'border-gray-200 hover:border-gray-300'
                      }`}>
                        <input
                          type="radio"
                          name="currentStatus"
                          value="student"
                          checked={currentStatus === 'student'}
                          onChange={(e) => setCurrentStatus(e.target.value as CurrentStatus)}
                          className="w-4 h-4 text-teal-600 border-gray-300 focus:ring-teal-600"
                        />
                        <span className="ml-3 text-gray-900">Student</span>
                      </label>

                      <label className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all ${
                        currentStatus === 'faculty' ? 'border-teal-600 bg-teal-50' : 'border-gray-200 hover:border-gray-300'
                      }`}>
                        <input
                          type="radio"
                          name="currentStatus"
                          value="faculty"
                          checked={currentStatus === 'faculty'}
                          onChange={(e) => setCurrentStatus(e.target.value as CurrentStatus)}
                          className="w-4 h-4 text-teal-600 border-gray-300 focus:ring-teal-600"
                        />
                        <span className="ml-3 text-gray-900">Faculty</span>
                      </label>

                      <label className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all ${
                        currentStatus === 'professional' ? 'border-teal-600 bg-teal-50' : 'border-gray-200 hover:border-gray-300'
                      }`}>
                        <input
                          type="radio"
                          name="currentStatus"
                          value="professional"
                          checked={currentStatus === 'professional'}
                          onChange={(e) => setCurrentStatus(e.target.value as CurrentStatus)}
                          className="w-4 h-4 text-teal-600 border-gray-300 focus:ring-teal-600"
                        />
                        <span className="ml-3 text-gray-900">Professional</span>
                      </label>

                      <label className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all ${
                        currentStatus === 'other' ? 'border-teal-600 bg-teal-50' : 'border-gray-200 hover:border-gray-300'
                      }`}>
                        <input
                          type="radio"
                          name="currentStatus"
                          value="other"
                          checked={currentStatus === 'other'}
                          onChange={(e) => setCurrentStatus(e.target.value as CurrentStatus)}
                          className="w-4 h-4 text-teal-600 border-gray-300 focus:ring-teal-600"
                        />
                        <span className="ml-3 text-gray-900">Other</span>
                      </label>
                    </div>
                    {errors.currentStatus && (
                      <p className="mt-2 text-sm text-red-600">{errors.currentStatus}</p>
                    )}
                  </div>

                  {/* Conditional: Other Status Text */}
                  {currentStatus === 'other' && (
                    <div>
                      <label htmlFor="otherStatusText" className="block text-sm font-semibold text-gray-700 mb-2">
                        Please specify <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="otherStatusText"
                        type="text"
                        value={otherStatusText}
                        onChange={(e) => setOtherStatusText(e.target.value)}
                        className={`w-full px-4 py-3 border-2 ${
                          errors.otherStatusText ? 'border-red-500' : 'border-gray-200'
                        } rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent transition-all`}
                        placeholder="Describe your current status"
                      />
                      {errors.otherStatusText && (
                        <p className="mt-1 text-sm text-red-600">{errors.otherStatusText}</p>
                      )}
                    </div>
                  )}

                  {/* Conditional: Student Fields */}
                  {currentStatus === 'student' && (
                    <div className="space-y-5 bg-teal-50 p-6 rounded-xl border-2 border-teal-200">
                      <div>
                        <label htmlFor="studentDegreeProgram" className="block text-sm font-semibold text-gray-700 mb-2">
                          Your degree program: <span className="text-red-600">*</span>
                        </label>
                        <div className="relative">
                          <select
                            id="studentDegreeProgram"
                            value={studentDegreeProgram}
                            onChange={(e) => setStudentDegreeProgram(e.target.value)}
                            className={`w-full px-4 py-3 pr-10 border-2 ${
                              errors.studentDegreeProgram ? 'border-red-500' : 'border-gray-200'
                            } rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent transition-all appearance-none bg-white`}
                          >
                            <option value="">Select your degree program</option>
                            {availableDisciplines.map((discipline) => (
                              <option key={discipline} value={discipline}>
                                {discipline === 'Other' ? 'Other' : `${educationLevel === 'bachelor' ? 'Bachelor' : educationLevel === 'master' ? 'Master' : educationLevel === 'mphil' ? 'MPhil' : 'PhD'} in ${discipline}`}
                              </option>
                            ))}
                          </select>
                          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                        </div>
                        {errors.studentDegreeProgram && (
                          <p className="mt-1 text-sm text-red-600">{errors.studentDegreeProgram}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="studentCollege" className="block text-sm font-semibold text-gray-700 mb-2">
                          Name of your college or university: <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="studentCollege"
                          type="text"
                          value={studentCollege}
                          onChange={(e) => setStudentCollege(e.target.value)}
                          className={`w-full px-4 py-3 border-2 ${
                            errors.studentCollege ? 'border-red-500' : 'border-gray-200'
                          } rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent transition-all bg-white`}
                          placeholder="Your current college or university"
                        />
                        {errors.studentCollege && (
                          <p className="mt-1 text-sm text-red-600">{errors.studentCollege}</p>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Conditional: Faculty Fields */}
                  {currentStatus === 'faculty' && (
                    <div className="space-y-5 bg-teal-50 p-6 rounded-xl border-2 border-teal-200">
                      <div>
                        <label htmlFor="facultyPosition" className="block text-sm font-semibold text-gray-700 mb-2">
                          Name of your position: <span className="text-red-600">*</span>
                        </label>
                        <div className="relative">
                          <select
                            id="facultyPosition"
                            value={facultyPosition}
                            onChange={(e) => setFacultyPosition(e.target.value)}
                            className={`w-full px-4 py-3 pr-10 border-2 ${
                              errors.facultyPosition ? 'border-red-500' : 'border-gray-200'
                            } rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent transition-all appearance-none bg-white`}
                          >
                            <option value="">Select your position</option>
                            {PROFESSIONS.filter(prof => prof.includes('Professor') || prof.includes('Lecturer') || prof.includes('Academic')).map((profession) => (
                              <option key={profession} value={profession}>
                                {profession}
                              </option>
                            ))}
                          </select>
                          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                        </div>
                        {errors.facultyPosition && (
                          <p className="mt-1 text-sm text-red-600">{errors.facultyPosition}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="facultyDiscipline" className="block text-sm font-semibold text-gray-700 mb-2">
                          Name of discipline: <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="facultyDiscipline"
                          type="text"
                          value={facultyDiscipline}
                          onChange={(e) => setFacultyDiscipline(e.target.value)}
                          className={`w-full px-4 py-3 border-2 ${
                            errors.facultyDiscipline ? 'border-red-500' : 'border-gray-200'
                          } rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent transition-all bg-white`}
                          placeholder="Your academic discipline"
                        />
                        {errors.facultyDiscipline && (
                          <p className="mt-1 text-sm text-red-600">{errors.facultyDiscipline}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="facultyCollege" className="block text-sm font-semibold text-gray-700 mb-2">
                          Name of your college or university: <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="facultyCollege"
                          type="text"
                          value={facultyCollege}
                          onChange={(e) => setFacultyCollege(e.target.value)}
                          className={`w-full px-4 py-3 border-2 ${
                            errors.facultyCollege ? 'border-red-500' : 'border-gray-200'
                          } rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent transition-all bg-white`}
                          placeholder="Your college or university"
                        />
                        {errors.facultyCollege && (
                          <p className="mt-1 text-sm text-red-600">{errors.facultyCollege}</p>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Conditional: Professional Fields */}
                  {currentStatus === 'professional' && (
                    <div className="space-y-5 bg-teal-50 p-6 rounded-xl border-2 border-teal-200">
                      <div>
                        <label htmlFor="professionalPosition" className="block text-sm font-semibold text-gray-700 mb-2">
                          Name of your position: <span className="text-red-600">*</span>
                        </label>
                        <div className="relative">
                          <select
                            id="professionalPosition"
                            value={professionalPosition}
                            onChange={(e) => setProfessionalPosition(e.target.value)}
                            className={`w-full px-4 py-3 pr-10 border-2 ${
                              errors.professionalPosition ? 'border-red-500' : 'border-gray-200'
                            } rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent transition-all appearance-none bg-white`}
                          >
                            <option value="">Select your position</option>
                            {PROFESSIONS.filter(prof => !prof.includes('Professor') && !prof.includes('Lecturer') && !prof.includes('Academic') && !prof.includes('Student')).map((profession) => (
                              <option key={profession} value={profession}>
                                {profession}
                              </option>
                            ))}
                          </select>
                          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                        </div>
                        {errors.professionalPosition && (
                          <p className="mt-1 text-sm text-red-600">{errors.professionalPosition}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="professionalArea" className="block text-sm font-semibold text-gray-700 mb-2">
                          Area of work: <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="professionalArea"
                          type="text"
                          value={professionalArea}
                          onChange={(e) => setProfessionalArea(e.target.value)}
                          className={`w-full px-4 py-3 border-2 ${
                            errors.professionalArea ? 'border-red-500' : 'border-gray-200'
                          } rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent transition-all bg-white`}
                          placeholder="Your area of work or industry"
                        />
                        {errors.professionalArea && (
                          <p className="mt-1 text-sm text-red-600">{errors.professionalArea}</p>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Divider */}
                  <div className="border-t border-gray-200 my-8"></div>

                  {/* Mentor Interest */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Are you interested in being a mentor for Bahujan Scholars (for One-on-One mentoring program)? <span className="text-red-600">*</span>
                    </label>
                    <div className="space-y-3">
                      <label className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all ${
                        mentorInterest === 'yes' ? 'border-teal-600 bg-teal-50' : 'border-gray-200 hover:border-gray-300'
                      }`}>
                        <input
                          type="radio"
                          name="mentorInterest"
                          value="yes"
                          checked={mentorInterest === 'yes'}
                          onChange={(e) => setMentorInterest(e.target.value as 'yes' | 'no' | 'maybe')}
                          className="w-4 h-4 text-teal-600 border-gray-300 focus:ring-teal-600"
                        />
                        <span className="ml-3 text-gray-900">Yes</span>
                      </label>

                      <label className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all ${
                        mentorInterest === 'no' ? 'border-teal-600 bg-teal-50' : 'border-gray-200 hover:border-gray-300'
                      }`}>
                        <input
                          type="radio"
                          name="mentorInterest"
                          value="no"
                          checked={mentorInterest === 'no'}
                          onChange={(e) => setMentorInterest(e.target.value as 'yes' | 'no' | 'maybe')}
                          className="w-4 h-4 text-teal-600 border-gray-300 focus:ring-teal-600"
                        />
                        <span className="ml-3 text-gray-900">No</span>
                      </label>

                      <label className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all ${
                        mentorInterest === 'maybe' ? 'border-teal-600 bg-teal-50' : 'border-gray-200 hover:border-gray-300'
                      }`}>
                        <input
                          type="radio"
                          name="mentorInterest"
                          value="maybe"
                          checked={mentorInterest === 'maybe'}
                          onChange={(e) => setMentorInterest(e.target.value as 'yes' | 'no' | 'maybe')}
                          className="w-4 h-4 text-teal-600 border-gray-300 focus:ring-teal-600"
                        />
                        <span className="ml-3 text-gray-900">Maybe</span>
                      </label>
                    </div>
                    {errors.mentorInterest && (
                      <p className="mt-2 text-sm text-red-600">{errors.mentorInterest}</p>
                    )}
                  </div>

                  {/* Divider */}
                  <div className="border-t border-gray-200 my-8"></div>

                  {/* Institution / Organization Associated With */}
                  <div>
                    <label htmlFor="associatedInstitution" className="block text-sm font-semibold text-gray-700 mb-2">
                      What institution or organization are you associated with? <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="associatedInstitution"
                      type="text"
                      value={associatedInstitution}
                      onChange={(e) => setAssociatedInstitution(e.target.value)}
                      className={`w-full px-4 py-3 border-2 ${
                        errors.associatedInstitution ? 'border-red-500' : 'border-gray-200'
                      } rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent transition-all`}
                      placeholder="Your current institution or organization"
                    />
                    {errors.associatedInstitution && (
                      <p className="mt-1 text-sm text-red-600">{errors.associatedInstitution}</p>
                    )}
                  </div>

                  {/* Research Area (Optional) */}
                  <div>
                    <label htmlFor="researchArea" className="block text-sm font-semibold text-gray-700 mb-2">
                      If you are associated with research, please list your research area: <span className="text-gray-400 text-xs">(optional)</span>
                    </label>
                    <textarea
                      id="researchArea"
                      rows={3}
                      value={researchArea}
                      onChange={(e) => setResearchArea(e.target.value)}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent transition-all resize-none"
                      placeholder="Describe your research interests or areas"
                    />
                  </div>

                  {/* Where do you live? */}
                  <div>
                    <h3 className="text-sm font-semibold text-gray-700 mb-3">
                      Where do you live?
                    </h3>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="city" className="block text-sm font-semibold text-gray-700 mb-2">
                          City/Town: <span className="text-red-600">*</span>
                        </label>
                        <div className="relative">
                          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <input
                            id="city"
                            type="text"
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            className={`w-full pl-11 pr-4 py-3 border-2 ${
                              errors.city ? 'border-red-500' : 'border-gray-200'
                            } rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent transition-all`}
                            placeholder="Your city"
                          />
                        </div>
                        {errors.city && (
                          <p className="mt-1 text-sm text-red-600">{errors.city}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="country" className="block text-sm font-semibold text-gray-700 mb-2">
                          Country: <span className="text-red-600">*</span>
                        </label>
                        <div className="relative">
                          <select
                            id="country"
                            value={country}
                            onChange={(e) => setCountry(e.target.value)}
                            className={`w-full px-4 py-3 pr-10 border-2 ${
                              errors.country ? 'border-red-500' : 'border-gray-200'
                            } rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent transition-all appearance-none bg-white`}
                          >
                            <option value="">Select your country</option>
                            {COUNTRIES.map((countryName) => (
                              <option key={countryName} value={countryName}>
                                {countryName}
                              </option>
                            ))}
                          </select>
                          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                        </div>
                        {errors.country && (
                          <p className="mt-1 text-sm text-red-600">{errors.country}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="border-t border-gray-200 my-8"></div>

                  {/* Participation Consent */}
                  <div>
                    <h3 className="text-sm font-semibold text-gray-700 mb-3">
                      Participation Consent:
                    </h3>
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
                </div>

                {/* Navigation */}
                <div className="flex justify-between items-center pt-8 mt-8 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={handleBack}
                    disabled={isSubmitting}
                    className="text-sm text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    ← Back
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-8 py-4 bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white font-semibold rounded-xl shadow-lg transition-all hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                  >
                    {isSubmitting && <Loader2 className="w-5 h-5 animate-spin" />}
                    {isSubmitting ? 'Creating Account...' : 'Create Account'}
                  </button>
                </div>

                {/* Sign In Link */}
                <div className="text-center pt-6">
                  <p className="text-sm text-gray-600">
                    Already have an account?{' '}
                    <Link to="/login" className="text-teal-600 font-semibold hover:underline">
                      Sign In
                    </Link>
                  </p>
                </div>
              </form>
            )}

          </div>
        </div>
      </section>

      {/* Privacy Policy Modal */}
      <PrivacyPolicyModal isOpen={showPrivacyModal} onClose={() => setShowPrivacyModal(false)} />
    </PublicLayout>
  );
}