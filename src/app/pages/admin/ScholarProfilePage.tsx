import { AdminLayout } from '@/app/components/AdminLayout';
import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft, Mail, Phone, MapPin, Calendar, GraduationCap, BookOpen,
  Users, Target, TrendingUp, FileText, MessageCircle, Flag, Archive,
  CheckCircle, Clock, Award, Link as LinkIcon, ExternalLink, Video,
  ChevronRight, Edit, Save, X
} from 'lucide-react';

type AcademicStage = 'Undergraduate' | 'Masters' | 'PhD' | 'Postdoc';
type ScholarStatus = 'Active' | 'At Risk' | 'Completed' | 'Paused';

interface ScholarProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  joinDate: string;
  academicStage: AcademicStage;
  discipline: string;
  institution: string;
  status: ScholarStatus;
  progress: number;
  lastActivity: string;

  // One-to-One Mentoring
  oneToOneMentor?: {
    name: string;
    email: string;
    nextSession: string;
    totalSessions: number;
    completedSessions: number;
  };

  // Group Mentoring
  groupPrograms: {
    name: string;
    attendance: number;
    totalWebinars: number;
  }[];

  // Programs Enrolled
  programs: {
    id: string;
    name: string;
    type: 'Course' | 'Webinar Series' | 'Workshop';
    progress: number;
    status: 'In Progress' | 'Completed';
    enrolledDate: string;
  }[];

  // Opportunities Applied
  opportunities: {
    id: string;
    title: string;
    organization: string;
    deadline: string;
    status: 'Applied' | 'Saved' | 'Recommended';
  }[];

  // Resources Used
  resources: {
    id: string;
    title: string;
    type: 'Guide' | 'Template' | 'Video' | 'Article';
    lastAccessed: string;
  }[];

  // Admin Notes
  adminNotes: {
    id: string;
    date: string;
    author: string;
    note: string;
  }[];
}

// Mock Data
const MOCK_PROFILE: ScholarProfile = {
  id: 's1',
  name: 'Priya Sharma',
  email: 'priya.sharma@university.edu',
  phone: '+1 (555) 123-4567',
  location: 'Boston, MA, USA',
  joinDate: '2025-06-15',
  academicStage: 'PhD',
  discipline: 'Sociology',
  institution: 'Boston University',
  status: 'Active',
  progress: 75,
  lastActivity: '2026-01-23',

  oneToOneMentor: {
    name: 'Dr. Meena Patel',
    email: 'meena.patel@mentor.org',
    nextSession: '2026-01-28',
    totalSessions: 12,
    completedSessions: 9
  },

  groupPrograms: [
    { name: 'Monthly Research Webinar Series', attendance: 8, totalWebinars: 10 },
    { name: 'Peer Support Collective', attendance: 6, totalWebinars: 8 }
  ],

  programs: [
    {
      id: 'p1',
      name: 'Research Methods Course',
      type: 'Course',
      progress: 80,
      status: 'In Progress',
      enrolledDate: '2025-09-01'
    },
    {
      id: 'p2',
      name: 'Academic Writing Workshop',
      type: 'Workshop',
      progress: 100,
      status: 'Completed',
      enrolledDate: '2025-07-15'
    },
    {
      id: 'p3',
      name: 'Grant Writing Bootcamp',
      type: 'Webinar Series',
      progress: 60,
      status: 'In Progress',
      enrolledDate: '2025-11-10'
    }
  ],

  opportunities: [
    {
      id: 'o1',
      title: 'Mellon Foundation Dissertation Fellowship',
      organization: 'Andrew W. Mellon Foundation',
      deadline: '2026-03-15',
      status: 'Applied'
    },
    {
      id: 'o2',
      title: 'Ford Foundation Predoctoral Fellowship',
      organization: 'National Academies of Sciences',
      deadline: '2026-02-28',
      status: 'Saved'
    },
    {
      id: 'o3',
      title: 'NSF Graduate Research Fellowship',
      organization: 'National Science Foundation',
      deadline: '2026-03-25',
      status: 'Recommended'
    }
  ],

  resources: [
    {
      id: 'r1',
      title: 'How to Write a Strong Personal Statement',
      type: 'Guide',
      lastAccessed: '2026-01-20'
    },
    {
      id: 'r2',
      title: 'CV Template for Graduate Students',
      type: 'Template',
      lastAccessed: '2026-01-18'
    },
    {
      id: 'r3',
      title: 'Navigating the Academic Job Market',
      type: 'Video',
      lastAccessed: '2026-01-15'
    },
    {
      id: 'r4',
      title: 'Overcoming Imposter Syndrome in Academia',
      type: 'Article',
      lastAccessed: '2026-01-10'
    }
  ],

  adminNotes: [
    {
      id: 'n1',
      date: '2026-01-15',
      author: 'Admin',
      note: 'Scholar is making excellent progress. Showed strong engagement in last mentoring session. Discussed dissertation proposal timeline.'
    },
    {
      id: 'n2',
      date: '2025-12-10',
      author: 'Admin',
      note: 'Connected with Dr. Patel as 1-on-1 mentor. Good fit based on research interests in social justice and qualitative methods.'
    },
    {
      id: 'n3',
      date: '2025-09-20',
      author: 'Admin',
      note: 'Initial onboarding completed. Scholar expressed interest in fellowship opportunities for dissertation funding.'
    }
  ]
};

export default function ScholarProfilePage() {
  const { scholarId } = useParams();
  const navigate = useNavigate();

  // State
  const [profile] = useState<ScholarProfile>(MOCK_PROFILE);
  const [activeSection, setActiveSection] = useState<'overview' | 'mentoring' | 'programs' | 'opportunities' | 'resources' | 'notes'>('overview');
  const [showAddNoteModal, setShowAddNoteModal] = useState(false);
  const [newNote, setNewNote] = useState('');
  const [toastMessage, setToastMessage] = useState('');

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const handleMessageScholar = () => {
    showToast(`📧 Opening message to ${profile.name}`);
  };

  const handleFlagRisk = () => {
    showToast(`⚠️ Flag at risk functionality`);
  };

  const handleArchive = () => {
    if (confirm(`Archive ${profile.name}?`)) {
      showToast(`🗄️ ${profile.name} archived`);
      navigate('/admin/directory');
    }
  };

  const handleAddNote = () => {
    if (!newNote.trim()) {
      showToast('⚠️ Please enter a note');
      return;
    }
    showToast('✅ Note added successfully');
    setShowAddNoteModal(false);
    setNewNote('');
  };

  // Helper functions
  const getStatusColor = (status: ScholarStatus) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-700 border-green-200';
      case 'At Risk': return 'bg-red-100 text-red-700 border-red-200';
      case 'Completed': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Paused': return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getOpportunityStatusColor = (status: string) => {
    switch (status) {
      case 'Applied': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Saved': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'Recommended': return 'bg-purple-100 text-purple-700 border-purple-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getResourceIcon = (type: string) => {
    switch (type) {
      case 'Guide': return <FileText className="w-5 h-5" />;
      case 'Template': return <FileText className="w-5 h-5" />;
      case 'Video': return <Video className="w-5 h-5" />;
      case 'Article': return <BookOpen className="w-5 h-5" />;
      default: return <FileText className="w-5 h-5" />;
    }
  };

  return (
    <AdminLayout>
      <div className="p-6 max-w-[1600px] mx-auto">
        {/* Toast */}
        {toastMessage && (
          <div className="fixed top-4 right-4 z-50 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 animate-fade-in">
            <CheckCircle className="w-5 h-5" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* Back Button */}
        <button
          onClick={() => navigate('/admin/directory')}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 font-semibold"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Scholar Directory
        </button>

        {/* Header */}
        <div className="bg-white rounded-xl border border-gray-200 p-8 mb-6">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                  {profile.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">{profile.name}</h1>
                  <div className="flex items-center gap-3 mt-2">
                    <span className={`px-3 py-1 rounded-lg text-sm font-semibold border ${getStatusColor(profile.status)}`}>
                      {profile.status}
                    </span>
                    <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-lg text-sm font-semibold">
                      {profile.academicStage}
                    </span>
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-lg text-sm font-semibold">
                      {profile.discipline}
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500">Email</p>
                    <p className="text-sm font-medium text-gray-900">{profile.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500">Phone</p>
                    <p className="text-sm font-medium text-gray-900">{profile.phone}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500">Location</p>
                    <p className="text-sm font-medium text-gray-900">{profile.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <GraduationCap className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500">Institution</p>
                    <p className="text-sm font-medium text-gray-900">{profile.institution}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-2 ml-6">
              <button
                onClick={handleMessageScholar}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                Message Scholar
              </button>
              <button
                onClick={handleFlagRisk}
                className="px-4 py-2 border border-red-300 text-red-700 rounded-lg hover:bg-red-50 font-semibold flex items-center gap-2"
              >
                <Flag className="w-4 h-4" />
                Flag At Risk
              </button>
              <button
                onClick={handleArchive}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold flex items-center gap-2"
              >
                <Archive className="w-4 h-4" />
                Archive
              </button>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-blue-600" />
                <span className="font-semibold text-gray-900">Overall Progress</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{profile.progress}%</span>
            </div>
            <div className="bg-gray-200 rounded-full h-3">
              <div
                className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full"
                style={{ width: `${profile.progress}%` }}
              />
            </div>
            <div className="flex items-center justify-between mt-2 text-sm text-gray-600">
              <span>Joined: {new Date(profile.joinDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
              <span>Last Active: {new Date(profile.lastActivity).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-xl border border-gray-200 mb-6 overflow-x-auto">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveSection('overview')}
              className={`px-6 py-4 font-semibold text-sm transition-colors whitespace-nowrap ${
                activeSection === 'overview'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveSection('mentoring')}
              className={`px-6 py-4 font-semibold text-sm transition-colors whitespace-nowrap ${
                activeSection === 'mentoring'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Mentoring
            </button>
            <button
              onClick={() => setActiveSection('programs')}
              className={`px-6 py-4 font-semibold text-sm transition-colors whitespace-nowrap ${
                activeSection === 'programs'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Programs
            </button>
            <button
              onClick={() => setActiveSection('opportunities')}
              className={`px-6 py-4 font-semibold text-sm transition-colors whitespace-nowrap ${
                activeSection === 'opportunities'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Opportunities
            </button>
            <button
              onClick={() => setActiveSection('resources')}
              className={`px-6 py-4 font-semibold text-sm transition-colors whitespace-nowrap ${
                activeSection === 'resources'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Resources Used
            </button>
            <button
              onClick={() => setActiveSection('notes')}
              className={`px-6 py-4 font-semibold text-sm transition-colors whitespace-nowrap ${
                activeSection === 'notes'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Admin Notes
            </button>
          </div>
        </div>

        {/* Content Sections */}
        <div className="space-y-6">
          {/* Overview */}
          {activeSection === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Quick Stats
                </h2>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Programs Enrolled</span>
                    <span className="font-bold text-gray-900">{profile.programs.length}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Opportunities Applied</span>
                    <span className="font-bold text-gray-900">{profile.opportunities.filter(o => o.status === 'Applied').length}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Resources Accessed</span>
                    <span className="font-bold text-gray-900">{profile.resources.length}</span>
                  </div>
                  {profile.oneToOneMentor && (
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Mentoring Sessions</span>
                      <span className="font-bold text-gray-900">
                        {profile.oneToOneMentor.completedSessions} / {profile.oneToOneMentor.totalSessions}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Target className="w-5 h-5" />
                  Engagement Summary
                </h2>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">Course Completion</span>
                      <span className="text-sm font-bold text-gray-900">
                        {profile.programs.filter(p => p.status === 'Completed').length} / {profile.programs.length}
                      </span>
                    </div>
                    <div className="bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full"
                        style={{ width: `${(profile.programs.filter(p => p.status === 'Completed').length / profile.programs.length) * 100}%` }}
                      />
                    </div>
                  </div>
                  {profile.groupPrograms.length > 0 && (
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-600">Webinar Attendance</span>
                        <span className="text-sm font-bold text-gray-900">
                          {profile.groupPrograms.reduce((sum, p) => sum + p.attendance, 0)} sessions
                        </span>
                      </div>
                      <div className="bg-gray-200 rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full" style={{ width: '80%' }} />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Mentoring */}
          {activeSection === 'mentoring' && (
            <div className="space-y-6">
              {/* One-to-One Mentoring */}
              {profile.oneToOneMentor ? (
                <div className="bg-white rounded-xl border border-gray-200 p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    One-to-One Mentoring
                  </h2>
                  <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-gray-900">{profile.oneToOneMentor.name}</h3>
                        <p className="text-sm text-gray-600">{profile.oneToOneMentor.email}</p>
                      </div>
                      <span className="px-3 py-1 bg-green-100 text-green-700 rounded-lg text-sm font-semibold">
                        Active
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-4 mb-4">
                      <div className="bg-white rounded-lg p-4 border border-blue-200">
                        <p className="text-sm text-gray-600 mb-1">Next Session</p>
                        <p className="font-bold text-gray-900">
                          {new Date(profile.oneToOneMentor.nextSession).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </p>
                      </div>
                      <div className="bg-white rounded-lg p-4 border border-blue-200">
                        <p className="text-sm text-gray-600 mb-1">Completed</p>
                        <p className="font-bold text-gray-900">{profile.oneToOneMentor.completedSessions} sessions</p>
                      </div>
                      <div className="bg-white rounded-lg p-4 border border-blue-200">
                        <p className="text-sm text-gray-600 mb-1">Total</p>
                        <p className="font-bold text-gray-900">{profile.oneToOneMentor.totalSessions} sessions</p>
                      </div>
                    </div>

                    <div className="bg-white rounded-lg p-4 border border-blue-200">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-semibold text-gray-700">Progress</span>
                        <span className="text-sm font-bold text-gray-900">
                          {Math.round((profile.oneToOneMentor.completedSessions / profile.oneToOneMentor.totalSessions) * 100)}%
                        </span>
                      </div>
                      <div className="bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full"
                          style={{ width: `${(profile.oneToOneMentor.completedSessions / profile.oneToOneMentor.totalSessions) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-xl border border-gray-200 p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    One-to-One Mentoring
                  </h2>
                  <div className="text-center py-8">
                    <Users className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-600">No one-to-one mentor assigned</p>
                  </div>
                </div>
              )}

              {/* Group Mentoring */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Group Mentoring Programs
                </h2>
                {profile.groupPrograms.length > 0 ? (
                  <div className="space-y-4">
                    {profile.groupPrograms.map((program, idx) => (
                      <div key={idx} className="bg-green-50 border border-green-200 rounded-xl p-6">
                        <h3 className="font-bold text-gray-900 mb-4">{program.name}</h3>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="bg-white rounded-lg p-4 border border-green-200">
                            <p className="text-sm text-gray-600 mb-1">Attended</p>
                            <p className="font-bold text-gray-900">{program.attendance} webinars</p>
                          </div>
                          <div className="bg-white rounded-lg p-4 border border-green-200">
                            <p className="text-sm text-gray-600 mb-1">Attendance Rate</p>
                            <p className="font-bold text-gray-900">
                              {Math.round((program.attendance / program.totalWebinars) * 100)}%
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Users className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-600">Not enrolled in group mentoring</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Programs */}
          {activeSection === 'programs' && (
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <BookOpen className="w-5 h-5" />
                Enrolled Programs
              </h2>
              <div className="space-y-4">
                {profile.programs.map(program => (
                  <div key={program.id} className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-bold text-gray-900">{program.name}</h3>
                          <span className={`px-2.5 py-1 rounded-lg text-xs font-semibold border ${
                            program.status === 'Completed'
                              ? 'bg-green-100 text-green-700 border-green-200'
                              : 'bg-blue-100 text-blue-700 border-blue-200'
                          }`}>
                            {program.status}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded">{program.type}</span>
                          <span>Enrolled: {new Date(program.enrolledDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                        </div>
                      </div>
                      {program.status === 'Completed' && (
                        <CheckCircle className="w-6 h-6 text-green-600" />
                      )}
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-semibold text-gray-700">Progress</span>
                        <span className="text-sm font-bold text-gray-900">{program.progress}%</span>
                      </div>
                      <div className="bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${program.status === 'Completed' ? 'bg-green-500' : 'bg-blue-500'}`}
                          style={{ width: `${program.progress}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Opportunities */}
          {activeSection === 'opportunities' && (
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Target className="w-5 h-5" />
                Opportunities
              </h2>
              <div className="space-y-4">
                {profile.opportunities.map(opp => (
                  <div key={opp.id} className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-bold text-gray-900">{opp.title}</h3>
                          <span className={`px-2.5 py-1 rounded-lg text-xs font-semibold border ${getOpportunityStatusColor(opp.status)}`}>
                            {opp.status}
                          </span>
                        </div>
                        <p className="text-gray-700 mb-2">{opp.organization}</p>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Calendar className="w-4 h-4" />
                          Deadline: {new Date(opp.deadline).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Resources */}
          {activeSection === 'resources' && (
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <BookOpen className="w-5 h-5" />
                Resources Accessed
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {profile.resources.map(resource => (
                  <div key={resource.id} className="border border-gray-200 rounded-xl p-5 hover:shadow-lg transition-all">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
                        {getResourceIcon(resource.type)}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-900 mb-1">{resource.title}</h3>
                        <div className="flex items-center gap-3 text-sm text-gray-600">
                          <span className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded">{resource.type}</span>
                          <span>Accessed: {new Date(resource.lastAccessed).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Admin Notes */}
          {activeSection === 'notes' && (
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Admin Notes
                </h2>
                <button
                  onClick={() => setShowAddNoteModal(true)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold flex items-center gap-2"
                >
                  <Edit className="w-4 h-4" />
                  Add Note
                </button>
              </div>

              <div className="space-y-4">
                {profile.adminNotes.map(note => (
                  <div key={note.id} className="bg-gray-50 border border-gray-200 rounded-xl p-5">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <span className="font-bold text-gray-900">{note.author}</span>
                        <span className="text-sm text-gray-500">
                          {new Date(note.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                        </span>
                      </div>
                    </div>
                    <p className="text-gray-700 leading-relaxed">{note.note}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Add Note Modal */}
        {showAddNoteModal && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowAddNoteModal(false)}>
            <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full" onClick={(e) => e.stopPropagation()}>
              <div className="border-b border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-900">Add Admin Note</h2>
                  <button onClick={() => setShowAddNoteModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>
              <div className="p-6">
                <textarea
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  placeholder="Enter note about this scholar..."
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="bg-gray-50 border-t border-gray-200 p-6 flex justify-end gap-3">
                <button
                  onClick={() => setShowAddNoteModal(false)}
                  className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddNote}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  Save Note
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}