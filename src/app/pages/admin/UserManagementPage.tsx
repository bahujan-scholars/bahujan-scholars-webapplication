import { AdminLayout } from '@/app/components/AdminLayout';
import { useEffect, useMemo, useState } from 'react';
import { adminAPI } from '@/app/utils/api';
import { ACADEMIC_DISCIPLINES, PROFESSIONS } from '@/app/data/dropdownData';
import { toast } from 'sonner';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { utils as XLSXUtils, writeFile as xlsxWriteFile } from 'xlsx';
import {
  Users,
  Search,
  Filter,
  CheckCircle,
  XCircle,
  Edit,
  Trash2,
  Mail,
  MapPin,
  Briefcase,
  Clock,
  ChevronDown,
  Eye,
  Download,
  UserPlus
} from 'lucide-react';

type UserRole = 'admin' | 'mentor' | 'mentee' | 'member';
type UserStatus = 'active' | 'pending' | 'rejected' | 'inactive';
type JoinedDateFilter = 'all' | 'today' | '7d' | '30d' | 'year';
type ExportFormat = 'csv' | 'xls' | 'xlsx' | 'pdf' | 'json';

interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  location?: string;
  organization?: string;
  phone?: string;
  joinedDate: string;
  lastActive?: string;
  raw: any;
  sheet: Record<string, string>;
}

interface SignupDetailField {
  key: string;
  label: string;
}

interface EditableField {
  key: string;
  label: string;
  multiline?: boolean;
  selectOptions?: string[];
}

const EDUCATION_LEVEL_OPTIONS = ['high-school', 'bachelor', 'master', 'mphil', 'phd'];
const YES_NO_OPTIONS = ['yes', 'no'];
const MENTOR_INTEREST_OPTIONS = ['yes', 'no', 'maybe'];
const MEMBER_CURRENT_STATUS_OPTIONS = ['student', 'faculty', 'professional', 'other'];
const FACULTY_POSITION_OPTIONS = PROFESSIONS.filter(
  (profession) => profession.includes('Professor') || profession.includes('Lecturer') || profession.includes('Academic')
);
const PROFESSIONAL_POSITION_OPTIONS = PROFESSIONS.filter(
  (profession) => !profession.includes('Professor') && !profession.includes('Lecturer') && !profession.includes('Academic') && !profession.includes('Student')
);
const ALL_DISCIPLINE_OPTIONS = Array.from(
  new Set(Object.values(ACADEMIC_DISCIPLINES).flat())
).sort((a, b) => a.localeCompare(b));

const USER_SHEET_COLUMNS = [
  { key: 'id', label: 'User ID' },
  { key: 'email', label: 'Email' },
  { key: 'name', label: 'Full Name' },
  { key: 'first_name', label: 'First Name' },
  { key: 'last_name', label: 'Last Name' },
  { key: 'role', label: 'Role' },
  { key: 'signup_phone', label: 'Signup Phone' },
  { key: 'signup_location', label: 'Signup Location' },
  { key: 'signup_institution', label: 'Signup Institution' },
  { key: 'signup_education', label: 'Signup Education' },
  { key: 'status', label: 'Status' },
  { key: 'is_active', label: 'Is Active' },
  { key: 'email_verified', label: 'Email Verified' },
  { key: 'profile_complete', label: 'Profile Complete' },
  { key: 'has_one_on_one_mentorship', label: '1:1 Mentorship' },
  { key: 'has_enrolled_courses', label: 'Enrolled Courses' },
  { key: 'is_group_mentoring_enrolled', label: 'Group Mentoring' },
  { key: 'mentee_application_status', label: 'Mentee App Status' },
  { key: 'mentor_application_status', label: 'Mentor App Status' },
  { key: 'mentor_assigned', label: 'Mentor Assigned' },
  { key: 'created_at', label: 'Created At' },
  { key: 'last_login', label: 'Last Login' },
  { key: 'mentor_education_level', label: 'Mentor Education Level' },
  { key: 'mentor_subject_of_degree', label: 'Mentor Subject Of Degree' },
  { key: 'mentor_institution', label: 'Mentor Institution' },
  { key: 'mentor_occupation', label: 'Mentor Occupation' },
  { key: 'mentor_has_international_experience', label: 'Mentor International Experience' },
  { key: 'mentor_international_experience_details', label: 'Mentor Intl Experience Details' },
  { key: 'mentor_previous_mentoring', label: 'Mentor Previous Mentoring' },
  { key: 'mentor_experience_years', label: 'Mentor Experience Years' },
  { key: 'mentor_motivation', label: 'Mentor Motivation' },
  { key: 'mentor_suggested_mentors', label: 'Mentor Suggested Mentors' },
  { key: 'mentor_availability', label: 'Mentor Availability' },
  { key: 'mentor_location', label: 'Mentor Location' },
  { key: 'mentor_phone', label: 'Mentor Phone' },
  { key: 'mentor_country', label: 'Mentor Country' },
  { key: 'mentor_consent_accepted', label: 'Mentor Consent Accepted' },
  { key: 'mentor_cv_url', label: 'Mentor CV URL' },
  { key: 'mentor_application_date', label: 'Mentor Application Date' },
  { key: 'mentor_approved_date', label: 'Mentor Approved Date' },
  { key: 'mentor_rejected_date', label: 'Mentor Rejected Date' },
  { key: 'mentor_rejection_reason', label: 'Mentor Rejection Reason' },
  { key: 'mentee_education_level', label: 'Mentee Education Level' },
  { key: 'mentee_discipline', label: 'Mentee Discipline' },
  { key: 'mentee_area_of_study', label: 'Mentee Area Of Study' },
  { key: 'mentee_institution', label: 'Mentee Institution' },
  { key: 'mentee_career_goals', label: 'Mentee Career Goals' },
  { key: 'mentee_mentorship_needs', label: 'Mentee Mentorship Needs' },
  { key: 'mentee_motivation', label: 'Mentee Motivation' },
  { key: 'mentee_location', label: 'Mentee Location' },
  { key: 'mentee_phone', label: 'Mentee Phone' },
  { key: 'mentee_city', label: 'Mentee City' },
  { key: 'mentee_country', label: 'Mentee Country' },
  { key: 'mentee_current_position', label: 'Mentee Current Position' },
  { key: 'mentee_professional_institution', label: 'Mentee Professional Institution' },
  { key: 'mentee_area_of_expertise', label: 'Mentee Area Of Expertise' },
  { key: 'mentee_confirmation_name', label: 'Mentee Confirmation Name' },
  { key: 'mentee_consent_accepted', label: 'Mentee Consent Accepted' },
  { key: 'mentee_social_engagement', label: 'Mentee Social Engagement' },
  { key: 'mentee_currently_pursuing', label: 'Mentee Currently Pursuing' },
  { key: 'mentee_pursuing_degree_name', label: 'Mentee Pursuing Degree Name' },
  { key: 'mentee_pursuing_institution', label: 'Mentee Pursuing Institution' },
  { key: 'mentee_mentor_interest', label: 'Mentee Mentor Interest' },
  { key: 'mentee_cv_url', label: 'Mentee CV URL' },
  { key: 'mentee_documents', label: 'Mentee Documents' },
  { key: 'mentee_application_date', label: 'Mentee Application Date' },
  { key: 'mentee_approved_date', label: 'Mentee Approved Date' },
  { key: 'mentee_rejected_date', label: 'Mentee Rejected Date' },
  { key: 'mentee_rejection_reason', label: 'Mentee Rejection Reason' },
  { key: 'member_education_level', label: 'Member Education Level' },
  { key: 'member_institution_name', label: 'Member Institution Name' },
  { key: 'member_subject_area', label: 'Member Subject Area' },
  { key: 'member_current_status', label: 'Member Current Status' },
  { key: 'member_other_status_text', label: 'Member Other Status Text' },
  { key: 'member_student_degree_program', label: 'Member Student Degree Program' },
  { key: 'member_student_college', label: 'Member Student College' },
  { key: 'member_faculty_position', label: 'Member Faculty Position' },
  { key: 'member_faculty_discipline', label: 'Member Faculty Discipline' },
  { key: 'member_faculty_college', label: 'Member Faculty College' },
  { key: 'member_professional_position', label: 'Member Professional Position' },
  { key: 'member_professional_area', label: 'Member Professional Area' },
  { key: 'member_associated_institution', label: 'Member Associated Institution' },
  { key: 'member_research_area', label: 'Member Research Area' },
  { key: 'member_city', label: 'Member City' },
  { key: 'member_country', label: 'Member Country' },
  { key: 'member_mobile', label: 'Member Mobile' },
  { key: 'member_consent_accepted', label: 'Member Consent Accepted' },
  { key: 'member_mentor_interest', label: 'Member Mentor Interest' },
  { key: 'member_application_date', label: 'Member Application Date' },
  { key: 'member_approved_date', label: 'Member Approved Date' },
  { key: 'member_rejected_date', label: 'Member Rejected Date' },
  { key: 'member_rejection_reason', label: 'Member Rejection Reason' },
];

const USER_TABLE_COLUMNS = [
  { key: 'id', label: 'User ID' },
  { key: 'name', label: 'Full Name' },
  { key: 'email', label: 'Email' },
  { key: 'role', label: 'Role' },
  { key: 'signup_phone', label: 'Phone' },
  { key: 'signup_location', label: 'Location' },
  { key: 'signup_institution', label: 'Institution' },
  { key: 'signup_education', label: 'Education' },
  { key: 'created_at', label: 'Joined At' },
];

const COMMON_SIGNUP_DETAIL_FIELDS: SignupDetailField[] = [
  { key: 'name', label: 'Full Name' },
  { key: 'email', label: 'Email' },
  { key: 'signup_phone', label: 'Phone' },
  { key: 'signup_location', label: 'Location' },
  { key: 'signup_institution', label: 'Institution' },
  { key: 'signup_education', label: 'Education' },
];

const ROLE_SIGNUP_DETAIL_FIELDS: Record<UserRole, SignupDetailField[]> = {
  admin: [],
  mentor: [
    { key: 'mentor_subject_of_degree', label: 'Subject Of Degree' },
    { key: 'mentor_occupation', label: 'Occupation' },
    { key: 'mentor_has_international_experience', label: 'International Experience' },
    { key: 'mentor_international_experience_details', label: 'International Experience Details' },
    { key: 'mentor_previous_mentoring', label: 'Previous Mentoring' },
    { key: 'mentor_experience_years', label: 'Experience Years' },
    { key: 'mentor_motivation', label: 'Motivation' },
    { key: 'mentor_suggested_mentors', label: 'Suggested Mentors' },
    { key: 'mentor_availability', label: 'Availability' },
    { key: 'mentor_consent_accepted', label: 'Consent Accepted' },
    { key: 'mentor_cv_url', label: 'CV URL' },
  ],
  mentee: [
    { key: 'mentee_discipline', label: 'Discipline' },
    { key: 'mentee_area_of_study', label: 'Area Of Study' },
    { key: 'mentee_career_goals', label: 'Career Goals' },
    { key: 'mentee_mentorship_needs', label: 'Mentorship Needs' },
    { key: 'mentee_motivation', label: 'Motivation' },
    { key: 'mentee_current_position', label: 'Current Position' },
    { key: 'mentee_professional_institution', label: 'Professional Institution' },
    { key: 'mentee_area_of_expertise', label: 'Area Of Expertise' },
    { key: 'mentee_social_engagement', label: 'Social Engagement' },
    { key: 'mentee_currently_pursuing', label: 'Currently Pursuing' },
    { key: 'mentee_pursuing_degree_name', label: 'Pursuing Degree Name' },
    { key: 'mentee_pursuing_institution', label: 'Pursuing Institution' },
    { key: 'mentee_mentor_interest', label: 'Mentor Interest' },
    { key: 'mentee_confirmation_name', label: 'Confirmation Name' },
    { key: 'mentee_consent_accepted', label: 'Consent Accepted' },
    { key: 'mentee_cv_url', label: 'CV URL' },
    { key: 'mentee_documents', label: 'Documents' },
  ],
  member: [
    { key: 'member_institution_name', label: 'Institution Name' },
    { key: 'member_subject_area', label: 'Subject Area' },
    { key: 'member_current_status', label: 'Current Status' },
    { key: 'member_other_status_text', label: 'Other Status Text' },
    { key: 'member_student_degree_program', label: 'Student Degree Program' },
    { key: 'member_student_college', label: 'Student College' },
    { key: 'member_faculty_position', label: 'Faculty Position' },
    { key: 'member_faculty_discipline', label: 'Faculty Discipline' },
    { key: 'member_faculty_college', label: 'Faculty College' },
    { key: 'member_professional_position', label: 'Professional Position' },
    { key: 'member_professional_area', label: 'Professional Area' },
    { key: 'member_associated_institution', label: 'Associated Institution' },
    { key: 'member_research_area', label: 'Research Area' },
    { key: 'member_consent_accepted', label: 'Consent Accepted' },
    { key: 'member_mentor_interest', label: 'Mentor Interest' },
  ],
};

const COMMON_EDITABLE_FIELDS: EditableField[] = [
  { key: 'signup_phone', label: 'Phone' },
  { key: 'signup_location', label: 'Location' },
  { key: 'signup_institution', label: 'Institution' },
  { key: 'signup_education', label: 'Education', selectOptions: EDUCATION_LEVEL_OPTIONS },
];

const ROLE_EDITABLE_FIELDS: Record<UserRole, EditableField[]> = {
  admin: [],
  mentor: [
    { key: 'mentor_subject_of_degree', label: 'Subject Of Degree', selectOptions: ALL_DISCIPLINE_OPTIONS },
    { key: 'mentor_occupation', label: 'Occupation', selectOptions: PROFESSIONS },
    { key: 'mentor_has_international_experience', label: 'International Experience', selectOptions: YES_NO_OPTIONS },
    { key: 'mentor_international_experience_details', label: 'International Experience Details', multiline: true },
    { key: 'mentor_previous_mentoring', label: 'Previous Mentoring', multiline: true },
    { key: 'mentor_experience_years', label: 'Experience Years' },
    { key: 'mentor_motivation', label: 'Motivation', multiline: true },
    { key: 'mentor_suggested_mentors', label: 'Suggested Mentors', multiline: true },
    { key: 'mentor_availability', label: 'Availability' },
    { key: 'mentor_cv_url', label: 'CV URL' },
  ],
  mentee: [
    { key: 'mentee_discipline', label: 'Discipline', selectOptions: ALL_DISCIPLINE_OPTIONS },
    { key: 'mentee_area_of_study', label: 'Area Of Study', selectOptions: ALL_DISCIPLINE_OPTIONS },
    { key: 'mentee_career_goals', label: 'Career Goals', multiline: true },
    { key: 'mentee_mentorship_needs', label: 'Mentorship Needs', multiline: true },
    { key: 'mentee_motivation', label: 'Motivation', multiline: true },
    { key: 'mentee_current_position', label: 'Current Position' },
    { key: 'mentee_professional_institution', label: 'Professional Institution' },
    { key: 'mentee_area_of_expertise', label: 'Area Of Expertise', selectOptions: PROFESSIONS },
    { key: 'mentee_social_engagement', label: 'Social Engagement', multiline: true },
    { key: 'mentee_currently_pursuing', label: 'Currently Pursuing', selectOptions: YES_NO_OPTIONS },
    { key: 'mentee_pursuing_degree_name', label: 'Pursuing Degree Name' },
    { key: 'mentee_pursuing_institution', label: 'Pursuing Institution' },
    { key: 'mentee_mentor_interest', label: 'Mentor Interest', selectOptions: MENTOR_INTEREST_OPTIONS },
    { key: 'mentee_confirmation_name', label: 'Confirmation Name' },
    { key: 'mentee_cv_url', label: 'CV URL' },
    { key: 'mentee_documents', label: 'Documents (JSON array / URLs)', multiline: true },
  ],
  member: [
    { key: 'member_institution_name', label: 'Institution Name' },
    { key: 'member_subject_area', label: 'Subject Area', selectOptions: ALL_DISCIPLINE_OPTIONS },
    { key: 'member_current_status', label: 'Current Status', selectOptions: MEMBER_CURRENT_STATUS_OPTIONS },
    { key: 'member_other_status_text', label: 'Other Status Text' },
    { key: 'member_student_degree_program', label: 'Student Degree Program', selectOptions: ALL_DISCIPLINE_OPTIONS },
    { key: 'member_student_college', label: 'Student College' },
    { key: 'member_faculty_position', label: 'Faculty Position', selectOptions: FACULTY_POSITION_OPTIONS },
    { key: 'member_faculty_discipline', label: 'Faculty Discipline', selectOptions: ALL_DISCIPLINE_OPTIONS },
    { key: 'member_faculty_college', label: 'Faculty College' },
    { key: 'member_professional_position', label: 'Professional Position', selectOptions: PROFESSIONAL_POSITION_OPTIONS },
    { key: 'member_professional_area', label: 'Professional Area' },
    { key: 'member_associated_institution', label: 'Associated Institution' },
    { key: 'member_research_area', label: 'Research Area', selectOptions: ALL_DISCIPLINE_OPTIONS },
    { key: 'member_mentor_interest', label: 'Mentor Interest', selectOptions: MENTOR_INTEREST_OPTIONS },
  ],
};

const EMPHASIZED_COLUMNS = new Set([
  'id',
  'email',
  'name',
  'role',
  'signup_phone',
  'signup_location',
  'signup_institution',
  'signup_education',
]);

function formatSheetValue(value: unknown): string {
  if (value === null || value === undefined || value === '') return '';
  if (Array.isArray(value)) return value.length ? JSON.stringify(value) : '';
  if (typeof value === 'boolean') return value ? 'Yes' : 'No';
  if (typeof value === 'object') return JSON.stringify(value);
  return String(value);
}

function formatDateTimeDisplay(value: unknown): string {
  const raw = formatSheetValue(value);
  if (!raw) return '';

  const date = new Date(raw);
  if (Number.isNaN(date.getTime())) return raw;

  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const startOfTarget = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const diffDays = Math.floor((startOfToday.getTime() - startOfTarget.getTime()) / (1000 * 60 * 60 * 24));

  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  const yyyy = String(date.getFullYear());
  const hour24 = date.getHours();
  const hour12 = hour24 % 12 || 12;
  const hh = String(hour12).padStart(2, '0');
  const min = String(date.getMinutes()).padStart(2, '0');
  const period = hour24 >= 12 ? 'PM' : 'AM';

  if (diffDays === 0) return `Today, ${hh}:${min} ${period}`;
  if (diffDays === 1) return `Yesterday, ${hh}:${min} ${period}`;

  return `${mm}/${dd}/${yyyy}, ${hh}:${min} ${period}`;
}

function shortenIdentifier(value: unknown, length = 8): string {
  const raw = formatSheetValue(value);
  if (!raw) return '';
  const compact = raw.replace(/[^a-zA-Z0-9]/g, '');
  if (compact.length <= length) return compact || raw;
  return compact.slice(-length);
}

function profileRecord(value: any): Record<string, any> {
  if (Array.isArray(value)) return value[0] || {};
  if (value && typeof value === 'object') return value;
  return {};
}

function formatPhoneWithCountryCode(phone: unknown, countryCode: unknown): string {
  const phoneValue = formatSheetValue(phone).trim();
  const codeValue = formatSheetValue(countryCode).trim();

  if (!phoneValue) return '';
  if (!codeValue) return phoneValue;
  if (phoneValue.startsWith(codeValue)) return phoneValue;

  return `${codeValue} ${phoneValue}`.trim();
}

function flattenUserForSheet(rawUser: any): Record<string, string> {
  const mentor = profileRecord(rawUser.mentor_profiles);
  const mentee = profileRecord(rawUser.mentee_profiles);
  const member = profileRecord(rawUser.member_profiles);

  return {
    id: shortenIdentifier(rawUser.id),
    email: formatSheetValue(rawUser.email),
    name: formatSheetValue(rawUser.name || [rawUser.first_name, rawUser.last_name].filter(Boolean).join(' ')),
    first_name: formatSheetValue(rawUser.first_name),
    last_name: formatSheetValue(rawUser.last_name),
    role: formatSheetValue(rawUser.role),
    signup_phone: formatSheetValue(
      formatPhoneWithCountryCode(mentor.phone, mentor.country_code)
      || formatPhoneWithCountryCode(mentee.phone, mentee.country_code)
      || formatPhoneWithCountryCode(member.mobile, member.country_code)
      || rawUser.phone
    ),
    signup_location: formatSheetValue(
      [mentor.location, mentor.country].filter(Boolean).join(', ')
      || [mentee.location, mentee.country].filter(Boolean).join(', ')
      || [mentee.city, mentee.country].filter(Boolean).join(', ')
      || [member.city, member.country].filter(Boolean).join(', ')
      || rawUser.location
    ),
    signup_institution: formatSheetValue(mentor.institution || mentee.institution || member.associated_institution || member.institution_name || rawUser.institution),
    signup_education: formatSheetValue(mentor.education_level || mentee.education_level || member.education_level),
    status: getUserStatus(rawUser),
    is_active: formatSheetValue(rawUser.is_active),
    email_verified: formatSheetValue(rawUser.email_verified),
    profile_complete: formatSheetValue(rawUser.profile_complete),
    has_one_on_one_mentorship: formatSheetValue(rawUser.has_one_on_one_mentorship),
    has_enrolled_courses: formatSheetValue(rawUser.has_enrolled_courses),
    is_group_mentoring_enrolled: formatSheetValue(rawUser.is_group_mentoring_enrolled),
    mentee_application_status: formatSheetValue(rawUser.mentee_application_status),
    mentor_application_status: formatSheetValue(rawUser.mentor_application_status),
    mentor_assigned: formatSheetValue(rawUser.mentor_assigned),
    created_at: formatDateTimeDisplay(rawUser.created_at),
    last_login: formatSheetValue(rawUser.last_login),
    mentor_education_level: formatSheetValue(mentor.education_level),
    mentor_subject_of_degree: formatSheetValue(mentor.subject_of_degree),
    mentor_institution: formatSheetValue(mentor.institution),
    mentor_occupation: formatSheetValue(mentor.occupation),
    mentor_has_international_experience: formatSheetValue(mentor.has_international_experience),
    mentor_international_experience_details: formatSheetValue(mentor.international_experience_details),
    mentor_previous_mentoring: formatSheetValue(mentor.previous_mentoring),
    mentor_experience_years: formatSheetValue(mentor.experience_years),
    mentor_motivation: formatSheetValue(mentor.motivation),
    mentor_suggested_mentors: formatSheetValue(mentor.suggested_mentors),
    mentor_availability: formatSheetValue(mentor.availability),
    mentor_location: formatSheetValue(mentor.location),
    mentor_phone: formatPhoneWithCountryCode(mentor.phone, mentor.country_code),
    mentor_country_code: formatSheetValue(mentor.country_code),
    mentor_country: formatSheetValue(mentor.country),
    mentor_consent_accepted: formatSheetValue(mentor.consent_accepted),
    mentor_cv_url: formatSheetValue(mentor.cv_url),
    mentor_application_date: formatSheetValue(mentor.application_date),
    mentor_approved_date: formatSheetValue(mentor.approved_date),
    mentor_rejected_date: formatSheetValue(mentor.rejected_date),
    mentor_rejection_reason: formatSheetValue(mentor.rejection_reason),
    mentee_education_level: formatSheetValue(mentee.education_level),
    mentee_discipline: formatSheetValue(mentee.discipline),
    mentee_area_of_study: formatSheetValue(mentee.area_of_study),
    mentee_institution: formatSheetValue(mentee.institution),
    mentee_career_goals: formatSheetValue(mentee.career_goals),
    mentee_mentorship_needs: formatSheetValue(mentee.mentorship_needs),
    mentee_motivation: formatSheetValue(mentee.motivation),
    mentee_location: formatSheetValue(mentee.location),
    mentee_phone: formatPhoneWithCountryCode(mentee.phone, mentee.country_code),
    mentee_country_code: formatSheetValue(mentee.country_code),
    mentee_city: formatSheetValue(mentee.city),
    mentee_country: formatSheetValue(mentee.country),
    mentee_current_position: formatSheetValue(mentee.current_position),
    mentee_professional_institution: formatSheetValue(mentee.professional_institution),
    mentee_area_of_expertise: formatSheetValue(mentee.area_of_expertise),
    mentee_confirmation_name: formatSheetValue(mentee.confirmation_name),
    mentee_consent_accepted: formatSheetValue(mentee.consent_accepted),
    mentee_social_engagement: formatSheetValue(mentee.social_engagement),
    mentee_currently_pursuing: formatSheetValue(mentee.currently_pursuing),
    mentee_pursuing_degree_name: formatSheetValue(mentee.pursuing_degree_name),
    mentee_pursuing_institution: formatSheetValue(mentee.pursuing_institution),
    mentee_mentor_interest: formatSheetValue(mentee.mentor_interest),
    mentee_cv_url: formatSheetValue(mentee.cv_url),
    mentee_documents: formatSheetValue(mentee.documents),
    mentee_application_date: formatSheetValue(mentee.application_date),
    mentee_approved_date: formatSheetValue(mentee.approved_date),
    mentee_rejected_date: formatSheetValue(mentee.rejected_date),
    mentee_rejection_reason: formatSheetValue(mentee.rejection_reason),
    member_education_level: formatSheetValue(member.education_level),
    member_institution_name: formatSheetValue(member.institution_name),
    member_subject_area: formatSheetValue(member.subject_area),
    member_current_status: formatSheetValue(member.current_status),
    member_other_status_text: formatSheetValue(member.other_status_text),
    member_student_degree_program: formatSheetValue(member.student_degree_program),
    member_student_college: formatSheetValue(member.student_college),
    member_faculty_position: formatSheetValue(member.faculty_position),
    member_faculty_discipline: formatSheetValue(member.faculty_discipline),
    member_faculty_college: formatSheetValue(member.faculty_college),
    member_professional_position: formatSheetValue(member.professional_position),
    member_professional_area: formatSheetValue(member.professional_area),
    member_associated_institution: formatSheetValue(member.associated_institution),
    member_research_area: formatSheetValue(member.research_area),
    member_city: formatSheetValue(member.city),
    member_country: formatSheetValue(member.country),
    member_country_code: formatSheetValue(member.country_code),
    member_mobile: formatPhoneWithCountryCode(member.mobile, member.country_code),
    member_consent_accepted: formatSheetValue(member.consent_accepted),
    member_mentor_interest: formatSheetValue(member.mentor_interest),
    member_application_date: formatSheetValue(member.application_date),
    member_approved_date: formatSheetValue(member.approved_date),
    member_rejected_date: formatSheetValue(member.rejected_date),
    member_rejection_reason: formatSheetValue(member.rejection_reason),
  };
}

function getUserStatus(rawUser: any): UserStatus {
  if (rawUser.is_active === false) return 'inactive';

  if (rawUser.role === 'mentor') {
    const status = rawUser.mentor_application_status;
    if (status === 'approved') return 'active';
    if (status === 'pending' || status === 'rejected') return status;
    return 'pending';
  }

  if (rawUser.role === 'mentee') {
    const status = rawUser.mentee_application_status;
    if (status === 'approved') return 'active';
    if (status === 'pending' || status === 'rejected') return status;
    return 'pending';
  }

  return 'active';
}

function isUserEditable(user: User): boolean {
  return user.status === 'active';
}

function mapUser(rawUser: any): User {
  const mentor = profileRecord(rawUser.mentor_profiles);
  const mentee = profileRecord(rawUser.mentee_profiles);
  const fullName = rawUser.name || [rawUser.first_name, rawUser.last_name].filter(Boolean).join(' ');

  return {
    id: rawUser.id,
    name: fullName || rawUser.email,
    email: rawUser.email,
    role: rawUser.role,
    status: getUserStatus(rawUser),
    location: rawUser.location || mentor.location || mentee.location || '',
    organization: rawUser.institution || mentor.institution || mentee.institution || '',
    phone: rawUser.phone || mentor.phone || mentee.phone || '',
    joinedDate: rawUser.created_at,
    lastActive: rawUser.last_login ? new Date(rawUser.last_login).toLocaleString() : undefined,
    raw: rawUser,
    sheet: flattenUserForSheet(rawUser),
  };
}

function getJoinedTimestamp(user: User): number {
  const ts = user.joinedDate ? new Date(user.joinedDate).getTime() : 0;
  return Number.isNaN(ts) ? 0 : ts;
}

function matchesJoinedDateFilter(joinedDate: string | undefined, filter: JoinedDateFilter): boolean {
  if (filter === 'all') return true;

  const joined = joinedDate ? new Date(joinedDate) : null;
  if (!joined || Number.isNaN(joined.getTime())) return false;

  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diffMs = now.getTime() - joined.getTime();
  const diffDays = diffMs / (1000 * 60 * 60 * 24);

  if (filter === 'today') return joined >= startOfToday;
  if (filter === '7d') return diffDays <= 7;
  if (filter === '30d') return diffDays <= 30;
  if (filter === 'year') return joined.getFullYear() === now.getFullYear();

  return true;
}

function getFilledSignupFields(user: User, fields: SignupDetailField[]): SignupDetailField[] {
  return fields.filter((field) => {
    if (field.key === 'mentee_documents') {
      return extractMenteeDocuments(user).length > 0;
    }
    return (user.sheet[field.key] || '').trim().length > 0;
  });
}

function getFilledConditionalRoleSignupFields(user: User, role: UserRole, fields: SignupDetailField[]): SignupDetailField[] {
  return fields.filter((field) => {
    if (!shouldShowEditableField(role, field.key, user.sheet)) return false;
    if (field.key === 'mentee_documents') {
      return extractMenteeDocuments(user).length > 0;
    }
    return hasFieldValue(user.sheet[field.key]);
  });
}

interface ParsedDocItem {
  label: string;
  url?: string;
}

function isLikelyUrl(value: string): boolean {
  const trimmed = value.trim();
  return trimmed.startsWith('http://') || trimmed.startsWith('https://');
}

function toDocumentLabel(raw: string, fallbackIndex: number): string {
  const value = raw.trim();
  if (!value) return `Document ${fallbackIndex + 1}`;

  if (isLikelyUrl(value)) {
    try {
      const parsed = new URL(value);
      const path = parsed.pathname.split('/').filter(Boolean).pop();
      return path || `Document ${fallbackIndex + 1}`;
    } catch {
      return `Document ${fallbackIndex + 1}`;
    }
  }

  return value;
}

function extractMenteeDocuments(user: User): ParsedDocItem[] {
  const profile = profileRecord(user.raw?.mentee_profiles);
  const source = profile.documents ?? user.sheet.mentee_documents;

  if (!source) return [];

  const normalizeItem = (item: unknown, index: number): ParsedDocItem | null => {
    if (item === null || item === undefined) return null;

    if (typeof item === 'string') {
      const label = toDocumentLabel(item, index);
      return {
        label,
        url: isLikelyUrl(item) ? item : undefined,
      };
    }

    if (typeof item === 'object') {
      const obj = item as Record<string, unknown>;
      const urlCandidate = String(obj.url || obj.publicUrl || obj.signedUrl || obj.link || obj.path || '').trim();
      const nameCandidate = String(obj.name || obj.fileName || obj.filename || obj.title || '').trim();

      return {
        label: nameCandidate || toDocumentLabel(urlCandidate, index),
        url: isLikelyUrl(urlCandidate) ? urlCandidate : undefined,
      };
    }

    return null;
  };

  let docItems: unknown[] = [];

  if (Array.isArray(source)) {
    docItems = source;
  } else if (typeof source === 'string') {
    const trimmed = source.trim();
    if (!trimmed) return [];

    if (trimmed.startsWith('[') || trimmed.startsWith('{')) {
      try {
        const parsed = JSON.parse(trimmed);
        docItems = Array.isArray(parsed) ? parsed : [parsed];
      } catch {
        docItems = [trimmed];
      }
    } else {
      docItems = [trimmed];
    }
  } else if (typeof source === 'object') {
    docItems = [source];
  }

  return docItems
    .map((item, index) => normalizeItem(item, index))
    .filter((item): item is ParsedDocItem => !!item && !!item.label);
}

function parseBooleanLike(value: unknown): boolean | null {
  const normalized = formatSheetValue(value).trim().toLowerCase();
  if (!normalized) return null;
  if (['yes', 'true', '1'].includes(normalized)) return true;
  if (['no', 'false', '0'].includes(normalized)) return false;
  return null;
}

function parseDocumentsInput(value: unknown): unknown[] {
  const raw = formatSheetValue(value).trim();
  if (!raw) return [];

  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
    return [parsed];
  } catch {
    return raw
      .split(/\r?\n|,/) 
      .map((item) => item.trim())
      .filter(Boolean);
  }
}

function parseLocationParts(value: unknown): { city?: string; country?: string } {
  const raw = formatSheetValue(value).trim();
  if (!raw) return {};

  const parts = raw.split(',').map((part) => part.trim()).filter(Boolean);
  if (parts.length >= 2) {
    return { city: parts[0], country: parts.slice(1).join(', ') };
  }

  return { city: parts[0] };
}

function normalizeSelectValue(value: unknown): string {
  const normalized = formatSheetValue(value).trim();
  if (!normalized) return '';
  if (normalized.toLowerCase() === 'true') return 'yes';
  if (normalized.toLowerCase() === 'false') return 'no';
  return normalized;
}

function hasFieldValue(value: unknown): boolean {
  return formatSheetValue(value).trim().length > 0;
}

function shouldShowEditableField(role: UserRole, fieldKey: string, payload: Record<string, any>): boolean {
  // Always keep populated fields visible to prevent accidental hidden data edits.
  if (hasFieldValue(payload?.[fieldKey])) return true;

  if (role === 'mentor') {
    const hasIntl = normalizeSelectValue(payload?.mentor_has_international_experience).toLowerCase() === 'yes';
    if (fieldKey === 'mentor_international_experience_details') return hasIntl;
    return true;
  }

  if (role === 'mentee') {
    const currentlyPursuing = normalizeSelectValue(payload?.mentee_currently_pursuing).toLowerCase() === 'yes';
    if (fieldKey === 'mentee_pursuing_degree_name' || fieldKey === 'mentee_pursuing_institution') return currentlyPursuing;
    return true;
  }

  if (role === 'member') {
    const status = normalizeSelectValue(payload?.member_current_status).toLowerCase();
    if (fieldKey === 'member_other_status_text') return status === 'other';

    const studentFields = new Set(['member_student_degree_program', 'member_student_college']);
    const facultyFields = new Set(['member_faculty_position', 'member_faculty_discipline', 'member_faculty_college']);
    const professionalFields = new Set(['member_professional_position', 'member_professional_area']);

    if (studentFields.has(fieldKey)) return status === 'student';
    if (facultyFields.has(fieldKey)) return status === 'faculty';
    if (professionalFields.has(fieldKey)) return status === 'professional';
    return true;
  }

  return true;
}

function buildEditPayloadFromUser(user: User) {
  const payload: Record<string, any> = {
    name: user.name,
    email: user.email,
    role: user.role,
  };

  for (const field of COMMON_EDITABLE_FIELDS) {
    payload[field.key] = user.sheet[field.key] || '';
  }

  const roleFields = ROLE_EDITABLE_FIELDS[user.role] || [];
  for (const field of roleFields) {
    payload[field.key] = user.sheet[field.key] || '';
  }

  return payload;
}

function buildFullUpdateRequest(editPayload: Record<string, any>, currentRole: UserRole) {
  const role = (editPayload.role || currentRole) as UserRole;
  const userData: Record<string, any> = {
    name: editPayload.name,
    email: formatSheetValue(editPayload.email).toLowerCase().trim(),
    role,
  };

  const profileData: Record<string, any> = {};

  if (role === 'mentor') {
    if (editPayload.signup_education) profileData.education_level = editPayload.signup_education;
    if (editPayload.signup_institution) profileData.institution = editPayload.signup_institution;
    if (editPayload.signup_location) profileData.location = editPayload.signup_location;
    if (editPayload.signup_phone) profileData.phone = editPayload.signup_phone;

    for (const field of ROLE_EDITABLE_FIELDS.mentor) {
      const raw = editPayload[field.key];
      if (raw === undefined) continue;
      const value = formatSheetValue(raw).trim();
      if (value === '') continue;

      const column = field.key.replace('mentor_', '');
      if (column === 'consent_accepted') {
        const parsedBool = parseBooleanLike(value);
        if (parsedBool !== null) profileData[column] = parsedBool;
      } else {
        profileData[column] = value;
      }
    }
  }

  if (role === 'mentee') {
    if (editPayload.signup_education) profileData.education_level = editPayload.signup_education;
    if (editPayload.signup_institution) profileData.institution = editPayload.signup_institution;
    if (editPayload.signup_location) {
      profileData.location = editPayload.signup_location;
      const parsedLocation = parseLocationParts(editPayload.signup_location);
      if (parsedLocation.city && !profileData.city) profileData.city = parsedLocation.city;
      if (parsedLocation.country && !profileData.country) profileData.country = parsedLocation.country;
    }
    if (editPayload.signup_phone) profileData.phone = editPayload.signup_phone;

    for (const field of ROLE_EDITABLE_FIELDS.mentee) {
      const raw = editPayload[field.key];
      if (raw === undefined) continue;
      const value = formatSheetValue(raw).trim();
      if (value === '') continue;

      const column = field.key.replace('mentee_', '');
      if (column === 'consent_accepted') {
        const parsedBool = parseBooleanLike(value);
        if (parsedBool !== null) profileData[column] = parsedBool;
      } else if (column === 'documents') {
        profileData[column] = parseDocumentsInput(value);
      } else {
        profileData[column] = value;
      }
    }
  }

  if (role === 'member') {
    if (editPayload.signup_education) profileData.education_level = editPayload.signup_education;
    if (editPayload.signup_institution) {
      profileData.associated_institution = editPayload.signup_institution;
      profileData.institution_name = editPayload.signup_institution;
    }
    if (editPayload.signup_location) {
      const parsedLocation = parseLocationParts(editPayload.signup_location);
      if (parsedLocation.city) profileData.city = parsedLocation.city;
      if (parsedLocation.country) profileData.country = parsedLocation.country;
    }
    if (editPayload.signup_phone) profileData.mobile = editPayload.signup_phone;

    for (const field of ROLE_EDITABLE_FIELDS.member) {
      const raw = editPayload[field.key];
      if (raw === undefined) continue;
      const value = formatSheetValue(raw).trim();
      if (value === '') continue;

      const column = field.key.replace('member_', '');
      if (column === 'consent_accepted') {
        const parsedBool = parseBooleanLike(value);
        if (parsedBool !== null) profileData[column] = parsedBool;
      } else {
        profileData[column] = value;
      }
    }
  }

  return {
    user: userData,
    profile: profileData,
  };
}

export default function UserManagementPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<UserRole | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<UserStatus | 'all'>('all');
  const [joinedDateFilter, setJoinedDateFilter] = useState<JoinedDateFilter>('all');
  const [showTableFilters, setShowTableFilters] = useState(false);
  const [showExportPanel, setShowExportPanel] = useState(false);
  const [exportFormat, setExportFormat] = useState<ExportFormat>('csv');
  const [exportDuration, setExportDuration] = useState<JoinedDateFilter>('all');
  const [showApprovalModal, setShowApprovalModal] = useState(false);
  const [showRejectionModal, setShowRejectionModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [editPayload, setEditPayload] = useState<any>(null);
  const [tableTab, setTableTab] = useState<'all' | 'pending' | 'rejected'>('all');
  const [selectedUserIds, setSelectedUserIds] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(12);
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserRole, setNewUserRole] = useState<UserRole>('member');
  const [setPasswordManually, setSetPasswordManually] = useState(false);
  const [newUserPassword, setNewUserPassword] = useState('');

  const userSheetLabelMap = useMemo(() => {
    return USER_SHEET_COLUMNS.reduce((acc, column) => {
      acc[column.key] = column.label;
      return acc;
    }, {} as Record<string, string>);
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    setError('');

    const response = await adminAPI.getAllUsers();
    if (response.success) {
      const sortedUsers = (response.users || [])
        .map(mapUser)
        .sort((a, b) => getJoinedTimestamp(b) - getJoinedTimestamp(a));
      setUsers(sortedUsers);
    } else {
      setError(response.error || 'Failed to load users');
      setUsers([]);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    // Keep only valid selections after data refresh.
    setSelectedUserIds((prev) => prev.filter((id) => users.some((user) => user.id === id)));
  }, [users]);

  const handleExport = () => {
    if (!exportUsers.length) {
      toast.error('No users available for export with the selected filters');
      return;
    }

    const rows = exportUsers.map((user) => {
      const row: Record<string, string> = {};
      for (const column of USER_SHEET_COLUMNS) {
        row[column.label] = column.key === 'role'
          ? user.role
          : column.key === 'status'
          ? user.status
          : (user.sheet[column.key] || '');
      }
      return row;
    });

    const stamp = new Date().toISOString().slice(0, 10);
    const fileBase = `users-export-${exportDuration}-${stamp}`;

    try {
      if (exportFormat === 'json') {
        const blob = new Blob([JSON.stringify(rows, null, 2)], { type: 'application/json;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${fileBase}.json`;
        link.click();
        URL.revokeObjectURL(url);
      } else if (exportFormat === 'pdf') {
        const pdf = new jsPDF({ orientation: 'landscape', unit: 'pt', format: 'a4' });
        const headers = USER_SHEET_COLUMNS.map((column) => column.label);
        const body = rows.map((row) => headers.map((header) => row[header] || ''));

        autoTable(pdf, {
          head: [headers],
          body,
          startY: 40,
          styles: { fontSize: 6, cellPadding: 3, overflow: 'linebreak' },
          headStyles: { fillColor: [14, 165, 233], textColor: 255 },
          alternateRowStyles: { fillColor: [248, 250, 252] },
          margin: { left: 16, right: 16, top: 36, bottom: 24 },
        });
        pdf.save(`${fileBase}.pdf`);
      } else {
        const worksheet = XLSXUtils.json_to_sheet(rows);
        const workbook = XLSXUtils.book_new();
        XLSXUtils.book_append_sheet(workbook, worksheet, 'Users');
        const bookType = exportFormat === 'xls' ? 'biff8' : exportFormat;
        xlsxWriteFile(workbook, `${fileBase}.${exportFormat}`, { bookType: bookType as any });
      }

      toast.success(`Exported ${exportUsers.length} users as ${exportFormat.toUpperCase()}`);
      setShowExportPanel(false);
    } catch (error) {
      console.error('Export failed', error);
      toast.error('Failed to export users data');
    }
  };

  const filteredUsers = useMemo(() => {
    return users.filter(user => {
      const query = searchQuery.toLowerCase();
      const matchesSearch =
        user.name.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query) ||
        Object.values(user.sheet).some((value) => value.toLowerCase().includes(query));
      const matchesRole = roleFilter === 'all' || user.role === roleFilter;
      const matchesStatus = statusFilter === 'all' || user.status === statusFilter;

      const matchesJoinedDate = matchesJoinedDateFilter(user.joinedDate, joinedDateFilter);

      return matchesSearch && matchesRole && matchesStatus && matchesJoinedDate;
    });
  }, [joinedDateFilter, roleFilter, searchQuery, statusFilter, users]);

  const exportUsers = useMemo(() => {
    return filteredUsers.filter((user) => matchesJoinedDateFilter(user.joinedDate, exportDuration));
  }, [exportDuration, filteredUsers]);

  const pendingUsers = filteredUsers.filter(u => u.status === 'pending');
  const rejectedUsers = filteredUsers.filter(u => u.status === 'rejected');
  const tableUsers = tableTab === 'pending'
    ? pendingUsers
    : tableTab === 'rejected'
    ? rejectedUsers
    : filteredUsers;
  const totalPages = Math.max(1, Math.ceil(tableUsers.length / rowsPerPage));
  const pageStartIndex = (currentPage - 1) * rowsPerPage;
  const pageEndIndex = pageStartIndex + rowsPerPage;
  const pagedUsers = tableUsers.slice(pageStartIndex, pageEndIndex);
  const allVisibleSelected = pagedUsers.length > 0 && pagedUsers.every((user) => selectedUserIds.includes(user.id));

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, roleFilter, statusFilter, joinedDateFilter, tableTab, rowsPerPage]);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const toggleSelectAllVisible = (checked: boolean) => {
    if (checked) {
      setSelectedUserIds((prev) => Array.from(new Set([...prev, ...pagedUsers.map((user) => user.id)])));
      return;
    }

    const visibleIds = new Set(pagedUsers.map((user) => user.id));
    setSelectedUserIds((prev) => prev.filter((id) => !visibleIds.has(id)));
  };

  const toggleSelectUser = (userId: string, checked: boolean) => {
    setSelectedUserIds((prev) => {
      if (checked) return Array.from(new Set([...prev, userId]));
      return prev.filter((id) => id !== userId);
    });
  };

  const bulkDeleteSelected = async () => {
    if (!selectedUserIds.length) {
      toast.error('Select users first');
      return;
    }

    const ok = window.confirm(`Delete ${selectedUserIds.length} selected user(s)? This action cannot be undone.`);
    if (!ok) return;

    setSaving(true);
    try {
      const results = await Promise.all(selectedUserIds.map((id) => adminAPI.deleteUserById(id)));
      const failed = results.filter((res: any) => !res?.success).length;
      if (failed) {
        toast.error(`${failed} user(s) failed to delete. Others were deleted.`);
      } else {
        toast.success(`Deleted ${selectedUserIds.length} user(s)`);
      }
      setSelectedUserIds([]);
      await fetchUsers();
    } catch (error) {
      console.error('Bulk delete failed', error);
      toast.error('Bulk delete failed');
    } finally {
      setSaving(false);
    }
  };

  const handleApprove = (user: User) => {
    setSelectedUser(user);
    setShowApprovalModal(true);
  };

  const handleReject = (user: User) => {
    setSelectedUser(user);
    setShowRejectionModal(true);
  };

  const confirmApproval = async () => {
    if (!selectedUser) return;

    setSaving(true);
    const response = selectedUser.role === 'mentor'
      ? await adminAPI.approveMentor(selectedUser.id)
      : await adminAPI.approveMentee(selectedUser.id);

    if (response.success) {
      toast.success(`${selectedUser.name} approved`);
      await fetchUsers();
    } else {
      toast.error(response.error || 'Approval failed');
    }

    setSaving(false);
    setShowApprovalModal(false);
    setSelectedUser(null);
  };

  const confirmRejection = async () => {
    if (!selectedUser) return;

    setSaving(true);
    const response = selectedUser.role === 'mentor'
      ? await adminAPI.rejectMentor(selectedUser.id, rejectionReason)
      : await adminAPI.rejectMentee(selectedUser.id, rejectionReason);
    if (response.success) {
      toast.success(`${selectedUser.name} rejected`);
      await fetchUsers();
    } else {
      // Log full response for debugging (inspect browser console)
      console.error('Reject API response error:', response);
      // Defensive: re-check server state in case the DB update succeeded but the response failed (e.g., email send error)
      try {
        const usersResp = await adminAPI.getAllUsers();
        if (usersResp.success && Array.isArray(usersResp.users)) {
          const raw = usersResp.users.find((u: any) => u.id === selectedUser.id);
          if (raw) {
            const mapped = mapUser(raw);
            if (mapped.status === 'rejected') {
              // Server-side update succeeded despite the prior error
              toast.success(`${selectedUser.name} rejected`);
              await fetchUsers();
              setSaving(false);
              setShowRejectionModal(false);
              setSelectedUser(null);
              setRejectionReason('');
              return;
            }
          }
        }
      } catch (err) {
        console.error('Error re-checking users after failed reject:', err);
      }

      // Show a more informative toast when possible
      const msg = response?.error || (response?.message ? JSON.stringify(response.message) : 'Rejection failed');
      toast.error(msg);
    }

    setSaving(false);
    setShowRejectionModal(false);
    setSelectedUser(null);
    setRejectionReason('');
  };

  const getRoleBadge = (role: UserRole) => {
    const styles = {
      admin: 'bg-red-100 text-red-700 border-red-200',
      mentor: 'bg-emerald-100 text-emerald-700 border-emerald-200',
      mentee: 'bg-blue-100 text-blue-700 border-blue-200',
      member: 'bg-gray-100 text-gray-700 border-gray-200',
    };
    return (
      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${styles[role]}`}>
        {role.charAt(0).toUpperCase() + role.slice(1)}
      </span>
    );
  };

  const getStatusBadge = (status: UserStatus) => {
    const styles = {
      active: 'bg-emerald-100 text-emerald-700 border-emerald-200',
      pending: 'bg-orange-100 text-orange-700 border-orange-200',
      rejected: 'bg-red-100 text-red-700 border-red-200',
      inactive: 'bg-gray-100 text-gray-700 border-gray-200',
    };
    return (
      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${styles[status]}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const stats = {
    total: users.length,
    pending: users.filter(u => u.status === 'pending').length,
    active: users.filter(u => u.status === 'active').length,
    mentors: users.filter(u => u.role === 'mentor').length,
    mentees: users.filter(u => u.role === 'mentee').length,
  };

  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="mb-3">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
            <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowAddUserModal(true)}
                className="inline-flex items-center gap-2 rounded-lg border border-sky-200 bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-700"
              >
                <UserPlus className="w-4 h-4" />
                Add User
              </button>
              <span className="inline-flex items-center rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-semibold text-gray-800">
                {loading ? '...' : stats.total} total
              </span>
              <span className="inline-flex items-center rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-800">
                {loading ? '...' : stats.pending} pending
              </span>
              <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
                {loading ? '...' : stats.active} active
              </span>
              <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-800">
                {loading ? '...' : stats.mentors} mentors
              </span>
              <span className="inline-flex items-center rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-800">
                {loading ? '...' : stats.mentees} mentees
              </span>
            </div>
          </div>
          <p className="text-sm text-gray-600">View, approve, and manage all platform users</p>
        </div>

        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            {error}
          </div>
        )}

        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex flex-col gap-4">
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
                <div>
                  <div className="inline-flex items-center rounded-lg border border-gray-200 bg-gray-50 p-1 mb-2">
                    <button
                      type="button"
                      onClick={() => setTableTab('all')}
                      className={`px-3 py-1.5 text-sm font-semibold rounded-md transition-colors ${tableTab === 'all' ? 'bg-white text-sky-800 shadow-sm' : 'text-gray-600 hover:text-gray-900'}`}
                    >
                      All Users ({filteredUsers.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setTableTab('pending')}
                      className={`px-3 py-1.5 text-sm font-semibold rounded-md transition-colors ${tableTab === 'pending' ? 'bg-orange-100 text-orange-800 shadow-sm' : 'text-gray-600 hover:text-gray-900'}`}
                    >
                      Pending Users ({pendingUsers.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setTableTab('rejected')}
                      className={`px-3 py-1.5 text-sm font-semibold rounded-md transition-colors ${tableTab === 'rejected' ? 'bg-red-100 text-red-800 shadow-sm' : 'text-gray-600 hover:text-gray-900'}`}
                    >
                      Rejected Users ({rejectedUsers.length})
                    </button>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                  <span className="inline-flex items-center rounded-full border border-sky-200 bg-sky-50 px-2.5 py-1 text-xs font-semibold text-sky-800">
                    {loading ? 'Loading...' : `${tableUsers.length} visible`}
                  </span>
                  <span className="inline-flex items-center rounded-full border border-orange-200 bg-orange-50 px-2.5 py-1 text-xs font-semibold text-orange-800">
                    {pendingUsers.length} pending
                  </span>
                  <span className="inline-flex items-center rounded-full border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-800">
                    {rejectedUsers.length} rejected
                  </span>
                  {selectedUserIds.length > 0 && (
                    <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800">
                      {selectedUserIds.length} selected
                    </span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_auto] gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-sky-500" />
                  <input
                    type="text"
                    title="Search signup fields"
                    placeholder="Search users by signup details..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border border-sky-200 rounded-lg bg-sky-50/60 text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-400"
                  />
                </div>

                <div className="relative justify-self-start xl:justify-self-end">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      title="Open table filters"
                      aria-label="Open table filters"
                      onClick={() => setShowTableFilters((value) => !value)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 border border-sky-200 rounded-lg bg-white hover:bg-sky-50 text-sky-800 font-semibold shadow-sm"
                    >
                      <Filter className="w-4 h-4" />
                      Filters
                      {(joinedDateFilter !== 'all' || statusFilter !== 'all' || roleFilter !== 'all') && (
                        <span className="inline-flex min-w-5 h-5 items-center justify-center rounded-full bg-sky-600 px-1.5 text-xs font-bold text-white">
                          {[joinedDateFilter !== 'all', statusFilter !== 'all', roleFilter !== 'all'].filter(Boolean).length}
                        </span>
                      )}
                    </button>

                    {selectedUserIds.length > 0 && (
                      <button
                        type="button"
                        title={`Delete ${selectedUserIds.length} selected user(s)`}
                        aria-label={`Delete ${selectedUserIds.length} selected user(s)`}
                        onClick={bulkDeleteSelected}
                        disabled={saving}
                        className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-red-200 bg-white text-red-700 hover:bg-red-50 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  {showTableFilters && (
                    <div className="absolute right-0 mt-2 z-20 w-[320px] rounded-xl border border-sky-100 bg-white p-4 shadow-xl">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-sm font-bold text-gray-900">Filter Users Table</h3>
                        <button
                          type="button"
                          title="Close filters"
                          aria-label="Close filters"
                          onClick={() => setShowTableFilters(false)}
                          className="text-gray-400 hover:text-gray-700"
                        >
                          <XCircle className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="space-y-3">
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wide text-gray-600 mb-1.5">Joined Date</label>
                          <select
                            title="Filter by joined date"
                            value={joinedDateFilter}
                            onChange={(e) => setJoinedDateFilter(e.target.value as 'all' | 'today' | '7d' | '30d' | 'year')}
                            className="w-full px-3 py-2.5 border border-cyan-200 rounded-lg bg-cyan-50/60 text-gray-900 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-400"
                          >
                            <option value="all">All Dates</option>
                            <option value="today">Joined Today</option>
                            <option value="7d">Last 7 Days</option>
                            <option value="30d">Last 30 Days</option>
                            <option value="year">This Year</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wide text-gray-600 mb-1.5">Status</label>
                          <select
                            title="Filter table by status"
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value as UserStatus | 'all')}
                            className="w-full px-3 py-2.5 border border-amber-200 rounded-lg bg-amber-50/60 text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-400"
                          >
                            <option value="all">All Status</option>
                            <option value="pending">Pending</option>
                            <option value="active">Active</option>
                            <option value="rejected">Rejected</option>
                            <option value="inactive">Inactive</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wide text-gray-600 mb-1.5">Role</label>
                          <select
                            title="Filter table by role"
                            value={roleFilter}
                            onChange={(e) => setRoleFilter(e.target.value as UserRole | 'all')}
                            className="w-full px-3 py-2.5 border border-emerald-200 rounded-lg bg-emerald-50/60 text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-400"
                          >
                            <option value="all">All Roles</option>
                            <option value="mentor">Mentors</option>
                            <option value="mentee">Mentees</option>
                            <option value="member">Members</option>
                            <option value="admin">Admins</option>
                          </select>
                        </div>

                        <div className="flex items-center justify-between gap-3 pt-2">
                          <button
                            type="button"
                            onClick={() => {
                              setJoinedDateFilter('all');
                              setStatusFilter('all');
                              setRoleFilter('all');
                            }}
                            className="text-sm font-semibold text-gray-600 hover:text-gray-900"
                          >
                            Clear filters
                          </button>
                          <button
                            type="button"
                            onClick={() => setShowTableFilters(false)}
                            className="px-3 py-2 rounded-lg bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700"
                          >
                            Apply
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-max w-full">
              <thead className="bg-gradient-to-r from-sky-100 via-cyan-50 to-emerald-100 border-b border-sky-200">
                <tr>
                  <th className="px-3 py-3 text-left text-sm font-semibold text-sky-900 uppercase tracking-wide whitespace-nowrap border-r border-white/60">
                    <input
                      type="checkbox"
                      title="Select all visible users"
                      checked={allVisibleSelected}
                      onChange={(e) => toggleSelectAllVisible(e.target.checked)}
                      className="w-4 h-4 accent-sky-600"
                    />
                  </th>
                  {USER_TABLE_COLUMNS.map((column) => (
                    <th
                      key={column.key}
                      className={`px-4 py-3 text-left text-sm font-semibold uppercase tracking-wide whitespace-nowrap border-r border-white/60 ${
                        column.key === 'id' ? 'w-[110px] min-w-[110px]' : ''
                      } ${
                        EMPHASIZED_COLUMNS.has(column.key) ? 'text-sky-900 bg-white/40' : 'text-gray-700'
                      }`}
                    >
                      {column.label}
                    </th>
                  ))}
                  <th className="px-4 py-3 text-right text-sm font-semibold text-sky-900 uppercase tracking-wide sticky right-0 bg-emerald-100 border-l border-white/60">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {pagedUsers.map((user, rowIndex) => (
                  <tr
                    key={user.id}
                    className={`${rowIndex % 2 === 0 ? 'bg-white' : 'bg-slate-50/80'} hover:bg-cyan-50 transition-colors`}
                  >
                    <td className="px-3 py-3.5 align-top border-r border-gray-100">
                      <input
                        type="checkbox"
                        title={`Select ${user.name}`}
                        checked={selectedUserIds.includes(user.id)}
                        onChange={(e) => toggleSelectUser(user.id, e.target.checked)}
                        className="w-4 h-4 accent-sky-600"
                      />
                    </td>
                    {USER_TABLE_COLUMNS.map((column) => (
                      <td
                        key={column.key}
                        className={`px-4 py-3.5 align-top text-sm leading-6 border-r border-gray-100 ${
                          column.key === 'id' ? 'w-[110px] min-w-[110px] max-w-[110px]' : 'max-w-[320px] min-w-[180px]'
                        } ${
                          EMPHASIZED_COLUMNS.has(column.key)
                            ? 'text-gray-900 bg-gradient-to-b from-white to-sky-50/70'
                            : 'text-gray-700'
                        }`}
                      >
                        <div className={`${column.key === 'id' ? 'whitespace-nowrap truncate' : 'whitespace-pre-wrap break-words'}`} title={column.key === 'id' ? user.id : undefined}>
                          {column.key === 'role' ? getRoleBadge(user.role) : column.key === 'status' ? getStatusBadge(user.status) : (user.sheet[column.key] || '-')}
                        </div>
                      </td>
                    ))}
                    <td className={`px-4 py-3.5 text-right sticky right-0 border-l border-gray-200 ${rowIndex % 2 === 0 ? 'bg-white' : 'bg-slate-50'}`}>
                      <div className="flex items-center justify-end gap-2">
                        {tableTab !== 'rejected' && user.status === 'pending' && (user.role === 'mentor' || user.role === 'mentee') && (
                          <>
                            <button
                              onClick={() => handleApprove(user)}
                              className="p-2 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition-colors"
                              title="Approve user"
                              aria-label="Approve user"
                            >
                              <CheckCircle className="w-4 h-4 text-emerald-700" />
                            </button>
                            <button
                              onClick={() => handleReject(user)}
                              className="p-2 bg-red-50 hover:bg-red-100 border border-red-200 rounded-lg transition-colors"
                              title="Reject user"
                              aria-label="Reject user"
                            >
                              <XCircle className="w-4 h-4 text-red-700" />
                            </button>
                          </>
                        )}
                        <button onClick={async () => {
                          setSelectedUser(user);
                          // fetch fresh details
                          try {
                            const res = await adminAPI.getUser(user.id);
                            if (res.user) {
                              setSelectedUser(mapUser(res.user));
                              setShowViewModal(true);
                            } else {
                              setSelectedUser(user);
                              setShowViewModal(true);
                            }
                          } catch (err) {
                            console.error('View user failed', err);
                            setShowViewModal(true);
                          }
                        }} className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="View Details">
                          <Eye className="w-4 h-4 text-gray-600" />
                        </button>

                        {tableTab !== 'rejected' && (
                          <button onClick={async () => {
                            if (!isUserEditable(user)) {
                              toast.error('Only approved users can be edited');
                              return;
                            }
                            setSelectedUser(user);
                            // prepare edit payload
                            setEditPayload(buildEditPayloadFromUser(user));
                            setShowEditModal(true);
                          }} className={`p-2 rounded-lg transition-colors ${isUserEditable(user) ? 'hover:bg-gray-100' : 'opacity-40 cursor-not-allowed'}`} title={isUserEditable(user) ? 'Edit User' : 'Edit disabled until user is approved'} disabled={!isUserEditable(user)}>
                            <Edit className="w-4 h-4 text-gray-600" />
                          </button>
                        )}

                        <button onClick={() => { setSelectedUser(user); setShowDeleteModal(true); }} className="p-2 hover:bg-red-50 rounded-lg transition-colors" title="Remove User">
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {!loading && tableUsers.length > 0 && (
            <div className="border-t border-gray-200 bg-white px-6 py-3">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <span>
                    Showing {pageStartIndex + 1}-{Math.min(pageEndIndex, tableUsers.length)} of {tableUsers.length}
                  </span>
                  <div className="flex items-center gap-2">
                    <label htmlFor="rows-per-page" className="text-sm text-gray-600">Rows</label>
                    <select
                      id="rows-per-page"
                      title="Rows per page"
                      value={rowsPerPage}
                      onChange={(e) => setRowsPerPage(Number(e.target.value))}
                      className="px-2.5 py-1.5 border border-gray-300 rounded-md bg-white text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                    >
                      <option value={12}>12</option>
                      <option value={25}>25</option>
                      <option value={50}>50</option>
                      <option value={100}>100</option>
                    </select>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="px-3 py-1.5 rounded-md border border-gray-300 text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Prev
                  </button>
                  <span className="text-sm font-semibold text-gray-700 min-w-[90px] text-center">
                    Page {currentPage} / {totalPages}
                  </span>
                  <button
                    type="button"
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className="px-3 py-1.5 rounded-md border border-gray-300 text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          )}

          {!loading && tableUsers.length === 0 && (
            <div className="px-6 py-12 text-center">
              <Users className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-600">No users found matching your filters</p>
            </div>
          )}

        </div>

        <div className="mt-4 border border-gray-200 rounded-xl bg-gradient-to-r from-sky-50 via-white to-emerald-50 px-6 py-4">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h3 className="text-base font-bold text-gray-900">Export</h3>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-gray-600 mb-1.5">Format</label>
                <select
                  title="Select export file format"
                  value={exportFormat}
                  onChange={(e) => setExportFormat(e.target.value as ExportFormat)}
                  className="min-w-[140px] px-3 py-2.5 border border-sky-200 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                >
                  <option value="csv">CSV</option>
                  <option value="xls">XLS</option>
                  <option value="xlsx">XLSX</option>
                  <option value="pdf">PDF</option>
                  <option value="json">JSON</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-gray-600 mb-1.5">Duration</label>
                <select
                  title="Select export duration"
                  value={exportDuration}
                  onChange={(e) => setExportDuration(e.target.value as JoinedDateFilter)}
                  className="min-w-[160px] px-3 py-2.5 border border-emerald-200 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="all">All Dates</option>
                  <option value="today">Joined Today</option>
                  <option value="7d">Last 7 Days</option>
                  <option value="30d">Last 30 Days</option>
                  <option value="year">This Year</option>
                </select>
              </div>

              <div className="relative">
                <button
                  type="button"
                  title="Open export options"
                  aria-label="Open export options"
                  onClick={() => setShowExportPanel((value) => !value)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-600 text-white font-semibold hover:bg-emerald-700 shadow-sm"
                >
                  <Download className="w-4 h-4" />
                  Export
                </button>

                {showExportPanel && (
                  <div className="absolute right-0 bottom-full mb-2 z-20 w-[280px] rounded-xl border border-emerald-100 bg-white p-4 shadow-xl">
                    <h4 className="text-sm font-bold text-gray-900 mb-1">Ready to Export</h4>
                    <p className="text-xs text-gray-600 mb-3">{exportUsers.length} rows will be exported as {exportFormat.toUpperCase()} for {exportDuration === 'all' ? 'all dates' : exportDuration}.</p>
                    <div className="flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setShowExportPanel(false)}
                        className="text-sm font-semibold text-gray-600 hover:text-gray-900"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={handleExport}
                        className="px-3 py-2 rounded-lg bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700"
                      >
                        Download File
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {showApprovalModal && selectedUser && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl max-w-md w-full p-6">
              <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 text-center mb-2">
                Approve {selectedUser.role.charAt(0).toUpperCase() + selectedUser.role.slice(1)}?
              </h3>
              <p className="text-gray-600 text-center mb-6">
                Approve <strong>{selectedUser.name}</strong> as a {selectedUser.role}? They will receive access to the platform.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowApprovalModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium transition-colors"
                  disabled={saving}
                >
                  Cancel
                </button>
                <button
                  onClick={confirmApproval}
                  className="flex-1 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50"
                  disabled={saving}
                >
                  {saving ? 'Approving...' : 'Confirm Approval'}
                </button>
              </div>
            </div>
          </div>
        )}

        {showViewModal && selectedUser && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-4xl w-full shadow-2xl max-h-[90vh] overflow-y-auto border border-slate-200">
              <div className="px-5 py-4 border-b border-slate-200 bg-slate-50/80">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-sky-500 to-emerald-500 flex items-center justify-center text-white text-sm font-bold">
                      {((selectedUser.name || '').split(' ').map((n) => n[0]).slice(0, 2).join('') || selectedUser.email?.[0] || 'U').toUpperCase()}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 leading-tight">{selectedUser.name}</h3>
                      <p className="text-sm text-slate-600 leading-tight">{selectedUser.email}</p>
                      <div className="mt-1.5 flex items-center gap-2">
                        {getRoleBadge(selectedUser.role)}
                        <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-600">
                          Joined {selectedUser.joinedDate ? formatDateTimeDisplay(selectedUser.joinedDate) : '-'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        if (!isUserEditable(selectedUser)) {
                          toast.error('Only approved users can be edited');
                          return;
                        }
                        setShowViewModal(false);
                        setShowEditModal(true);
                        setEditPayload(buildEditPayloadFromUser(selectedUser));
                      }}
                      className={`px-3.5 py-2 rounded-lg text-sm font-semibold ${isUserEditable(selectedUser) ? 'bg-emerald-600 hover:bg-emerald-700 text-white' : 'bg-slate-200 text-slate-500 cursor-not-allowed'}`}
                      title={isUserEditable(selectedUser) ? 'Edit user' : 'Edit disabled until user is approved'}
                      disabled={!isUserEditable(selectedUser)}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => {
                        setShowViewModal(false);
                        setShowDeleteModal(true);
                      }}
                      className="px-3.5 py-2 bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 rounded-lg text-sm font-semibold"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>

              <div className="p-5 space-y-4">
                <section className="rounded-xl border border-cyan-200 bg-cyan-50/40 p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <h4 className="text-xs font-extrabold uppercase tracking-wider text-cyan-900">Common Signup Details</h4>
                    <span className="inline-flex items-center rounded-full bg-cyan-100 px-2 py-0.5 text-[11px] font-bold text-cyan-800">
                      {getFilledSignupFields(selectedUser, COMMON_SIGNUP_DETAIL_FIELDS).length}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {getFilledSignupFields(selectedUser, COMMON_SIGNUP_DETAIL_FIELDS).map((field) => (
                      <div key={field.key} className="rounded-lg border border-cyan-100 bg-white px-3 py-2">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-cyan-700">{field.label}</div>
                        <div className="mt-0.5 text-sm text-slate-900 break-words whitespace-pre-wrap leading-snug">{selectedUser.sheet[field.key]}</div>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <h4 className="text-xs font-extrabold uppercase tracking-wider text-emerald-900">
                      {selectedUser.role.charAt(0).toUpperCase() + selectedUser.role.slice(1)} Signup Details
                    </h4>
                    <span className="inline-flex items-center rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-800">
                      {getFilledConditionalRoleSignupFields(selectedUser, selectedUser.role, ROLE_SIGNUP_DETAIL_FIELDS[selectedUser.role] || []).length}
                    </span>
                  </div>

                  {selectedUser.role === 'admin' ? (
                    <div className="rounded-lg border border-emerald-100 bg-white px-3 py-2 text-sm text-slate-600">
                      No role-specific signup fields for admin users.
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {getFilledConditionalRoleSignupFields(selectedUser, selectedUser.role, ROLE_SIGNUP_DETAIL_FIELDS[selectedUser.role] || []).map((field) => (
                        <div key={field.key} className="rounded-lg border border-emerald-100 bg-white px-3 py-2">
                          <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">{userSheetLabelMap[field.key] || field.label}</div>
                          {field.key === 'mentee_documents' ? (
                            <div className="mt-1.5 space-y-2">
                              {extractMenteeDocuments(selectedUser).map((doc, index) => (
                                <div key={`${doc.label}-${index}`} className="rounded-md border border-emerald-100 bg-emerald-50/40 px-2.5 py-2">
                                  <div className="text-sm text-slate-900 break-words">{doc.label}</div>
                                  <div className="mt-1 flex items-center gap-2">
                                    {doc.url ? (
                                      <>
                                        <a
                                          href={doc.url}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="inline-flex items-center rounded-md border border-sky-200 bg-white px-2 py-1 text-xs font-semibold text-sky-700 hover:bg-sky-50"
                                        >
                                          View
                                        </a>
                                        <a
                                          href={doc.url}
                                          download
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="inline-flex items-center rounded-md border border-emerald-200 bg-white px-2 py-1 text-xs font-semibold text-emerald-700 hover:bg-emerald-50"
                                        >
                                          Download
                                        </a>
                                      </>
                                    ) : (
                                      <span className="inline-flex items-center rounded-md border border-amber-200 bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-700">
                                        View unavailable for this file reference
                                      </span>
                                    )}
                                  </div>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <div className="mt-0.5 text-sm text-slate-900 break-words whitespace-pre-wrap leading-snug">{selectedUser.sheet[field.key]}</div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </section>

                <div className="pt-1 flex items-center justify-end">
                  <button
                    onClick={() => setShowViewModal(false)}
                    className="px-4 py-2 border border-slate-300 hover:bg-slate-50 rounded-lg text-sm font-semibold text-slate-700"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {showEditModal && selectedUser && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl w-full max-w-5xl max-h-[90vh] border border-slate-200 shadow-2xl overflow-hidden flex flex-col">
              <div className="px-5 py-4 border-b border-slate-200 bg-slate-50">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">Edit User</h3>
                    <p className="text-xs text-slate-600 mt-0.5">Update user account details</p>
                  </div>
                  <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700">
                    ID {selectedUser.id.slice(-8)}
                  </span>
                </div>
              </div>

              <div className="p-5 space-y-4 overflow-y-auto flex-1">
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold uppercase tracking-wide text-slate-600 mb-1.5">Full Name</label>
                      <input
                        title="Edit user name"
                        value={editPayload?.name || ''}
                        onChange={(e) => setEditPayload((p: any) => ({ ...p, name: e.target.value }))}
                        className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wide text-slate-600 mb-1.5">Email</label>
                      <input
                        title="Edit user email"
                        value={editPayload?.email || ''}
                        onChange={(e) => setEditPayload((p: any) => ({ ...p, email: e.target.value }))}
                        className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wide text-slate-600 mb-1.5">Role</label>
                      <select
                        title="Edit user role"
                        value={editPayload?.role || 'member'}
                        onChange={(e) => setEditPayload((p: any) => ({ ...p, role: e.target.value }))}
                        className="w-full px-3 py-2.5 border border-slate-300 rounded-lg bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      >
                        <option value="admin">Admin</option>
                        <option value="mentor">Mentor</option>
                        <option value="mentee">Mentee</option>
                        <option value="member">Member</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-cyan-200 bg-cyan-50/50 p-4">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-cyan-900 mb-3">Common Signup Fields</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {COMMON_EDITABLE_FIELDS.map((field) => (
                      <div key={field.key}>
                        <label className="block text-[11px] font-bold uppercase tracking-wide text-cyan-700 mb-1.5">{field.label}</label>
                        {field.selectOptions ? (
                          <select
                            title={`Edit ${field.label}`}
                            value={normalizeSelectValue(editPayload?.[field.key])}
                            onChange={(e) => setEditPayload((p: any) => ({ ...p, [field.key]: e.target.value }))}
                            className="w-full px-3 py-2 border border-cyan-200 rounded-lg bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                          >
                            <option value="">Select {field.label}</option>
                            {field.selectOptions.map((option) => (
                              <option key={option} value={option}>{option}</option>
                            ))}
                          </select>
                        ) : (
                          <input
                            title={`Edit ${field.label}`}
                            value={editPayload?.[field.key] || ''}
                            onChange={(e) => setEditPayload((p: any) => ({ ...p, [field.key]: e.target.value }))}
                            className="w-full px-3 py-2 border border-cyan-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {(ROLE_EDITABLE_FIELDS[(editPayload?.role || selectedUser.role) as UserRole] || []).length > 0 && (
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
                    <h4 className="text-xs font-extrabold uppercase tracking-wider text-emerald-900 mb-3">
                      {(editPayload?.role || selectedUser.role).charAt(0).toUpperCase() + (editPayload?.role || selectedUser.role).slice(1)} Signup Fields
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {(ROLE_EDITABLE_FIELDS[(editPayload?.role || selectedUser.role) as UserRole] || [])
                        .filter((field) => shouldShowEditableField((editPayload?.role || selectedUser.role) as UserRole, field.key, editPayload || {}))
                        .map((field) => (
                        <div key={field.key} className={field.multiline ? 'sm:col-span-2' : ''}>
                          <label className="block text-[11px] font-bold uppercase tracking-wide text-emerald-700 mb-1.5">{field.label}</label>
                          {field.selectOptions ? (
                            <select
                              title={`Edit ${field.label}`}
                              value={normalizeSelectValue(editPayload?.[field.key])}
                              onChange={(e) => setEditPayload((p: any) => ({ ...p, [field.key]: e.target.value }))}
                              className="w-full px-3 py-2 border border-emerald-200 rounded-lg bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                            >
                              <option value="">Select {field.label}</option>
                              {field.selectOptions.map((option) => (
                                <option key={option} value={option}>{option}</option>
                              ))}
                            </select>
                          ) : field.multiline ? (
                            <textarea
                              title={`Edit ${field.label}`}
                              value={editPayload?.[field.key] || ''}
                              onChange={(e) => setEditPayload((p: any) => ({ ...p, [field.key]: e.target.value }))}
                              className="w-full min-h-[88px] px-3 py-2 border border-emerald-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                            />
                          ) : (
                            <input
                              title={`Edit ${field.label}`}
                              value={editPayload?.[field.key] || ''}
                              onChange={(e) => setEditPayload((p: any) => ({ ...p, [field.key]: e.target.value }))}
                              className="w-full px-3 py-2 border border-emerald-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                            />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-end gap-2 pt-1">
                  <button
                    onClick={() => setShowEditModal(false)}
                    className="px-4 py-2 border border-slate-300 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-50"
                    disabled={saving}
                  >
                    Cancel
                  </button>
                  <button
                    onClick={async () => {
                      if (!selectedUser) return;
                      setSaving(true);
                      try {
                        const fullPayload = buildFullUpdateRequest(editPayload || {}, selectedUser.role);
                        const resp = await adminAPI.updateUserFull(selectedUser.id, fullPayload);
                        if (resp.user) {
                          toast.success('User updated');
                          await fetchUsers();
                          setShowEditModal(false);
                        } else {
                          toast.error(resp.error || 'Update failed');
                        }
                      } catch (err) {
                        console.error('Update user error', err);
                        toast.error('Update failed');
                      } finally { setSaving(false); }
                    }}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-sm font-semibold disabled:opacity-60"
                    disabled={saving}
                  >
                    {saving ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {showDeleteModal && selectedUser && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl max-w-md w-full p-6">
              <h3 className="text-xl font-bold mb-2">Confirm Remove User</h3>
              <p className="text-sm text-gray-600 mb-4">Are you sure you want to permanently delete <strong>{selectedUser.name}</strong>? This action is irreversible.</p>
              <div className="flex gap-3 justify-end">
                <button onClick={() => { setShowDeleteModal(false); setSelectedUser(null); }} className="px-4 py-2 border rounded">Cancel</button>
                <button onClick={async () => {
                  if (!selectedUser) return;
                  setSaving(true);
                  try {
                    // Perform permanent delete via server DELETE /users/:id
                    const resp = await adminAPI.deleteUserById(selectedUser.id);
                    if (resp && resp.success) {
                      toast.success('User deleted');
                      await fetchUsers();
                      setShowDeleteModal(false);
                      setSelectedUser(null);
                    } else {
                      console.error('Delete failed', resp);
                      toast.error(resp?.error || 'Remove failed');
                    }
                  } catch (err) {
                    console.error('Remove user error', err);
                    toast.error('Remove failed');
                  } finally { setSaving(false); }
                }} className="px-4 py-2 bg-red-600 text-white rounded">Remove</button>
              </div>
            </div>
          </div>
        )}

        {showAddUserModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl max-w-md w-full p-6 border border-slate-200 shadow-2xl">
              <h3 className="text-lg font-bold text-slate-900 mb-1">Add User</h3>
              <p className="text-xs text-slate-600 mb-4">
                Creates an auto-approved user account for the selected role. If no password is set, a temporary password is emailed.
              </p>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">Name</label>
                  <input
                    title="New user name"
                    value={newUserName}
                    onChange={(e) => setNewUserName(e.target.value)}
                    placeholder="Full name"
                    className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">Email</label>
                  <input
                    title="New user email"
                    value={newUserEmail}
                    onChange={(e) => setNewUserEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">Role</label>
                  <select
                    title="New user role"
                    value={newUserRole}
                    onChange={(e) => setNewUserRole(e.target.value as UserRole)}
                    className="w-full px-3 py-2.5 border border-slate-300 rounded-lg bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  >
                    <option value="member">Member</option>
                    <option value="mentee">Mentee</option>
                    <option value="mentor">Mentor</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>

                <label className="inline-flex items-center gap-2 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    checked={setPasswordManually}
                    onChange={(e) => {
                      setSetPasswordManually(e.target.checked);
                      if (!e.target.checked) setNewUserPassword('');
                    }}
                    className="w-4 h-4 accent-sky-600"
                  />
                  Set password manually
                </label>

                {setPasswordManually && (
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">Password</label>
                    <input
                      type="password"
                      title="New user password"
                      value={newUserPassword}
                      onChange={(e) => setNewUserPassword(e.target.value)}
                      placeholder="Minimum 8 characters"
                      className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                  </div>
                )}
              </div>

              <div className="mt-5 flex items-center justify-end gap-2">
                <button
                  onClick={() => {
                    setShowAddUserModal(false);
                    setNewUserName('');
                    setNewUserEmail('');
                    setNewUserRole('member');
                    setSetPasswordManually(false);
                    setNewUserPassword('');
                  }}
                  className="px-4 py-2 border border-slate-300 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  disabled={saving}
                >
                  Cancel
                </button>
                <button
                  onClick={async () => {
                    const name = newUserName.trim();
                    const email = newUserEmail.trim().toLowerCase();
                    const password = newUserPassword.trim();

                    if (!name || !email) {
                      toast.error('Name and email are required');
                      return;
                    }

                    if (setPasswordManually && password.length < 8) {
                      toast.error('Password must be at least 8 characters');
                      return;
                    }

                    setSaving(true);
                    try {
                      const resp = await adminAPI.addUser({
                        name,
                        email,
                        role: newUserRole,
                        password: setPasswordManually ? password : undefined,
                      });

                      if (resp.success) {
                        if (resp.inviteEmailSent === false) {
                          const fallbackMsg = resp.temporaryPassword
                            ? `User added, but invite email failed. Temporary password: ${resp.temporaryPassword}`
                            : (resp.inviteEmailError || 'User added, but invite email could not be sent');
                          toast.error(fallbackMsg);
                        } else {
                          toast.success(resp.message || 'User added and invitation email sent');
                        }
                        setShowAddUserModal(false);
                        setNewUserName('');
                        setNewUserEmail('');
                        setNewUserRole('member');
                        setSetPasswordManually(false);
                        setNewUserPassword('');
                        await fetchUsers();
                      } else {
                        toast.error(resp.error || 'Failed to add user');
                      }
                    } catch (err) {
                      console.error('Add user failed', err);
                      toast.error('Failed to add user');
                    } finally {
                      setSaving(false);
                    }
                  }}
                  className="px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-lg text-sm font-semibold disabled:opacity-60"
                  disabled={saving}
                >
                  {saving ? 'Adding...' : 'Add User'}
                </button>
              </div>
            </div>
          </div>
        )}

        {showRejectionModal && selectedUser && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl max-w-md w-full p-6">
              <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
                <XCircle className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 text-center mb-2">Reject Application?</h3>
              <p className="text-gray-600 text-center mb-4">
                Please provide a reason for rejecting <strong>{selectedUser.name}</strong>'s application.
              </p>
              <textarea
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                placeholder="Enter rejection reason..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent mb-4 min-h-[100px]"
              />
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setShowRejectionModal(false);
                    setRejectionReason('');
                  }}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium transition-colors"
                  disabled={saving}
                >
                  Cancel
                </button>
                <button
                  onClick={confirmRejection}
                  disabled={!rejectionReason.trim() || saving}
                  className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {saving ? 'Rejecting...' : 'Confirm Rejection'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
