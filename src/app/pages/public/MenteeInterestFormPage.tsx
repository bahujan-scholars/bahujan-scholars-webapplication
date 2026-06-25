import { PublicLayout } from '@/app/components/PublicLayout';
import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Users, GraduationCap, MapPin, Mail, Phone, ArrowRight, Check, Info, Loader2, Eye, EyeOff, ChevronDown } from 'lucide-react';
import { PrivacyPolicyModal } from '@/app/components/PrivacyPolicyModal';
import { useAuth } from '@/app/contexts/AuthContext';
import { COUNTRIES, PROFESSIONS, ACADEMIC_DISCIPLINES, COUNTRY_CODES } from '@/app/data/dropdownData';
import { checkSignupEmailAvailability } from '@/app/utils/emailAvailability';

type HighestDegree = 'high-school' | 'bachelor' | 'master' | 'mphil' | 'phd';
type MentorInterest = 'yes' | 'no' | 'maybe';

export default function MenteeInterestFormPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCheckingEmail, setIsCheckingEmail] = useState(false);
  const [emailStatus, setEmailStatus] = useState<'idle' | 'checking' | 'available' | 'taken' | 'error'>('idle');
  const [showIntroMore, setShowIntroMore] = useState(false);
  
  // Personal Information
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('');
  const [email, setEmail] = useState('');
  const [cellPhone, setCellPhone] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  
  // Email validation
  const emailCheckTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  
  // Education
  const [highestDegree, setHighestDegree] = useState<HighestDegree | ''>('');
  const [discipline, setDiscipline] = useState('');
  
  // Get available disciplines based on highest degree
  const availableDisciplines = highestDegree ? ACADEMIC_DISCIPLINES[highestDegree] || [] : [];
  
  const [institutionOfDegree, setInstitutionOfDegree] = useState('');
  const [currentlyPursuing, setCurrentlyPursuing] = useState<'yes' | 'no' | ''>('');
  const [pursuingDegreeName, setPursuingDegreeName] = useState('');
  const [pursuingInstitution, setPursuingInstitution] = useState('');
  
  // Professional (Optional)
  const [currentPosition, setCurrentPosition] = useState('');
  const [professionalInstitution, setProfessionalInstitution] = useState('');
  const [areaOfExpertise, setAreaOfExpertise] = useState('');
  
  // Questions
  const [academicAspirations, setAcademicAspirations] = useState('');
  const [supportNeeded, setSupportNeeded] = useState('');
  const [socialEngagement, setSocialEngagement] = useState('');
  
  // Mentorship Interest
  const [mentorInterest, setMentorInterest] = useState<MentorInterest | ''>('');
  
  // Consent
  const [acceptedPrivacy, setAcceptedPrivacy] = useState(false);
  const [confirmationName, setConfirmationName] = useState('');
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const navigate = useNavigate();
  const { signup } = useAuth();

  // Debounced email check on email change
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
        setErrors(prev => {
          const newErrors = { ...prev };
          delete newErrors.email;
          return newErrors;
        });
      } else {
        setEmailStatus(result.reason === 'taken' ? 'taken' : 'error');
        setErrors(prev => ({ ...prev, email: result.message }));
      }
    }, 700);

    return () => {
      isActive = false;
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
    
    if (!city.trim()) {
      newErrors.city = 'City is required';
    }
    
    if (!country.trim()) {
      newErrors.country = 'Country is required';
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
    
    if (!highestDegree) {
      newErrors.highestDegree = 'Please select your highest degree';
    }
    
    if (!discipline.trim()) {
      newErrors.discipline = 'Discipline/Subject is required';
    }
    
    if (!institutionOfDegree.trim()) {
      newErrors.institutionOfDegree = 'Institution is required';
    }
    
    if (!currentlyPursuing) {
      newErrors.currentlyPursuing = 'Please indicate if you are currently pursuing a degree';
    }
    
    if (currentlyPursuing === 'yes') {
      if (!pursuingDegreeName.trim()) {
        newErrors.pursuingDegreeName = 'Degree name is required';
      }
      if (!pursuingInstitution.trim()) {
        newErrors.pursuingInstitution = 'Institution name is required';
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep3 = () => {
    // Professional information is optional, so always valid
    setErrors({});
    return true;
  };

  const validateStep4 = () => {
    const newErrors: Record<string, string> = {};
    
    if (!academicAspirations.trim()) {
      newErrors.academicAspirations = 'Academic aspirations are required';
    } else if (academicAspirations.trim().split(/\s+/).length > 50) {
      newErrors.academicAspirations = 'Please limit to 50 words';
    }
    
    if (!supportNeeded.trim()) {
      newErrors.supportNeeded = 'Please describe the type of support needed';
    } else if (supportNeeded.trim().split(/\s+/).length > 100) {
      newErrors.supportNeeded = 'Please limit to 100 words';
    }
    
    if (!mentorInterest) {
      newErrors.mentorInterest = 'Please indicate your interest in becoming a mentor';
    }
    
    if (!acceptedPrivacy) {
      newErrors.privacy = 'You must accept the Privacy Policy';
    }
    
    if (!confirmationName.trim()) {
      newErrors.confirmationName = 'Please confirm with your full name';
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
    } else if (currentStep === 3) {
      isValid = validateStep3();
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

    if (!validateStep4()) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setIsSubmitting(true);
    setErrors({});
    try {
      await signup(email, password, 'mentee', {
        firstName,
        lastName,
        name: `${firstName} ${lastName}`.trim(),
        educationLevel: highestDegree,
        discipline,
        areaOfStudy: discipline,
        institution: institutionOfDegree,
        careerGoals: academicAspirations,
        mentorshipNeeds: supportNeeded,
        motivation: supportNeeded,
        location: `${city}, ${country}`,
        phone: cellPhone ? `${countryCode} ${cellPhone}` : '',
        documents: [],
      });
      navigate(`/confirm-email-sent?email=${encodeURIComponent(email)}&role=mentee`);
    } catch (error: any) {
      setErrors({ submit: error?.message || 'Failed to submit mentee interest form. Please try again.' });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const getWordCount = (text: string) => {
    return text.trim().split(/\s+/).filter(word => word.length > 0).length;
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
            <GraduationCap className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold text-white mb-3">
            Mentee Interest Form
          </h1>
          <div className="max-w-4xl mx-auto space-y-3">
            <div>
              <p className={`text-xs text-teal-100 leading-relaxed ${showIntroMore ? '' : 'line-clamp-2'}`}>
                Thank you for your interest in participating in Bahujan Scholars. We only mentor young scholars for graduate programs (i.e., Master's and PhD) in India and abroad. The information provided in this form will be used to contact you regarding the Bahujan Scholars One-on-One Mentorship Program. Our goal is to first learn more about your personal, educational, and professional background to better understand your specific needs. This is not a mentee application form. 
              </p>
              {showIntroMore && (
                <>
                  <p className="mt-3 text-xs text-teal-100">
                    Please review the <Link to="/about#logic-model" className="text-amber-300 hover:text-amber-200 underline font-semibold">Logic Model</Link> to gain an overview of our One-on-One mentoring process. For more information about the mentoring program, please visit <Link to="/faq" className="text-amber-300 hover:text-amber-200 underline font-semibold">FAQs</Link>.
                  </p>
                  <p className="mt-3 text-xs text-teal-100">
                    If you have any questions or comments, please write to us <Link to="/contact" className="text-amber-300 hover:text-amber-200 underline font-semibold">@Contact us</Link>.
                  </p>
                </>
              )}
              <button
                type="button"
                onClick={() => setShowIntroMore((prev) => !prev)}
                className="mt-1 text-xs font-semibold text-amber-300 hover:text-amber-200 underline"
              >
                {showIntroMore ? 'Read less' : 'Read more'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Progress Indicator */}
      <section className="bg-white border-b border-gray-200 py-6">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Step 1 */}
            <div className="flex items-center gap-2 flex-1">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                currentStep === 1 ? 'bg-purple-600 text-white' : 
                currentStep > 1 ? 'bg-green-100 text-green-600' : 
                'bg-gray-200 text-gray-500'
              }`}>
                {currentStep > 1 ? <Check className="w-5 h-5" /> : '1'}
              </div>
              <div className="hidden lg:block">
                <div className={`text-xs font-semibold ${
                  currentStep === 1 ? 'text-gray-900' : 'text-gray-600'
                }`}>
                  Personal
                </div>
              </div>
            </div>
            
            <div className={`flex-1 h-1 mx-1 ${currentStep > 1 ? 'bg-purple-600' : 'bg-gray-300'}`}></div>
            
            {/* Step 2 */}
            <div className="flex items-center gap-2 flex-1">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                currentStep === 2 ? 'bg-purple-600 text-white' : 
                currentStep > 2 ? 'bg-green-100 text-green-600' : 
                'bg-gray-200 text-gray-500'
              }`}>
                {currentStep > 2 ? <Check className="w-5 h-5" /> : '2'}
              </div>
              <div className="hidden lg:block">
                <div className={`text-xs font-semibold ${
                  currentStep === 2 ? 'text-gray-900' : 'text-gray-600'
                }`}>
                  Education
                </div>
              </div>
            </div>
            
            <div className={`flex-1 h-1 mx-1 ${currentStep > 2 ? 'bg-purple-600' : 'bg-gray-300'}`}></div>
            
            {/* Step 3 */}
            <div className="flex items-center gap-2 flex-1">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                currentStep === 3 ? 'bg-purple-600 text-white' : 
                currentStep > 3 ? 'bg-green-100 text-green-600' : 
                'bg-gray-200 text-gray-500'
              }`}>
                {currentStep > 3 ? <Check className="w-5 h-5" /> : '3'}
              </div>
              <div className="hidden lg:block">
                <div className={`text-xs font-semibold ${
                  currentStep === 3 ? 'text-gray-900' : 'text-gray-600'
                }`}>
                  Professional
                </div>
              </div>
            </div>
            
            <div className={`flex-1 h-1 mx-1 ${currentStep > 3 ? 'bg-purple-600' : 'bg-gray-300'}`}></div>
            
            {/* Step 4 */}
            <div className="flex items-center gap-2 flex-1">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                currentStep === 4 ? 'bg-purple-600 text-white' : 'bg-gray-200 text-gray-500'
              }`}>
                4
              </div>
              <div className="hidden lg:block">
                <div className={`text-xs font-semibold ${
                  currentStep === 4 ? 'text-gray-900' : 'text-gray-600'
                }`}>
                  Other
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
                    <Users className="w-6 h-6 text-blue-900" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      Personal Information
                    </h2>
                    <p className="text-sm text-gray-600">Step 1 of 4</p>
                  </div>
                </div>

                {/* Error Message */}
                {errors.submit && (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-xl mb-6">
                    <p className="text-sm text-red-800">{errors.submit}</p>
                  </div>
                )}

                <div className="space-y-6">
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
                        } rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all`}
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
                        } rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all`}
                        placeholder="Last name"
                      />
                      {errors.lastName && (
                        <p className="mt-1 text-sm text-red-600">{errors.lastName}</p>
                      )}
                    </div>
                  </div>

                  {/* City & Country */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="city" className="block text-sm font-semibold text-gray-700 mb-2">
                        City <span className="text-red-600">*</span>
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
                          } rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all`}
                          placeholder="Your city"
                        />
                      </div>
                      {errors.city && (
                        <p className="mt-1 text-sm text-red-600">{errors.city}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="country" className="block text-sm font-semibold text-gray-700 mb-2">
                        Country <span className="text-red-600">*</span>
                      </label>
                      <select
                        id="country"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className={`w-full px-4 py-3 border-2 ${
                          errors.country ? 'border-red-500' : 'border-gray-200'
                        } rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all`}
                      >
                        <option value="">Select your country</option>
                        {COUNTRIES.map((countryName) => (
                          <option key={countryName} value={countryName}>
                            {countryName}
                          </option>
                        ))}
                      </select>
                      {errors.country && (
                        <p className="mt-1 text-sm text-red-600">{errors.country}</p>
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
                          setEmailStatus('idle');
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
                        } rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all`}
                        placeholder="your@email.com"
                      />
                      {isCheckingEmail && (
                        <div className="absolute right-3 top-1/2 -translate-y-1/2">
                          <div className="w-5 h-5 border-2 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
                        </div>
                      )}
                    </div>
                    {errors.email && (
                      <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                    )}
                    {isCheckingEmail && (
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
                        } rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all`}
                        placeholder="Enter a strong password (min 8 characters)"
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

                  {/* Cell Phone (Optional) */}
                  <div>
                    <label htmlFor="cellPhone" className="block text-sm font-semibold text-gray-700 mb-2">
                      Cell Phone <span className="text-gray-400 text-xs">(optional)</span>
                    </label>
                    <div className="flex">
                      <div className="relative">
                        <select
                          aria-label="Cell phone country code"
                          title="Cell phone country code"
                          value={countryCode}
                          onChange={(e) => setCountryCode(e.target.value)}
                          className="absolute left-3 top-1/2 -translate-y-1/2 w-20 h-8 bg-gray-100 border-r border-gray-300 rounded-l-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-600"
                        >
                          {COUNTRY_CODES.map((cc) => (
                            <option key={cc.code} value={cc.code}>
                              {cc.code}
                            </option>
                          ))}
                        </select>
                      </div>
                      <input
                        id="cellPhone"
                        type="tel"
                        value={cellPhone}
                        onChange={(e) => setCellPhone(e.target.value)}
                        className="flex-1 pl-24 pr-4 py-3 border-2 border-gray-200 rounded-r-xl focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all"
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
                    disabled={isCheckingEmail || emailStatus !== 'available'}
                    className="px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-semibold rounded-xl shadow-lg transition-all hover:shadow-xl flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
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
                  <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center">
                    <GraduationCap className="w-6 h-6 text-teal-600" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      Education
                    </h2>
                    <p className="text-sm text-gray-600">Step 2 of 4</p>
                  </div>
                </div>

                <div className="space-y-8">
                  {/* Education Section */}
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Education</h3>
                    
                    <div className="space-y-5">
                      {/* Highest Degree Attained */}
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-3">
                          Name of Highest Degree attained: <span className="text-red-600">*</span>
                        </label>
                        <div className="space-y-2">
                          <label className={`flex items-center p-3 border-2 rounded-lg cursor-pointer transition-all ${
                            highestDegree === 'high-school' ? 'border-purple-600 bg-purple-50' : 'border-gray-200 hover:border-gray-300'
                          }`}>
                            <input
                              type="radio"
                              name="highestDegree"
                              value="high-school"
                              checked={highestDegree === 'high-school'}
                              onChange={(e) => setHighestDegree(e.target.value as HighestDegree)}
                              className="w-4 h-4 text-purple-600 border-gray-300 focus:ring-purple-600"
                            />
                            <span className="ml-3 text-sm text-gray-900">High School</span>
                          </label>

                          <label className={`flex items-center p-3 border-2 rounded-lg cursor-pointer transition-all ${
                            highestDegree === 'bachelor' ? 'border-purple-600 bg-purple-50' : 'border-gray-200 hover:border-gray-300'
                          }`}>
                            <input
                              type="radio"
                              name="highestDegree"
                              value="bachelor"
                              checked={highestDegree === 'bachelor'}
                              onChange={(e) => setHighestDegree(e.target.value as HighestDegree)}
                              className="w-4 h-4 text-purple-600 border-gray-300 focus:ring-purple-600"
                            />
                            <span className="ml-3 text-sm text-gray-900">Bachelor</span>
                          </label>

                          <label className={`flex items-center p-3 border-2 rounded-lg cursor-pointer transition-all ${
                            highestDegree === 'master' ? 'border-purple-600 bg-purple-50' : 'border-gray-200 hover:border-gray-300'
                          }`}>
                            <input
                              type="radio"
                              name="highestDegree"
                              value="master"
                              checked={highestDegree === 'master'}
                              onChange={(e) => setHighestDegree(e.target.value as HighestDegree)}
                              className="w-4 h-4 text-purple-600 border-gray-300 focus:ring-purple-600"
                            />
                            <span className="ml-3 text-sm text-gray-900">Master's</span>
                          </label>

                          <label className={`flex items-center p-3 border-2 rounded-lg cursor-pointer transition-all ${
                            highestDegree === 'mphil' ? 'border-purple-600 bg-purple-50' : 'border-gray-200 hover:border-gray-300'
                          }`}>
                            <input
                              type="radio"
                              name="highestDegree"
                              value="mphil"
                              checked={highestDegree === 'mphil'}
                              onChange={(e) => setHighestDegree(e.target.value as HighestDegree)}
                              className="w-4 h-4 text-purple-600 border-gray-300 focus:ring-purple-600"
                            />
                            <span className="ml-3 text-gray-900">MPhil</span>
                          </label>

                          <label className={`flex items-center p-3 border-2 rounded-lg cursor-pointer transition-all ${
                            highestDegree === 'phd' ? 'border-purple-600 bg-purple-50' : 'border-gray-200 hover:border-gray-300'
                          }`}>
                            <input
                              type="radio"
                              name="highestDegree"
                              value="phd"
                              checked={highestDegree === 'phd'}
                              onChange={(e) => setHighestDegree(e.target.value as HighestDegree)}
                              className="w-4 h-4 text-purple-600 border-gray-300 focus:ring-purple-600"
                            />
                            <span className="ml-3 text-sm text-gray-900">PhD</span>
                          </label>
                        </div>
                        {errors.highestDegree && (
                          <p className="mt-2 text-sm text-red-600">{errors.highestDegree}</p>
                        )}
                      </div>

                      {/* Discipline / Subject */}
                      <div>
                        <label htmlFor="discipline" className="block text-sm font-semibold text-gray-700 mb-2">
                          Discipline/Subject: <span className="text-red-600">*</span>
                        </label>
                        <select
                          id="discipline"
                          value={discipline}
                          onChange={(e) => setDiscipline(e.target.value)}
                          className={`w-full px-4 py-3 border-2 ${
                            errors.discipline ? 'border-red-500' : 'border-gray-200'
                          } rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all`}
                        >
                          <option value="">Select your discipline/subject</option>
                          {availableDisciplines.map((disc) => (
                            <option key={disc} value={disc}>
                              {disc}
                            </option>
                          ))}
                        </select>
                        {errors.discipline && (
                          <p className="mt-1 text-sm text-red-600">{errors.discipline}</p>
                        )}
                      </div>

                      {/* Institution of Highest Degree */}
                      <div>
                        <label htmlFor="institutionOfDegree" className="block text-sm font-semibold text-gray-700 mb-2">
                          Name of Institution (of highest degree attained from): <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="institutionOfDegree"
                          type="text"
                          value={institutionOfDegree}
                          onChange={(e) => setInstitutionOfDegree(e.target.value)}
                          className={`w-full px-4 py-3 border-2 ${
                            errors.institutionOfDegree ? 'border-red-500' : 'border-gray-200'
                          } rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all`}
                          placeholder="University or college name"
                        />
                        {errors.institutionOfDegree && (
                          <p className="mt-1 text-sm text-red-600">{errors.institutionOfDegree}</p>
                        )}
                      </div>

                      {/* Currently Pursuing a Degree */}
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-3">
                          Are you pursuing a degree: <span className="text-red-600">*</span>
                        </label>
                        <div className="flex gap-4">
                          <label className={`flex-1 flex items-center justify-center p-4 border-2 rounded-xl cursor-pointer transition-all ${
                            currentlyPursuing === 'yes' ? 'border-purple-600 bg-purple-50' : 'border-gray-200 hover:border-gray-300'
                          }`}>
                            <input
                              type="radio"
                              name="currentlyPursuing"
                              value="yes"
                              checked={currentlyPursuing === 'yes'}
                              onChange={(e) => setCurrentlyPursuing(e.target.value as 'yes' | 'no')}
                              className="w-4 h-4 text-purple-600 border-gray-300 focus:ring-purple-600"
                            />
                            <span className="ml-3 font-semibold text-gray-900">Yes</span>
                          </label>

                          <label className={`flex-1 flex items-center justify-center p-4 border-2 rounded-xl cursor-pointer transition-all ${
                            currentlyPursuing === 'no' ? 'border-purple-600 bg-purple-50' : 'border-gray-200 hover:border-gray-300'
                          }`}>
                            <input
                              type="radio"
                              name="currentlyPursuing"
                              value="no"
                              checked={currentlyPursuing === 'no'}
                              onChange={(e) => setCurrentlyPursuing(e.target.value as 'yes' | 'no')}
                              className="w-4 h-4 text-purple-600 border-gray-300 focus:ring-purple-600"
                            />
                            <span className="ml-3 font-semibold text-gray-900">No</span>
                          </label>
                        </div>
                        {errors.currentlyPursuing && (
                          <p className="mt-2 text-sm text-red-600">{errors.currentlyPursuing}</p>
                        )}
                      </div>

                      {/* Conditional: If Currently Pursuing */}
                      {currentlyPursuing === 'yes' && (
                        <div className="space-y-4 bg-purple-50 p-6 rounded-xl border-2 border-purple-200">
                          <div>
                            <label htmlFor="pursuingDegreeName" className="block text-sm font-semibold text-gray-700 mb-2">
                              If yes, please name degree: <span className="text-red-600">*</span>
                            </label>
                            <input
                              id="pursuingDegreeName"
                              type="text"
                              value={pursuingDegreeName}
                              onChange={(e) => setPursuingDegreeName(e.target.value)}
                              className={`w-full px-4 py-3 border-2 ${
                                errors.pursuingDegreeName ? 'border-red-500' : 'border-gray-200'
                              } rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all bg-white`}
                              placeholder="e.g., Master of Science in Data Science"
                            />
                            {errors.pursuingDegreeName && (
                              <p className="mt-1 text-sm text-red-600">{errors.pursuingDegreeName}</p>
                            )}
                          </div>

                          <div>
                            <label htmlFor="pursuingInstitution" className="block text-sm font-semibold text-gray-700 mb-2">
                              Name of Institution (currently pursuing a degree): <span className="text-red-600">*</span>
                            </label>
                            <input
                              id="pursuingInstitution"
                              type="text"
                              value={pursuingInstitution}
                              onChange={(e) => setPursuingInstitution(e.target.value)}
                              className={`w-full px-4 py-3 border-2 ${
                                errors.pursuingInstitution ? 'border-red-500' : 'border-gray-200'
                              } rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all bg-white`}
                              placeholder="Current university or college"
                            />
                            {errors.pursuingInstitution && (
                              <p className="mt-1 text-sm text-red-600">{errors.pursuingInstitution}</p>
                            )}
                          </div>
                        </div>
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
                    className="px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-semibold rounded-xl shadow-lg transition-all hover:shadow-xl flex items-center gap-2"
                  >
                    Continue
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Professional Information */}
            {currentStep === 3 && (
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                    <Users className="w-6 h-6 text-amber-700" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      Professional Information <span className="text-gray-400 text-lg font-normal">(if applicable)</span>
                    </h2>
                    <p className="text-sm text-gray-600">Step 3 of 4</p>
                  </div>
                </div>

                <p className="text-sm text-gray-600 mb-6">
                  Complete this section if you are currently working or have professional experience
                </p>

                <div className="space-y-6">
                  {/* Current Position */}
                  <div>
                    <label htmlFor="currentPosition" className="block text-sm font-semibold text-gray-700 mb-2">
                      Name of Current Position:
                    </label>
                    <input
                      id="currentPosition"
                      type="text"
                      value={currentPosition}
                      onChange={(e) => setCurrentPosition(e.target.value)}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all"
                      placeholder="e.g., Research Assistant, Junior Analyst"
                    />
                  </div>

                  {/* Institution / Organization */}
                  <div>
                    <label htmlFor="professionalInstitution" className="block text-sm font-semibold text-gray-700 mb-2">
                      Name of Institution/organization:
                    </label>
                    <input
                      id="professionalInstitution"
                      type="text"
                      value={professionalInstitution}
                      onChange={(e) => setProfessionalInstitution(e.target.value)}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all"
                      placeholder="Your workplace or organization"
                    />
                  </div>

                  {/* Area of Expertise */}
                  <div>
                    <label htmlFor="areaOfExpertise" className="block text-sm font-semibold text-gray-700 mb-2">
                      Area of Expertise/Proficiency:
                    </label>
                    <select
                      id="areaOfExpertise"
                      value={areaOfExpertise}
                      onChange={(e) => setAreaOfExpertise(e.target.value)}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all"
                    >
                      <option value="">Select your area of expertise</option>
                      {PROFESSIONS.map((profession) => (
                        <option key={profession} value={profession}>
                          {profession}
                        </option>
                      ))}
                    </select>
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
                    className="px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-semibold rounded-xl shadow-lg transition-all hover:shadow-xl flex items-center gap-2"
                  >
                    Continue
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 4: Other */}
            {currentStep === 4 && (
              <form onSubmit={handleSubmit}>
                {errors.submit && (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-xl mb-6">
                    <p className="text-sm text-red-800">{errors.submit}</p>
                  </div>
                )}
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                    <Info className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      Other
                    </h2>
                    <p className="text-sm text-gray-600">Step 4 of 4</p>
                  </div>
                </div>

                <div className="space-y-8">

                  {/* Questions Section */}
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-6">Please respond to the following questions</h3>
                    
                    <div className="space-y-6">
                      {/* Question 1: Academic Goals */}
                      <div>
                        <label htmlFor="academicAspirations" className="block text-sm font-semibold text-gray-700 mb-2">
                          1. What are your future academic goals and aspirations? <span className="text-red-600">*</span>
                        </label>
                        <p className="text-xs text-gray-500 mb-2">(Maximum 50 words)</p>
                        <textarea
                          id="academicAspirations"
                          rows={4}
                          value={academicAspirations}
                          onChange={(e) => setAcademicAspirations(e.target.value)}
                          className={`w-full px-4 py-3 border-2 ${
                            errors.academicAspirations ? 'border-red-500' : 'border-gray-200'
                          } rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all resize-none`}
                          placeholder="Describe your academic goals and aspirations..."
                        />
                        <div className="flex justify-between items-center mt-1">
                          {errors.academicAspirations ? (
                            <p className="text-sm text-red-600">{errors.academicAspirations}</p>
                          ) : (
                            <div></div>
                          )}
                          <p className={`text-xs ${
                            getWordCount(academicAspirations) > 50 ? 'text-red-600' : 'text-gray-500'
                          }`}>
                            {getWordCount(academicAspirations)} / 50 words
                          </p>
                        </div>
                      </div>

                      {/* Question 2: Support Needed */}
                      <div>
                        <label htmlFor="supportNeeded" className="block text-sm font-semibold text-gray-700 mb-2">
                          2. Please be specific about the support and guidance you are seeking from a mentor, listing no more than five key areas or topics. <span className="text-red-600">*</span>
                        </label>
                        <p className="text-xs text-gray-500 mb-2">(Maximum 100 words)</p>
                        <textarea
                          id="supportNeeded"
                          rows={6}
                          value={supportNeeded}
                          onChange={(e) => setSupportNeeded(e.target.value)}
                          className={`w-full px-4 py-3 border-2 ${
                            errors.supportNeeded ? 'border-red-500' : 'border-gray-200'
                          } rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all resize-none`}
                          placeholder="List the areas where you need mentorship support (e.g., application guidance, research proposal, funding opportunities)..."
                        />
                        <div className="flex justify-between items-center mt-1">
                          {errors.supportNeeded ? (
                            <p className="text-sm text-red-600">{errors.supportNeeded}</p>
                          ) : (
                            <div></div>
                          )}
                          <p className={`text-xs ${
                            getWordCount(supportNeeded) > 100 ? 'text-red-600' : 'text-gray-500'
                          }`}>
                            {getWordCount(supportNeeded)} / 100 words
                          </p>
                        </div>
                      </div>

                      {/* Question 3: Social / Civic Engagement */}
                      <div>
                        <label htmlFor="socialEngagement" className="block text-sm font-semibold text-gray-700 mb-2">
                          3. In what social activities or civic engagement are you currently involved?
                        </label>
                        <textarea
                          id="socialEngagement"
                          rows={4}
                          value={socialEngagement}
                          onChange={(e) => setSocialEngagement(e.target.value)}
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all resize-none"
                          placeholder="Describe your involvement in social or civic activities, community work, or volunteer experiences..."
                        />
                      </div>

                      {/* Question 4: Mentor Interest */}
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-3">
                          4. Do you want to be a mentor for a young mentee? <span className="text-red-600">*</span>
                        </label>
                        <div className="space-y-3">
                          <label className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all ${
                            mentorInterest === 'yes' ? 'border-purple-600 bg-purple-50' : 'border-gray-200 hover:border-gray-300'
                          }`}>
                            <input
                              type="radio"
                              name="mentorInterest"
                              value="yes"
                              checked={mentorInterest === 'yes'}
                              onChange={(e) => setMentorInterest(e.target.value as MentorInterest)}
                              className="w-4 h-4 text-purple-600 border-gray-300 focus:ring-purple-600"
                            />
                            <span className="ml-3 text-gray-900">Yes</span>
                          </label>

                          <label className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all ${
                            mentorInterest === 'no' ? 'border-purple-600 bg-purple-50' : 'border-gray-200 hover:border-gray-300'
                          }`}>
                            <input
                              type="radio"
                              name="mentorInterest"
                              value="no"
                              checked={mentorInterest === 'no'}
                              onChange={(e) => setMentorInterest(e.target.value as MentorInterest)}
                              className="w-4 h-4 text-purple-600 border-gray-300 focus:ring-purple-600"
                            />
                            <span className="ml-3 text-gray-900">No</span>
                          </label>

                          <label className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all ${
                            mentorInterest === 'maybe' ? 'border-purple-600 bg-purple-50' : 'border-gray-200 hover:border-gray-300'
                          }`}>
                            <input
                              type="radio"
                              name="mentorInterest"
                              value="maybe"
                              checked={mentorInterest === 'maybe'}
                              onChange={(e) => setMentorInterest(e.target.value as MentorInterest)}
                              className="w-4 h-4 text-purple-600 border-gray-300 focus:ring-purple-600"
                            />
                            <span className="ml-3 text-gray-900">May be</span>
                          </label>
                        </div>
                        {errors.mentorInterest && (
                          <p className="mt-2 text-sm text-red-600">{errors.mentorInterest}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Important Note */}
                  <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6">
                    <p className="text-sm text-gray-700 leading-relaxed">
                      Please note that this is not an application for a specific mentorship program. By submitting your information, you are joining our notification list. We will contact you as soon as a new mentorship program is announced so that you may apply. Our programs are uniquely tailored to individual academic needs and specific disciplines to ensure high-quality mentorship.
                    </p>
                  </div>

                  {/* Divider */}
                  <div className="border-t border-gray-200"></div>

                  {/* Participation Consent */}
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Participation Consent:</h3>
                    
                    <div className="space-y-4">
                      {/* Privacy Policy */}
                      <div>
                        <label className="flex items-start gap-3">
                          <input
                            type="checkbox"
                            checked={acceptedPrivacy}
                            onChange={(e) => setAcceptedPrivacy(e.target.checked)}
                            className="mt-1 w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-600"
                          />
                          <span className="text-sm text-gray-700">
                            I agree to the{' '}
                            <button
                              type="button"
                              onClick={() => setShowPrivacyModal(true)}
                              className="text-purple-600 font-semibold hover:underline"
                            >
                              Privacy Policy
                            </button>
                            <span className="text-red-600">. *</span>
                          </span>
                        </label>
                        {errors.privacy && (
                          <p className="mt-1 text-sm text-red-600 ml-7">{errors.privacy}</p>
                        )}
                      </div>

                      {/* Confirmation Statement */}
                      <div>
                        <label htmlFor="confirmationName" className="block text-sm font-semibold text-gray-700 mb-2">
                          Confirmation statement with full name <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="confirmationName"
                          type="text"
                          value={confirmationName}
                          onChange={(e) => setConfirmationName(e.target.value)}
                          className={`w-full px-4 py-3 border-2 ${
                            errors.confirmationName ? 'border-red-500' : 'border-gray-200'
                          } rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all`}
                          placeholder="Type your full name to confirm"
                        />
                        {errors.confirmationName && (
                          <p className="mt-1 text-sm text-red-600">{errors.confirmationName}</p>
                        )}
                        <p className="mt-2 text-xs text-gray-500">
                          By typing your full name, you confirm that all the information provided is accurate and truthful.
                        </p>
                      </div>
                    </div>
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
                    disabled={isSubmitting || isCheckingEmail || emailStatus !== 'available'}
                    className="px-8 py-4 bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white font-semibold rounded-xl shadow-lg transition-all hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                  >
                    {isSubmitting && <Loader2 className="w-5 h-5 animate-spin" />}
                    {isSubmitting ? 'Submitting...' : 'Submit Interest Form'}
                  </button>
                </div>

                {/* Note */}
                
              </form>
            )}

          </div>
        </div>
      </section>
      {/* Privacy Policy Modal */}
      <PrivacyPolicyModal isOpen={showPrivacyModal} onClose={() => setShowPrivacyModal(false)} />

      {/* Coming Soon Overlay */}
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/70 backdrop-blur-sm pointer-events-auto">
        <div className="bg-white rounded-2xl shadow-2xl p-10 max-w-sm w-full mx-4 text-center">
          <div className="text-5xl mb-4">🚀</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Coming Soon</h2>
          <p className="text-gray-600 text-sm mb-6">The mentee interest form is currently under development. Please check back soon!</p>
          <a href="/" className="inline-flex items-center justify-center px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg transition-colors text-sm">Go to Home</a>
        </div>
      </div>
    </PublicLayout>
  );
}