import { PublicLayout } from '@/app/components/PublicLayout';
import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/app/contexts/AuthContext';
import { CheckCircle2, Mail, User, GraduationCap, Briefcase, Heart, Users, Info, ArrowRight, Check, Loader2, Eye, EyeOff, ChevronDown, Phone, MapPin } from 'lucide-react';
import { PrivacyPolicyModal } from '@/app/components/PrivacyPolicyModal';
import { projectId, publicAnonKey } from '/utils/supabase/info';
import { COUNTRIES, PROFESSIONS, ACADEMIC_DISCIPLINES, COUNTRY_CODES } from '@/app/data/dropdownData';

type EducationLevel = 'bachelor' | 'master' | 'mphil' | 'phd';

export default function MentorRegistrationPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCheckingEmail, setIsCheckingEmail] = useState(false);
  
  // Personal Information
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [phone, setPhone] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [country, setCountry] = useState('');
  
  // Email validation
  const emailCheckTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  
  // Education
  const [educationLevel, setEducationLevel] = useState<EducationLevel | ''>('');
  const [subjectOfDegree, setSubjectOfDegree] = useState('');
  
  // Get available disciplines based on education level
  const availableDisciplines = educationLevel ? ACADEMIC_DISCIPLINES[educationLevel] || [] : [];
  
  // Academic / Professional Background
  const [hasInternationalExperience, setHasInternationalExperience] = useState<'yes' | 'no' | ''>('');
  const [internationalExperienceDetails, setInternationalExperienceDetails] = useState('');
  const [occupation, setOccupation] = useState('');
  const [institution, setInstitution] = useState('');
  
  // Motivation
  const [motivation, setMotivation] = useState('');
  
  // Network Expansion (Optional)
  const [suggestedMentors, setSuggestedMentors] = useState('');
  
  // Consent
  const [acceptedPrivacy, setAcceptedPrivacy] = useState(false);
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  // Check email availability with backend and local storage fallback
  const checkEmailAvailability = async (emailToCheck: string) => {
    if (!emailToCheck || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailToCheck)) {
      return; // Don't check if email is empty or invalid format
    }
    
    setIsCheckingEmail(true);
    
    try {
      console.log('🔍 Checking email availability:', emailToCheck);
      
      // First check local storage for existing users
      const registeredUsers = JSON.parse(localStorage.getItem('registered_users') || '[]');
      const emailExists = registeredUsers.some((user: any) => user.email.toLowerCase() === emailToCheck.toLowerCase());
      
      if (emailExists) {
        console.log('❌ Email already registered locally:', emailToCheck);
        setErrors(prev => ({ ...prev, email: 'This email is already registered' }));
        setIsCheckingEmail(false);
        return;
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
        // Backend is down, but we already checked local storage above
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
    
    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    } else if (errors.email) {
      // Keep the email availability error from checkEmailAvailability
      newErrors.email = errors.email;
    }
    
    if (!firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }
    
    if (!lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }
    
    if (!password.trim()) {
      newErrors.password = 'Password is required';
    } else if (password.trim().length < 8) {
      newErrors.password = 'Password must be at least 8 characters long';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors: Record<string, string> = {};
    
    if (!educationLevel) {
      newErrors.educationLevel = 'Please select your highest level of education';
    }
    
    if (!subjectOfDegree.trim()) {
      newErrors.subjectOfDegree = 'Subject of highest degree is required';
    }
    
    if (!hasInternationalExperience) {
      newErrors.hasInternationalExperience = 'Please indicate if you have international academic experience';
    }
    
    if (hasInternationalExperience === 'yes' && !internationalExperienceDetails.trim()) {
      newErrors.internationalExperienceDetails = 'Please provide details about your international experience';
    }
    
    if (!occupation.trim()) {
      newErrors.occupation = 'Occupation is required';
    }
    
    if (!institution.trim()) {
      newErrors.institution = 'Institution/Organization is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep3 = () => {
    const newErrors: Record<string, string> = {};
    
    if (!motivation.trim()) {
      newErrors.motivation = 'Please share why you are interested in mentoring';
    } else if (motivation.trim().length < 50) {
      newErrors.motivation = 'Please provide at least 50 characters';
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
      await signup(email, password, 'mentor', {
        firstName,
        lastName,
        name: `${firstName} ${lastName}`.trim(),
        educationLevel,
        subjectOfDegree,
        occupation,
        institution,
        hasInternationalExperience: hasInternationalExperience === 'yes',
        internationalExperienceDetails,
        motivation,
        suggestedMentors,
        phone: phone ? `${countryCode} ${phone}` : '',
        country
      });
      navigate('/application-pending');
    } catch (error: any) {
      setErrors({ submit: error?.message || 'Failed to submit mentor registration. Please try again.' });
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
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl lg:text-4xl font-bold text-white mb-3">
            Mentor Registration
          </h1>
          <div className="space-y-3 max-w-3xl">
            <p className="text-sm text-teal-100">
              For more information about the Bahujan Scholars Mentoring Program, please{' '}
              <Link 
                to="/become-a-mentor"
                className="text-white underline hover:text-teal-100 font-semibold transition-colors"
              >
                click HERE
              </Link>.
            </p>
            <p className="text-sm text-teal-100 leading-relaxed">
              This form collects personal and educational information of potential mentors to match a suitable mentee. Your information will be kept confidential and will not be shared with anyone.
            </p>
            <p className="text-sm text-teal-100">
              For more information about our work, Please visit{' '}
              <a 
                href="https://bahujanscholars.org/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white underline hover:text-teal-100 font-semibold transition-colors"
              >
                https://bahujanscholars.org/
              </a>
            </p>
            <p className="text-xs text-amber-300 font-semibold pt-2">
              * Indicates required question
            </p>
          </div>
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
                  Mentorship Interest
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 lg:p-12">

            {/* Step 1: Personal Information */}
            {currentStep === 1 && (
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                    <User className="w-6 h-6 text-blue-900" />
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
                        placeholder="Enter a strong password"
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

                  {/* Phone (Optional) */}
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                      Phone <span className="text-gray-400 text-xs">(optional)</span>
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
                        id="phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="flex-1 pl-24 pr-4 py-3 border-2 border-gray-200 rounded-r-xl focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent transition-all"
                        placeholder="12345 67890"
                      />
                    </div>
                  </div>

                  {/* Country */}
                  <div>
                    <label htmlFor="country" className="block text-sm font-semibold text-gray-700 mb-2">
                      Country <span className="text-gray-400 text-xs">(optional)</span>
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <select
                        id="country"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent transition-all appearance-none bg-white"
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

            {/* Step 2: Education & Academic/Professional Background */}
            {currentStep === 2 && (
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                    <GraduationCap className="w-6 h-6 text-purple-700" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      Education & Background
                    </h2>
                    <p className="text-sm text-gray-600">Step 2 of 3</p>
                  </div>
                </div>

                <div className="space-y-8">
                  {/* Education Section */}
                  <div className="space-y-5">
                    
                    {/* Highest Level of Education */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-3">
                        What is your highest level of education? (pick only one) <span className="text-red-600">*</span>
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
                          <span className="ml-3 text-gray-900">Bachelor degree</span>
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
                          <span className="ml-3 text-gray-900">Master's degree</span>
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
                          <span className="ml-3 text-gray-900">MPhil or similar degree</span>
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
                          <span className="ml-3 text-gray-900">PhD degree</span>
                        </label>
                      </div>
                      {errors.educationLevel && (
                        <p className="mt-2 text-sm text-red-600">{errors.educationLevel}</p>
                      )}
                    </div>

                    {/* Subject of Highest Degree */}
                    <div>
                      <label htmlFor="subjectOfDegree" className="block text-sm font-semibold text-gray-700 mb-2">
                        Which subject did you complete your highest degree in? <span className="text-red-600">*</span>
                      </label>
                      <div className="relative">
                        <select
                          id="subjectOfDegree"
                          value={subjectOfDegree}
                          onChange={(e) => setSubjectOfDegree(e.target.value)}
                          className={`w-full px-4 py-3 pr-10 border-2 ${
                            errors.subjectOfDegree ? 'border-red-500' : 'border-gray-200'
                          } rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent transition-all appearance-none bg-white`}
                          disabled={!educationLevel}
                        >
                          <option value="">
                            {educationLevel ? 'Select your subject' : 'Please select education level first'}
                          </option>
                          {availableDisciplines.map((discipline) => (
                            <option key={discipline} value={discipline}>
                              {discipline}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                      </div>
                      {errors.subjectOfDegree && (
                        <p className="mt-1 text-sm text-red-600">{errors.subjectOfDegree}</p>
                      )}
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="border-t border-gray-200"></div>

                  {/* Academic / Professional Background Section */}
                  <div className="space-y-5">
                    
                    {/* International Academic Experience */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Do you have any international academic experience? (if yes, please briefly explain. This will help us match with a suitable mentee who is interested in a study abroad program)
                      </label>
                      
                      <div className="space-y-3">
                        <label className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all ${
                          hasInternationalExperience === 'yes' ? 'border-teal-600 bg-teal-50' : 'border-gray-200 hover:border-gray-300'
                        }`}>
                          <input
                            type="radio"
                            name="hasInternationalExperience"
                            value="yes"
                            checked={hasInternationalExperience === 'yes'}
                            onChange={(e) => setHasInternationalExperience(e.target.value as 'yes' | 'no')}
                            className="w-4 h-4 text-teal-600 border-gray-300 focus:ring-teal-600"
                          />
                          <span className="ml-3 text-gray-900">Yes</span>
                        </label>

                        <label className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all ${
                          hasInternationalExperience === 'no' ? 'border-teal-600 bg-teal-50' : 'border-gray-200 hover:border-gray-300'
                        }`}>
                          <input
                            type="radio"
                            name="hasInternationalExperience"
                            value="no"
                            checked={hasInternationalExperience === 'no'}
                            onChange={(e) => setHasInternationalExperience(e.target.value as 'yes' | 'no')}
                            className="w-4 h-4 text-teal-600 border-gray-300 focus:ring-teal-600"
                          />
                          <span className="ml-3 text-gray-900">No</span>
                        </label>
                      </div>
                      {errors.hasInternationalExperience && (
                        <p className="mt-2 text-sm text-red-600">{errors.hasInternationalExperience}</p>
                      )}

                      {/* Show details field if Yes is selected */}
                      {hasInternationalExperience === 'yes' && (
                        <div className="mt-4">
                          <label htmlFor="internationalExperienceDetails" className="block text-sm font-semibold text-gray-700 mb-2">
                            Please provide details <span className="text-red-600">*</span>
                          </label>
                          <textarea
                            id="internationalExperienceDetails"
                            rows={3}
                            value={internationalExperienceDetails}
                            onChange={(e) => setInternationalExperienceDetails(e.target.value)}
                            className={`w-full px-4 py-3 border-2 ${
                              errors.internationalExperienceDetails ? 'border-red-500' : 'border-gray-200'
                            } rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent transition-all resize-none`}
                            placeholder="Describe your international academic experience (e.g., country, institution, degree, duration)"
                          />
                          {errors.internationalExperienceDetails && (
                            <p className="mt-1 text-sm text-red-600">{errors.internationalExperienceDetails}</p>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Occupation */}
                    <div>
                      <label htmlFor="occupation" className="block text-sm font-semibold text-gray-700 mb-2">
                        What is your occupation? <span className="text-red-600">*</span>
                      </label>
                      <div className="relative">
                        <select
                          id="occupation"
                          value={occupation}
                          onChange={(e) => setOccupation(e.target.value)}
                          className={`w-full px-4 py-3 pr-10 border-2 ${
                            errors.occupation ? 'border-red-500' : 'border-gray-200'
                          } rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent transition-all appearance-none bg-white`}
                        >
                          <option value="">Select your occupation</option>
                          {PROFESSIONS.map((profession) => (
                            <option key={profession} value={profession}>
                              {profession}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                      </div>
                      {errors.occupation && (
                        <p className="mt-1 text-sm text-red-600">{errors.occupation}</p>
                      )}
                    </div>

                    {/* Institution / Organization */}
                    <div>
                      <label htmlFor="institution" className="block text-sm font-semibold text-gray-700 mb-2">
                        What institution or organization are you associated with? <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="institution"
                        type="text"
                        value={institution}
                        onChange={(e) => setInstitution(e.target.value)}
                        className={`w-full px-4 py-3 border-2 ${
                          errors.institution ? 'border-red-500' : 'border-gray-200'
                        } rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent transition-all`}
                        placeholder="Your current institution or organization"
                      />
                      {errors.institution && (
                        <p className="mt-1 text-sm text-red-600">{errors.institution}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Navigation */}
                <div className="flex justify-between items-center pt-8 mt-8 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold transition-all duration-300 hover:shadow-md text-[15px]"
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

            {/* Step 3: Motivation & Network */}
            {currentStep === 3 && (
              <form onSubmit={handleSubmit}>
                {errors.submit && (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-xl mb-6">
                    <p className="text-sm text-red-800">{errors.submit}</p>
                  </div>
                )}
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center">
                    <Heart className="w-6 h-6 text-pink-600" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      Mentorship Interest
                    </h2>
                    <p className="text-sm text-gray-600">Step 3 of 3</p>
                  </div>
                </div>

                <div className="space-y-8">
                  {/* Motivation Section */}
                  <div>
                    <div>
                      <label htmlFor="motivation" className="block text-sm font-semibold text-gray-700 mb-2">
                        Why are you interested in mentoring? <span className="text-red-600">*</span>
                      </label>
                      <textarea
                        id="motivation"
                        rows={6}
                        value={motivation}
                        onChange={(e) => setMotivation(e.target.value)}
                        className={`w-full px-4 py-3 border-2 ${
                          errors.motivation ? 'border-red-500' : 'border-gray-200'
                        } rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent transition-all resize-none`}
                        placeholder="Share your motivation for becoming a mentor in the Bahujan Scholars program..."
                      />
                      <div className="flex items-center justify-between mt-1">
                        {errors.motivation ? (
                          <p className="text-sm text-red-600">{errors.motivation}</p>
                        ) : (
                          <p className="text-xs text-gray-500">Minimum 50 characters</p>
                        )}
                        <p className="text-xs text-gray-500">{motivation.length} characters</p>
                      </div>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="border-t border-gray-200"></div>

                  {/* Network Expansion Section */}
                  <div>
                    <div>
                      <label htmlFor="suggestedMentors" className="block text-sm font-semibold text-gray-700 mb-2">
                        Could you suggest 1-2 potential mentor names and their emails who can be part of our program?
                      </label>
                      <textarea
                        id="suggestedMentors"
                        rows={4}
                        value={suggestedMentors}
                        onChange={(e) => setSuggestedMentors(e.target.value)}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent transition-all resize-none"
                        placeholder="Example:&#10;Dr. Jane Smith - jane.smith@university.edu&#10;Prof. John Doe - john.doe@institute.org"
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        Help us expand our mentor network by suggesting colleagues who might be interested
                      </p>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="border-t border-gray-200"></div>

                  {/* Participation Consent */}
                  <div>
                    <h3 className="text-sm font-semibold text-gray-700 mb-3">Participation Consent <span className="text-red-600">*</span></h3>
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
                    className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold transition-all duration-300 hover:shadow-md text-[15px] disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    ← Back
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-8 py-4 bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white font-semibold rounded-xl shadow-lg transition-all hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                  >
                    {isSubmitting && <Loader2 className="w-5 h-5 animate-spin" />}
                    {isSubmitting ? 'Submitting...' : 'Submit Mentor Registration'}
                  </button>
                </div>

                {/* Review Notice */}
                <div className="text-center pt-3">
                  <p className="text-sm text-gray-600">
                    Mentor registrations are reviewed before activation.
                  </p>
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

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm text-gray-600">
            
            
            <a 
              href="mailto:bahujanscholars.org@gmail.com"
              className="hover:text-teal-600 transition-colors"
            >
              bahujanscholars.org@gmail.com
            </a>
          </div>
        </div>
      </footer>

      {/* Privacy Policy Modal */}
      <PrivacyPolicyModal isOpen={showPrivacyModal} onClose={() => setShowPrivacyModal(false)} />
    </PublicLayout>
  );
}