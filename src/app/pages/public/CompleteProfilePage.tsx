import { PublicLayout } from '@/app/components/PublicLayout';
import { useAuth } from '@/app/contexts/AuthContext';
import { adminAPI } from '@/app/utils/api';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Loader2, Save } from 'lucide-react';

type Role = 'mentor' | 'mentee' | 'member' | 'admin';

function profileRecord(value: any): Record<string, any> {
  if (Array.isArray(value)) return value[0] || {};
  if (value && typeof value === 'object') return value;
  return {};
}

export default function CompleteProfilePage() {
  const { user, updateProfile } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('');
  const [acceptedPrivacy, setAcceptedPrivacy] = useState(false);

  // Mentor fields
  const [mentorEducationLevel, setMentorEducationLevel] = useState('');
  const [mentorSubjectOfDegree, setMentorSubjectOfDegree] = useState('');
  const [mentorInstitution, setMentorInstitution] = useState('');
  const [mentorOccupation, setMentorOccupation] = useState('');
  const [hasInternationalExperience, setHasInternationalExperience] = useState('');
  const [internationalExperienceDetails, setInternationalExperienceDetails] = useState('');
  const [mentorMotivation, setMentorMotivation] = useState('');
  const [suggestedMentors, setSuggestedMentors] = useState('');
  const [mentorAvailability, setMentorAvailability] = useState('');

  // Mentee fields
  const [menteeEducationLevel, setMenteeEducationLevel] = useState('');
  const [discipline, setDiscipline] = useState('');
  const [menteeInstitution, setMenteeInstitution] = useState('');
  const [currentlyPursuing, setCurrentlyPursuing] = useState('');
  const [pursuingDegreeName, setPursuingDegreeName] = useState('');
  const [pursuingInstitution, setPursuingInstitution] = useState('');
  const [currentPosition, setCurrentPosition] = useState('');
  const [professionalInstitution, setProfessionalInstitution] = useState('');
  const [areaOfExpertise, setAreaOfExpertise] = useState('');
  const [academicAspirations, setAcademicAspirations] = useState('');
  const [supportNeeded, setSupportNeeded] = useState('');
  const [socialEngagement, setSocialEngagement] = useState('');
  const [mentorInterest, setMentorInterest] = useState('');
  const [confirmationName, setConfirmationName] = useState('');

  // Member fields
  const [memberEducationLevel, setMemberEducationLevel] = useState('');
  const [institutionName, setInstitutionName] = useState('');
  const [subjectArea, setSubjectArea] = useState('');
  const [currentStatus, setCurrentStatus] = useState('');
  const [otherStatusText, setOtherStatusText] = useState('');
  const [studentDegreeProgram, setStudentDegreeProgram] = useState('');
  const [studentCollege, setStudentCollege] = useState('');
  const [facultyPosition, setFacultyPosition] = useState('');
  const [facultyDiscipline, setFacultyDiscipline] = useState('');
  const [facultyCollege, setFacultyCollege] = useState('');
  const [professionalPosition, setProfessionalPosition] = useState('');
  const [professionalArea, setProfessionalArea] = useState('');
  const [associatedInstitution, setAssociatedInstitution] = useState('');
  const [researchArea, setResearchArea] = useState('');
  const [memberMentorInterest, setMemberMentorInterest] = useState('');

  const role = (user?.role || 'member') as Role;

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (user.profileComplete) {
      if (user.role === 'admin') navigate('/admin');
      else if (user.role === 'mentor') navigate('/mentor-dashboard');
      else if (user.role === 'mentee') navigate('/dashboard');
      else navigate('/member-home');
      return;
    }

    const load = async () => {
      setLoading(true);
      setError('');
      try {
        const resp = await adminAPI.getAllUsers();
        if (!resp?.success || !Array.isArray(resp.users)) {
          throw new Error(resp?.error || 'Failed to load profile data');
        }

        const current = resp.users.find((u: any) => u.id === user.id);
        if (!current) throw new Error('Current user not found');

        const mentor = profileRecord(current.mentor_profiles);
        const mentee = profileRecord(current.mentee_profiles);
        const member = profileRecord(current.member_profiles);

        setFirstName(current.first_name || '');
        setLastName(current.last_name || '');

        setPhone(mentor.phone || mentee.phone || member.mobile || '');
        setCountryCode(mentor.country_code || mentee.country_code || member.country_code || '+91');
        setCity(mentee.city || member.city || '');
        setCountry(mentor.country || mentee.country || member.country || '');
        setAcceptedPrivacy(Boolean(mentor.consent_accepted || mentee.consent_accepted || member.consent_accepted));

        setMentorEducationLevel(mentor.education_level || '');
        setMentorSubjectOfDegree(mentor.subject_of_degree || '');
        setMentorInstitution(mentor.institution || '');
        setMentorOccupation(mentor.occupation || '');
        setHasInternationalExperience(mentor.has_international_experience || '');
        setInternationalExperienceDetails(mentor.international_experience_details || '');
        setMentorMotivation(mentor.motivation || '');
        setSuggestedMentors(mentor.suggested_mentors || '');
        setMentorAvailability(mentor.availability || '');

        setMenteeEducationLevel(mentee.education_level || '');
        setDiscipline(mentee.discipline || '');
        setMenteeInstitution(mentee.institution || '');
        setCurrentlyPursuing(mentee.currently_pursuing || '');
        setPursuingDegreeName(mentee.pursuing_degree_name || '');
        setPursuingInstitution(mentee.pursuing_institution || '');
        setCurrentPosition(mentee.current_position || '');
        setProfessionalInstitution(mentee.professional_institution || '');
        setAreaOfExpertise(mentee.area_of_expertise || '');
        setAcademicAspirations(mentee.career_goals || '');
        setSupportNeeded(mentee.mentorship_needs || '');
        setSocialEngagement(mentee.social_engagement || '');
        setMentorInterest(mentee.mentor_interest || '');
        setConfirmationName(mentee.confirmation_name || '');

        setMemberEducationLevel(member.education_level || '');
        setInstitutionName(member.institution_name || '');
        setSubjectArea(member.subject_area || '');
        setCurrentStatus(member.current_status || '');
        setOtherStatusText(member.other_status_text || '');
        setStudentDegreeProgram(member.student_degree_program || '');
        setStudentCollege(member.student_college || '');
        setFacultyPosition(member.faculty_position || '');
        setFacultyDiscipline(member.faculty_discipline || '');
        setFacultyCollege(member.faculty_college || '');
        setProfessionalPosition(member.professional_position || '');
        setProfessionalArea(member.professional_area || '');
        setAssociatedInstitution(member.associated_institution || '');
        setResearchArea(member.research_area || '');
        setMemberMentorInterest(member.mentor_interest || '');
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load profile');
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [navigate, user]);

  const title = useMemo(() => {
    if (role === 'mentor') return 'Complete Mentor Profile';
    if (role === 'mentee') return 'Complete Scholar Profile';
    return 'Complete Member Profile';
  }, [role]);

  const wordCount = (value: string) => {
    const trimmed = value.trim();
    if (!trimmed) return 0;
    return trimmed.split(/\s+/).length;
  };

  const inputClass = (field: string) =>
    `w-full px-3 py-2 border rounded-lg ${fieldErrors[field] ? 'border-red-400' : 'border-gray-300'}`;

  const inlineInputClass = (field: string) =>
    `px-3 py-2 border rounded-lg ${fieldErrors[field] ? 'border-red-400' : 'border-gray-300'}`;

  const clearFieldError = (field: string) => {
    if (!fieldErrors[field]) return;
    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    const trimmedFirstName = firstName.trim();
    const trimmedLastName = lastName.trim();
    const nextFieldErrors: Record<string, string> = {};

    if (!trimmedFirstName) nextFieldErrors.firstName = 'First name is required';
    if (!trimmedLastName) nextFieldErrors.lastName = 'Last name is required';
    if (!acceptedPrivacy) nextFieldErrors.acceptedPrivacy = 'You must accept the privacy policy';

    if (role === 'mentor') {
      if (!mentorEducationLevel.trim()) nextFieldErrors.mentorEducationLevel = 'Education level is required';
      if (!mentorSubjectOfDegree.trim()) nextFieldErrors.mentorSubjectOfDegree = 'Subject of highest degree is required';
      if (!hasInternationalExperience.trim()) nextFieldErrors.hasInternationalExperience = 'Please indicate international academic experience';
      if (hasInternationalExperience === 'yes' && !internationalExperienceDetails.trim()) {
        nextFieldErrors.internationalExperienceDetails = 'International experience details are required';
      }
      if (!mentorOccupation.trim()) nextFieldErrors.mentorOccupation = 'Occupation is required';
      if (!mentorInstitution.trim()) nextFieldErrors.mentorInstitution = 'Institution is required';
      if (!mentorMotivation.trim()) nextFieldErrors.mentorMotivation = 'Motivation is required';
      if (mentorMotivation.trim() && mentorMotivation.trim().length < 50) {
        nextFieldErrors.mentorMotivation = 'Motivation must be at least 50 characters';
      }
    } else if (role === 'mentee') {
      if (!city.trim()) nextFieldErrors.city = 'City is required';
      if (!country.trim()) nextFieldErrors.country = 'Country is required';
      if (!menteeEducationLevel.trim()) nextFieldErrors.menteeEducationLevel = 'Education level is required';
      if (!discipline.trim()) nextFieldErrors.discipline = 'Discipline/subject is required';
      if (!menteeInstitution.trim()) nextFieldErrors.menteeInstitution = 'Institution is required';
      if (!currentlyPursuing.trim()) nextFieldErrors.currentlyPursuing = 'Please indicate if you are currently pursuing a degree';
      if (currentlyPursuing === 'yes' && !pursuingDegreeName.trim()) nextFieldErrors.pursuingDegreeName = 'Pursuing degree name is required';
      if (currentlyPursuing === 'yes' && !pursuingInstitution.trim()) nextFieldErrors.pursuingInstitution = 'Pursuing institution is required';
      if (!academicAspirations.trim()) nextFieldErrors.academicAspirations = 'Academic aspirations are required';
      if (wordCount(academicAspirations) > 50) nextFieldErrors.academicAspirations = 'Academic aspirations must be 50 words or fewer';
      if (!supportNeeded.trim()) nextFieldErrors.supportNeeded = 'Support needed is required';
      if (wordCount(supportNeeded) > 100) nextFieldErrors.supportNeeded = 'Support needed must be 100 words or fewer';
      if (!mentorInterest.trim()) nextFieldErrors.mentorInterest = 'Please indicate your mentor interest';
      if (!confirmationName.trim()) nextFieldErrors.confirmationName = 'Confirmation name is required';
    } else if (role === 'member') {
      if (!memberEducationLevel.trim()) nextFieldErrors.memberEducationLevel = 'Education level is required';
      if (!institutionName.trim()) nextFieldErrors.institutionName = 'Institution name is required';
      if (!subjectArea.trim()) nextFieldErrors.subjectArea = 'Subject area is required';
      if (!currentStatus.trim()) nextFieldErrors.currentStatus = 'Current status is required';
      if (currentStatus === 'other' && !otherStatusText.trim()) nextFieldErrors.otherStatusText = 'Please specify your status';
      if (currentStatus === 'student' && !studentDegreeProgram.trim()) nextFieldErrors.studentDegreeProgram = 'Student degree program is required';
      if (currentStatus === 'student' && !studentCollege.trim()) nextFieldErrors.studentCollege = 'Student college/university is required';
      if (currentStatus === 'faculty' && !facultyPosition.trim()) nextFieldErrors.facultyPosition = 'Faculty position is required';
      if (currentStatus === 'faculty' && !facultyDiscipline.trim()) nextFieldErrors.facultyDiscipline = 'Faculty discipline is required';
      if (currentStatus === 'faculty' && !facultyCollege.trim()) nextFieldErrors.facultyCollege = 'Faculty college/university is required';
      if (currentStatus === 'professional' && !professionalPosition.trim()) nextFieldErrors.professionalPosition = 'Professional position is required';
      if (currentStatus === 'professional' && !professionalArea.trim()) nextFieldErrors.professionalArea = 'Professional area is required';
      if (!associatedInstitution.trim()) nextFieldErrors.associatedInstitution = 'Associated institution/organization is required';
      if (!city.trim()) nextFieldErrors.city = 'City is required';
      if (!country.trim()) nextFieldErrors.country = 'Country is required';
    }

    if (Object.keys(nextFieldErrors).length > 0) {
      setFieldErrors(nextFieldErrors);
      setError(Object.values(nextFieldErrors)[0]);
      return;
    }

    setFieldErrors({});
    setSaving(true);
    setError('');

    try {
      const userPayload: Record<string, unknown> = {
        first_name: trimmedFirstName,
        last_name: trimmedLastName,
        name: `${trimmedFirstName} ${trimmedLastName}`.trim(),
        profile_complete: true,
      };

      let profilePayload: Record<string, unknown> = {};

      if (role === 'mentor') {
        profilePayload = {
          education_level: mentorEducationLevel,
          subject_of_degree: mentorSubjectOfDegree,
          institution: mentorInstitution,
          occupation: mentorOccupation,
          has_international_experience: hasInternationalExperience,
          international_experience_details: internationalExperienceDetails,
          motivation: mentorMotivation,
          suggested_mentors: suggestedMentors,
          availability: mentorAvailability,
          phone: phone,
          country_code: countryCode,
          country,
          location: city,
          consent_accepted: true,
        };
      } else if (role === 'mentee') {
        profilePayload = {
          education_level: menteeEducationLevel,
          discipline,
          area_of_study: discipline,
          institution: menteeInstitution,
          currently_pursuing: currentlyPursuing,
          pursuing_degree_name: pursuingDegreeName,
          pursuing_institution: pursuingInstitution,
          current_position: currentPosition,
          professional_institution: professionalInstitution,
          area_of_expertise: areaOfExpertise,
          career_goals: academicAspirations,
          mentorship_needs: supportNeeded,
          social_engagement: socialEngagement,
          mentor_interest: mentorInterest,
          confirmation_name: confirmationName || `${firstName.trim()} ${lastName.trim()}`.trim(),
          city,
          country,
          country_code: countryCode,
          phone,
          consent_accepted: true,
        };
      } else {
        profilePayload = {
          education_level: memberEducationLevel,
          institution_name: institutionName,
          subject_area: subjectArea,
          current_status: currentStatus,
          other_status_text: otherStatusText,
          student_degree_program: studentDegreeProgram,
          student_college: studentCollege,
          faculty_position: facultyPosition,
          faculty_discipline: facultyDiscipline,
          faculty_college: facultyCollege,
          professional_position: professionalPosition,
          professional_area: professionalArea,
          associated_institution: associatedInstitution,
          research_area: researchArea,
          city,
          country,
          country_code: countryCode,
          mobile: phone,
          mentor_interest: memberMentorInterest,
          consent_accepted: true,
        };
      }

      const resp = await adminAPI.updateUserFull(user.id, {
        user: userPayload,
        profile: profilePayload,
      });

      if (!resp?.success) {
        throw new Error(resp?.error || 'Failed to save profile');
      }

      updateProfile({
        name: `${firstName.trim()} ${lastName.trim()}`.trim(),
        profileComplete: true,
      });

      if (role === 'mentor') navigate('/mentor-dashboard');
      else if (role === 'mentee') navigate('/dashboard');
      else navigate('/member-home');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <PublicLayout>
        <div className="min-h-[60vh] flex items-center justify-center">
          <div className="flex items-center gap-2 text-gray-700">
            <Loader2 className="w-5 h-5 animate-spin" />
            Loading profile setup...
          </div>
        </div>
      </PublicLayout>
    );
  }

  return (
    <PublicLayout>
      <section className="py-12 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">{title}</h1>
            <p className="text-gray-600 mb-6">
              Please complete your role-specific signup details before continuing.
            </p>

            {error && (
              <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">First name</label>
                  <input
                    value={firstName}
                    onChange={(e) => {
                      setFirstName(e.target.value);
                      clearFieldError('firstName');
                    }}
                    className={inputClass('firstName')}
                    required
                  />
                  {fieldErrors.firstName && <p className="mt-1 text-sm text-red-600">{fieldErrors.firstName}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Last name</label>
                  <input
                    value={lastName}
                    onChange={(e) => {
                      setLastName(e.target.value);
                      clearFieldError('lastName');
                    }}
                    className={inputClass('lastName')}
                    required
                  />
                  {fieldErrors.lastName && <p className="mt-1 text-sm text-red-600">{fieldErrors.lastName}</p>}
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Country code</label>
                  <input
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                  <input
                    value={city}
                    onChange={(e) => {
                      setCity(e.target.value);
                      clearFieldError('city');
                    }}
                    className={inputClass('city')}
                  />
                  {fieldErrors.city && <p className="mt-1 text-sm text-red-600">{fieldErrors.city}</p>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
                <input
                  value={country}
                  onChange={(e) => {
                    setCountry(e.target.value);
                    clearFieldError('country');
                  }}
                  className={inputClass('country')}
                />
                {fieldErrors.country && <p className="mt-1 text-sm text-red-600">{fieldErrors.country}</p>}
              </div>

              {role === 'mentor' && (
                <div className="space-y-4">
                  <h2 className="text-lg font-semibold text-gray-900">Mentor Details</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <input value={mentorEducationLevel} onChange={(e) => { setMentorEducationLevel(e.target.value); clearFieldError('mentorEducationLevel'); }} placeholder="Education level" className={inlineInputClass('mentorEducationLevel')} required />
                      {fieldErrors.mentorEducationLevel && <p className="mt-1 text-sm text-red-600">{fieldErrors.mentorEducationLevel}</p>}
                    </div>
                    <div>
                      <input value={mentorSubjectOfDegree} onChange={(e) => { setMentorSubjectOfDegree(e.target.value); clearFieldError('mentorSubjectOfDegree'); }} placeholder="Subject of highest degree" className={inlineInputClass('mentorSubjectOfDegree')} required />
                      {fieldErrors.mentorSubjectOfDegree && <p className="mt-1 text-sm text-red-600">{fieldErrors.mentorSubjectOfDegree}</p>}
                    </div>
                    <div>
                      <input value={mentorInstitution} onChange={(e) => { setMentorInstitution(e.target.value); clearFieldError('mentorInstitution'); }} placeholder="Institution" className={inlineInputClass('mentorInstitution')} required />
                      {fieldErrors.mentorInstitution && <p className="mt-1 text-sm text-red-600">{fieldErrors.mentorInstitution}</p>}
                    </div>
                    <div>
                      <input value={mentorOccupation} onChange={(e) => { setMentorOccupation(e.target.value); clearFieldError('mentorOccupation'); }} placeholder="Occupation" className={inlineInputClass('mentorOccupation')} required />
                      {fieldErrors.mentorOccupation && <p className="mt-1 text-sm text-red-600">{fieldErrors.mentorOccupation}</p>}
                    </div>
                  </div>
                  <select value={hasInternationalExperience} onChange={(e) => { setHasInternationalExperience(e.target.value); clearFieldError('hasInternationalExperience'); clearFieldError('internationalExperienceDetails'); }} className={inputClass('hasInternationalExperience')}>
                    <option value="">International experience?</option>
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                  </select>
                  {fieldErrors.hasInternationalExperience && <p className="mt-1 text-sm text-red-600">{fieldErrors.hasInternationalExperience}</p>}
                  {hasInternationalExperience === 'yes' && (
                    <div>
                      <textarea value={internationalExperienceDetails} onChange={(e) => { setInternationalExperienceDetails(e.target.value); clearFieldError('internationalExperienceDetails'); }} placeholder="International experience details" className={inputClass('internationalExperienceDetails')} rows={3} />
                      {fieldErrors.internationalExperienceDetails && <p className="mt-1 text-sm text-red-600">{fieldErrors.internationalExperienceDetails}</p>}
                    </div>
                  )}
                  <div>
                    <textarea value={mentorMotivation} onChange={(e) => { setMentorMotivation(e.target.value); clearFieldError('mentorMotivation'); }} placeholder="Why do you want to mentor?" className={inputClass('mentorMotivation')} rows={3} required />
                    {fieldErrors.mentorMotivation && <p className="mt-1 text-sm text-red-600">{fieldErrors.mentorMotivation}</p>}
                  </div>
                  <textarea value={suggestedMentors} onChange={(e) => setSuggestedMentors(e.target.value)} placeholder="Suggested mentors (optional)" className="w-full px-3 py-2 border border-gray-300 rounded-lg" rows={2} />
                  <textarea value={mentorAvailability} onChange={(e) => setMentorAvailability(e.target.value)} placeholder="Availability" className="w-full px-3 py-2 border border-gray-300 rounded-lg" rows={2} />
                </div>
              )}

              {role === 'mentee' && (
                <div className="space-y-4">
                  <h2 className="text-lg font-semibold text-gray-900">Scholar Details</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <input value={menteeEducationLevel} onChange={(e) => { setMenteeEducationLevel(e.target.value); clearFieldError('menteeEducationLevel'); }} placeholder="Education level" className={inlineInputClass('menteeEducationLevel')} required />
                      {fieldErrors.menteeEducationLevel && <p className="mt-1 text-sm text-red-600">{fieldErrors.menteeEducationLevel}</p>}
                    </div>
                    <div>
                      <input value={discipline} onChange={(e) => { setDiscipline(e.target.value); clearFieldError('discipline'); }} placeholder="Discipline/area of study" className={inlineInputClass('discipline')} required />
                      {fieldErrors.discipline && <p className="mt-1 text-sm text-red-600">{fieldErrors.discipline}</p>}
                    </div>
                    <div>
                      <input value={menteeInstitution} onChange={(e) => { setMenteeInstitution(e.target.value); clearFieldError('menteeInstitution'); }} placeholder="Institution" className={inlineInputClass('menteeInstitution')} required />
                      {fieldErrors.menteeInstitution && <p className="mt-1 text-sm text-red-600">{fieldErrors.menteeInstitution}</p>}
                    </div>
                    <div>
                      <select value={currentlyPursuing} onChange={(e) => { setCurrentlyPursuing(e.target.value); clearFieldError('currentlyPursuing'); clearFieldError('pursuingDegreeName'); clearFieldError('pursuingInstitution'); }} className={inlineInputClass('currentlyPursuing')}>
                        <option value="">Currently pursuing a degree?</option>
                        <option value="yes">Yes</option>
                        <option value="no">No</option>
                      </select>
                      {fieldErrors.currentlyPursuing && <p className="mt-1 text-sm text-red-600">{fieldErrors.currentlyPursuing}</p>}
                    </div>
                  </div>
                  {currentlyPursuing === 'yes' && (
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <input value={pursuingDegreeName} onChange={(e) => { setPursuingDegreeName(e.target.value); clearFieldError('pursuingDegreeName'); }} placeholder="Degree name" className={inlineInputClass('pursuingDegreeName')} />
                        {fieldErrors.pursuingDegreeName && <p className="mt-1 text-sm text-red-600">{fieldErrors.pursuingDegreeName}</p>}
                      </div>
                      <div>
                        <input value={pursuingInstitution} onChange={(e) => { setPursuingInstitution(e.target.value); clearFieldError('pursuingInstitution'); }} placeholder="Pursuing institution" className={inlineInputClass('pursuingInstitution')} />
                        {fieldErrors.pursuingInstitution && <p className="mt-1 text-sm text-red-600">{fieldErrors.pursuingInstitution}</p>}
                      </div>
                    </div>
                  )}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <input value={currentPosition} onChange={(e) => setCurrentPosition(e.target.value)} placeholder="Current position (optional)" className="px-3 py-2 border border-gray-300 rounded-lg" />
                    <input value={professionalInstitution} onChange={(e) => setProfessionalInstitution(e.target.value)} placeholder="Professional institution (optional)" className="px-3 py-2 border border-gray-300 rounded-lg" />
                  </div>
                  <input value={areaOfExpertise} onChange={(e) => setAreaOfExpertise(e.target.value)} placeholder="Area of expertise (optional)" className="w-full px-3 py-2 border border-gray-300 rounded-lg" />
                  <div>
                    <textarea value={academicAspirations} onChange={(e) => { setAcademicAspirations(e.target.value); clearFieldError('academicAspirations'); }} placeholder="Academic aspirations" className={inputClass('academicAspirations')} rows={3} required />
                    {fieldErrors.academicAspirations && <p className="mt-1 text-sm text-red-600">{fieldErrors.academicAspirations}</p>}
                  </div>
                  <div>
                    <textarea value={supportNeeded} onChange={(e) => { setSupportNeeded(e.target.value); clearFieldError('supportNeeded'); }} placeholder="Support needed from mentor" className={inputClass('supportNeeded')} rows={3} required />
                    {fieldErrors.supportNeeded && <p className="mt-1 text-sm text-red-600">{fieldErrors.supportNeeded}</p>}
                  </div>
                  <textarea value={socialEngagement} onChange={(e) => setSocialEngagement(e.target.value)} placeholder="Social engagement (optional)" className="w-full px-3 py-2 border border-gray-300 rounded-lg" rows={2} />
                  <select value={mentorInterest} onChange={(e) => { setMentorInterest(e.target.value); clearFieldError('mentorInterest'); }} className={inputClass('mentorInterest')}>
                    <option value="">Interested in becoming a mentor later?</option>
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                    <option value="maybe">Maybe</option>
                  </select>
                  {fieldErrors.mentorInterest && <p className="mt-1 text-sm text-red-600">{fieldErrors.mentorInterest}</p>}
                  <div>
                    <input value={confirmationName} onChange={(e) => { setConfirmationName(e.target.value); clearFieldError('confirmationName'); }} placeholder="Type your full name for confirmation" className={inputClass('confirmationName')} required />
                    {fieldErrors.confirmationName && <p className="mt-1 text-sm text-red-600">{fieldErrors.confirmationName}</p>}
                  </div>
                </div>
              )}

              {role === 'member' && (
                <div className="space-y-4">
                  <h2 className="text-lg font-semibold text-gray-900">Member Details</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <input value={memberEducationLevel} onChange={(e) => { setMemberEducationLevel(e.target.value); clearFieldError('memberEducationLevel'); }} placeholder="Education level" className={inlineInputClass('memberEducationLevel')} required />
                      {fieldErrors.memberEducationLevel && <p className="mt-1 text-sm text-red-600">{fieldErrors.memberEducationLevel}</p>}
                    </div>
                    <div>
                      <input value={institutionName} onChange={(e) => { setInstitutionName(e.target.value); clearFieldError('institutionName'); }} placeholder="Institution name" className={inlineInputClass('institutionName')} required />
                      {fieldErrors.institutionName && <p className="mt-1 text-sm text-red-600">{fieldErrors.institutionName}</p>}
                    </div>
                    <div>
                      <input value={subjectArea} onChange={(e) => { setSubjectArea(e.target.value); clearFieldError('subjectArea'); }} placeholder="Subject area" className={inlineInputClass('subjectArea')} required />
                      {fieldErrors.subjectArea && <p className="mt-1 text-sm text-red-600">{fieldErrors.subjectArea}</p>}
                    </div>
                    <div>
                      <select value={currentStatus} onChange={(e) => { setCurrentStatus(e.target.value); clearFieldError('currentStatus'); clearFieldError('otherStatusText'); clearFieldError('studentDegreeProgram'); clearFieldError('studentCollege'); clearFieldError('facultyPosition'); clearFieldError('facultyDiscipline'); clearFieldError('facultyCollege'); clearFieldError('professionalPosition'); clearFieldError('professionalArea'); }} className={inlineInputClass('currentStatus')} required>
                        <option value="">Current status</option>
                        <option value="student">Student</option>
                        <option value="faculty">Faculty</option>
                        <option value="professional">Professional</option>
                        <option value="other">Other</option>
                      </select>
                      {fieldErrors.currentStatus && <p className="mt-1 text-sm text-red-600">{fieldErrors.currentStatus}</p>}
                    </div>
                  </div>
                  {currentStatus === 'other' && (
                    <div>
                      <input value={otherStatusText} onChange={(e) => { setOtherStatusText(e.target.value); clearFieldError('otherStatusText'); }} placeholder="Specify other status" className={inputClass('otherStatusText')} />
                      {fieldErrors.otherStatusText && <p className="mt-1 text-sm text-red-600">{fieldErrors.otherStatusText}</p>}
                    </div>
                  )}
                  {currentStatus === 'student' && (
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <input value={studentDegreeProgram} onChange={(e) => { setStudentDegreeProgram(e.target.value); clearFieldError('studentDegreeProgram'); }} placeholder="Degree program" className={inlineInputClass('studentDegreeProgram')} />
                        {fieldErrors.studentDegreeProgram && <p className="mt-1 text-sm text-red-600">{fieldErrors.studentDegreeProgram}</p>}
                      </div>
                      <div>
                        <input value={studentCollege} onChange={(e) => { setStudentCollege(e.target.value); clearFieldError('studentCollege'); }} placeholder="College/University" className={inlineInputClass('studentCollege')} />
                        {fieldErrors.studentCollege && <p className="mt-1 text-sm text-red-600">{fieldErrors.studentCollege}</p>}
                      </div>
                    </div>
                  )}
                  {currentStatus === 'faculty' && (
                    <div className="grid sm:grid-cols-3 gap-4">
                      <div>
                        <input value={facultyPosition} onChange={(e) => { setFacultyPosition(e.target.value); clearFieldError('facultyPosition'); }} placeholder="Faculty position" className={inlineInputClass('facultyPosition')} />
                        {fieldErrors.facultyPosition && <p className="mt-1 text-sm text-red-600">{fieldErrors.facultyPosition}</p>}
                      </div>
                      <div>
                        <input value={facultyDiscipline} onChange={(e) => { setFacultyDiscipline(e.target.value); clearFieldError('facultyDiscipline'); }} placeholder="Faculty discipline" className={inlineInputClass('facultyDiscipline')} />
                        {fieldErrors.facultyDiscipline && <p className="mt-1 text-sm text-red-600">{fieldErrors.facultyDiscipline}</p>}
                      </div>
                      <div>
                        <input value={facultyCollege} onChange={(e) => { setFacultyCollege(e.target.value); clearFieldError('facultyCollege'); }} placeholder="Faculty college" className={inlineInputClass('facultyCollege')} />
                        {fieldErrors.facultyCollege && <p className="mt-1 text-sm text-red-600">{fieldErrors.facultyCollege}</p>}
                      </div>
                    </div>
                  )}
                  {currentStatus === 'professional' && (
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <input value={professionalPosition} onChange={(e) => { setProfessionalPosition(e.target.value); clearFieldError('professionalPosition'); }} placeholder="Professional position" className={inlineInputClass('professionalPosition')} />
                        {fieldErrors.professionalPosition && <p className="mt-1 text-sm text-red-600">{fieldErrors.professionalPosition}</p>}
                      </div>
                      <div>
                        <input value={professionalArea} onChange={(e) => { setProfessionalArea(e.target.value); clearFieldError('professionalArea'); }} placeholder="Professional area" className={inlineInputClass('professionalArea')} />
                        {fieldErrors.professionalArea && <p className="mt-1 text-sm text-red-600">{fieldErrors.professionalArea}</p>}
                      </div>
                    </div>
                  )}
                  <div>
                    <input value={associatedInstitution} onChange={(e) => { setAssociatedInstitution(e.target.value); clearFieldError('associatedInstitution'); }} placeholder="Associated institution" className={inputClass('associatedInstitution')} />
                    {fieldErrors.associatedInstitution && <p className="mt-1 text-sm text-red-600">{fieldErrors.associatedInstitution}</p>}
                  </div>
                  <input value={researchArea} onChange={(e) => setResearchArea(e.target.value)} placeholder="Research area / interests" className="w-full px-3 py-2 border border-gray-300 rounded-lg" />
                  <select value={memberMentorInterest} onChange={(e) => setMemberMentorInterest(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg">
                    <option value="">Interested in mentoring?</option>
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                    <option value="maybe">Maybe</option>
                  </select>
                </div>
              )}

              <label className="flex items-start gap-2 text-sm text-gray-700">
                <input
                  type="checkbox"
                  checked={acceptedPrivacy}
                  onChange={(e) => {
                    setAcceptedPrivacy(e.target.checked);
                    clearFieldError('acceptedPrivacy');
                  }}
                  className="mt-1"
                />
                <span>I confirm that the provided details are accurate and I accept the privacy policy.</span>
              </label>
              {fieldErrors.acceptedPrivacy && <p className="-mt-4 text-sm text-red-600">{fieldErrors.acceptedPrivacy}</p>}

              <button
                type="submit"
                disabled={saving}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-lg disabled:opacity-70"
              >
                {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                {saving ? 'Saving...' : 'Save And Continue'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
