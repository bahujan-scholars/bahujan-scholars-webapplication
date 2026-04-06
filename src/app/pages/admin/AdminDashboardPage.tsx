import { AdminLayout } from '@/app/components/AdminLayout';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { 
  Users, UserCheck, GitMerge, TrendingUp, Eye, 
  CheckCircle, XCircle, FileText, Briefcase, Upload,
  Calendar, ChevronRight, AlertCircle, X, Download,
  Clock, Shield, Award, CheckSquare
} from 'lucide-react';

export default function AdminDashboardPage() {
  const navigate = useNavigate();
  const [selectedApplicant, setSelectedApplicant] = useState<any>(null);
  const [showApprovalModal, setShowApprovalModal] = useState(false);
  const [showRejectionModal, setShowRejectionModal] = useState(false);
  const [approvedApplicant, setApprovedApplicant] = useState<any>(null);
  const [rejectedApplicant, setRejectedApplicant] = useState<any>(null);
  const [rejectionReason, setRejectionReason] = useState('');
  
  // State for managing pending lists
  const [pendingMentors, setPendingMentors] = useState([
    { 
      id: 1, 
      name: 'Dr. Priya Sharma', 
      email: 'priya.sharma@university.edu', 
      discipline: 'Computer Science', 
      area: 'Machine Learning', 
      location: 'USA', 
      date: '2024-01-20', 
      status: 'pending',
      motivation: 'I want to help students from marginalized communities access quality mentorship in machine learning and AI research. Having been a first-generation scholar myself, I understand the unique challenges these students face.',
      cv: 'cv_priya_sharma.pdf',
      availability: 'Weekends, 2-3 hours per week',
      experience: '5 years mentoring graduate students',
      institution: 'Stanford University'
    },
    { 
      id: 2, 
      name: 'Prof. Amit Kumar', 
      email: 'amit.k@iit.ac.in', 
      discipline: 'Physics', 
      area: 'Quantum Computing', 
      location: 'India', 
      date: '2024-01-19', 
      status: 'pending',
      motivation: 'As a first-generation scholar myself, I understand the challenges faced by students from underrepresented communities. I want to give back by mentoring the next generation.',
      cv: 'cv_amit_kumar.pdf',
      availability: 'Flexible, 3-4 hours per week',
      experience: '10 years academic mentoring',
      institution: 'IIT Delhi'
    },
    { 
      id: 3, 
      name: 'Dr. Meera Patel', 
      email: 'meera.p@cambridge.ac.uk', 
      discipline: 'Biology', 
      area: 'Genetics', 
      location: 'UK', 
      date: '2024-01-18', 
      status: 'pending',
      motivation: 'Committed to supporting underrepresented scholars in STEM fields and helping them navigate the academic pathway successfully.',
      cv: 'cv_meera_patel.pdf',
      availability: 'Evenings, 2 hours per week',
      experience: '3 years PhD student mentoring',
      institution: 'University of Cambridge'
    },
  ]);

  const [pendingMentees, setPendingMentees] = useState([
    { 
      id: 1, 
      name: 'Rahul Verma', 
      email: 'rahul.v@student.edu', 
      discipline: 'Engineering', 
      area: 'Robotics', 
      location: 'India', 
      date: '2024-01-21', 
      status: 'pending',
      motivation: 'Seeking guidance for my PhD applications in robotics and autonomous systems. I need help understanding the application process and building a strong research profile.',
      cv: 'cv_rahul_verma.pdf',
      availability: 'Flexible, weekdays preferred',
      educationLevel: 'Masters Student',
      institution: 'Anna University'
    },
    { 
      id: 2, 
      name: 'Sneha Reddy', 
      email: 'sneha.r@undergrad.edu', 
      discipline: 'Mathematics', 
      area: 'Applied Math', 
      location: 'USA', 
      date: '2024-01-20', 
      status: 'pending',
      motivation: 'Need help navigating graduate school applications and understanding what programs would be best suited for my interests in applied mathematics.',
      cv: 'cv_sneha_reddy.pdf',
      availability: 'Weekends, 1-2 hours per week',
      educationLevel: 'Undergraduate',
      institution: 'University of Michigan'
    },
    { 
      id: 3, 
      name: 'Arjun Singh', 
      email: 'arjun.s@college.edu', 
      discipline: 'Chemistry', 
      area: 'Organic Chemistry', 
      location: 'Canada', 
      date: '2024-01-19', 
      status: 'pending',
      motivation: 'Looking for research mentorship and career advice as I work toward completing my PhD in organic chemistry.',
      cv: 'cv_arjun_singh.pdf',
      availability: 'Flexible schedule',
      educationLevel: 'PhD Candidate',
      institution: 'University of Toronto'
    },
  ]);

  // State for recent actions (would come from backend in production)
  const [recentActions, setRecentActions] = useState([
    { id: 1, type: 'approval', action: 'Approved Mentor', name: 'Dr. Anjali Gupta', time: '15 minutes ago' },
    { id: 2, type: 'approval', action: 'Approved Mentee', name: 'Kiran Patel', time: '1 hour ago' },
    { id: 3, type: 'match', action: 'Match Created', name: 'Dr. Gupta ↔ Kiran Patel', time: '1 hour ago' },
    { id: 4, type: 'opportunity', action: 'Opportunity Published', name: 'PhD Fellowship – MIT', time: '3 hours ago' },
  ]);

  const activeMentorships = [
    { id: 1, mentee: 'Kavita Desai', mentor: 'Dr. Anita Rao', program: 'One-on-One', status: 'Active', lifecycle: 'Active', progress: 75, flag: false },
    { id: 2, mentee: 'Ravi Patel', mentor: 'Prof. Suresh Iyer', program: 'One-on-One', status: 'Active', lifecycle: 'Active', progress: 60, flag: false },
    { id: 3, mentee: 'Lakshmi Nair', mentor: 'Dr. Vijay Kumar', program: 'One-on-One', status: 'Needs Attention', lifecycle: 'Active', progress: 30, flag: true },
  ];

  const handleApprove = (applicant: any) => {
    setApprovedApplicant(applicant);
    setShowApprovalModal(true);
    setSelectedApplicant(null);
  };

  const handleReject = (applicant: any) => {
    setRejectedApplicant(applicant);
    setShowRejectionModal(true);
    setSelectedApplicant(null);
  };

  const confirmApproval = () => {
    if (!approvedApplicant) return;

    // Remove from pending list
    if (approvedApplicant.type === 'mentor') {
      setPendingMentors(prev => prev.filter(m => m.id !== approvedApplicant.id));
    } else {
      setPendingMentees(prev => prev.filter(m => m.id !== approvedApplicant.id));
    }

    // Add to recent actions
    const newAction = {
      id: Date.now(),
      type: 'approval',
      action: `Approved ${approvedApplicant.type === 'mentor' ? 'Mentor' : 'Mentee'}`,
      name: approvedApplicant.name,
      time: 'Just now'
    };
    setRecentActions(prev => [newAction, ...prev.slice(0, 3)]);
  };

  const confirmRejection = () => {
    if (!rejectedApplicant || !rejectionReason.trim()) {
      alert('Please provide a reason for rejection');
      return;
    }

    // Remove from pending list
    if (rejectedApplicant.type === 'mentor') {
      setPendingMentors(prev => prev.filter(m => m.id !== rejectedApplicant.id));
    } else {
      setPendingMentees(prev => prev.filter(m => m.id !== rejectedApplicant.id));
    }

    // Close modals and reset
    setShowRejectionModal(false);
    setRejectedApplicant(null);
    setRejectionReason('');
  };

  const handleMatchAndClose = () => {
    confirmApproval();
    setShowApprovalModal(false);
    setApprovedApplicant(null);
    navigate('/admin/matching-system');
  };

  const handleReturnToDashboard = () => {
    confirmApproval();
    setShowApprovalModal(false);
    setApprovedApplicant(null);
  };

  // Calculate total pending approvals
  const totalPendingApprovals = pendingMentors.length + pendingMentees.length;

  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Manage approvals, mentorships, and platform content</p>
        </div>

        {/* Top Metric Cards - REORDERED with Pending Approvals First */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {/* PRIORITY 1: Pending Approvals - HIGHLIGHTED */}
          <div className="bg-white rounded-xl border-2 border-amber-400 p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-amber-600" />
              </div>
              <span className="text-2xl font-bold text-gray-900">{totalPendingApprovals}</span>
            </div>
            <h3 className="text-sm font-semibold text-amber-700 mb-1">Pending Approvals</h3>
            <p className="text-xs text-amber-600 font-medium">⚠️ Action Required</p>
            <p className="text-xs text-gray-500 mt-1">Approvals unblock mentoring & matching</p>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <span className="text-2xl font-bold text-gray-900">2,847</span>
            </div>
            <h3 className="text-sm font-medium text-gray-600 mb-1">Total Users</h3>
            <p className="text-xs text-green-600 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              +12.5% from last month
            </p>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <GitMerge className="w-6 h-6 text-green-600" />
              </div>
              <span className="text-2xl font-bold text-gray-900">156</span>
            </div>
            <h3 className="text-sm font-medium text-gray-600 mb-1">Active Mentorships</h3>
            <p className="text-xs text-green-600 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              +8 this month
            </p>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
              <span className="text-2xl font-bold text-gray-900">82%</span>
            </div>
            <h3 className="text-sm font-medium text-gray-600 mb-1">Completion Rate</h3>
            <p className="text-xs text-purple-600">Above target</p>
          </div>
        </div>

        {/* Recent Admin Actions Panel - NEW */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-200 p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <Clock className="w-5 h-5 text-blue-600" />
              Recent Admin Actions
            </h2>
            <span className="text-xs text-gray-500">Last 24 hours</span>
          </div>
          <div className="grid md:grid-cols-4 gap-4">
            {recentActions.map((action) => (
              <div key={action.id} className="bg-white rounded-lg p-3 border border-gray-200">
                <div className="flex items-start gap-2">
                  {action.type === 'approval' && <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />}
                  {action.type === 'match' && <GitMerge className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />}
                  {action.type === 'opportunity' && <Briefcase className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />}
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-gray-900">{action.action}</p>
                    <p className="text-xs text-gray-600 truncate">{action.name}</p>
                    <p className="text-xs text-gray-400 mt-1">{action.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pending Approvals Section - ENHANCED BUTTONS */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {/* Pending Mentor Approvals */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Pending Mentor Approvals</h2>
              <Link
                to="/admin/pending-mentors"
                className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
              >
                View All
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="space-y-3">
              {pendingMentors.map((mentor) => (
                <div key={mentor.id} className="p-4 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{mentor.name}</h3>
                      <p className="text-sm text-gray-600">{mentor.email}</p>
                    </div>
                    <span className="text-xs bg-amber-100 text-amber-700 px-2 py-1 rounded font-medium">
                      Pending
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs text-gray-600 mb-3">
                    <div><strong>Discipline:</strong> {mentor.discipline}</div>
                    <div><strong>Location:</strong> {mentor.location}</div>
                  </div>
                  
                  {/* ENHANCED BUTTON LAYOUT */}
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() => setSelectedApplicant({ ...mentor, type: 'mentor' })}
                      className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                    >
                      <Eye className="w-4 h-4" />
                      Review Application
                    </button>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => handleApprove(mentor)}
                        className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
                      >
                        <CheckCircle className="w-4 h-4" />
                        Approve
                      </button>
                      <button 
                        onClick={() => handleReject(mentor)}
                        className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium"
                      >
                        <XCircle className="w-4 h-4" />
                        Reject
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pending Mentee Applications */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Pending Mentee Applications</h2>
              <Link
                to="/admin/pending-mentees"
                className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
              >
                View All
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="space-y-3">
              {pendingMentees.map((mentee) => (
                <div key={mentee.id} className="p-4 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{mentee.name}</h3>
                      <p className="text-sm text-gray-600">{mentee.email}</p>
                    </div>
                    <span className="text-xs bg-amber-100 text-amber-700 px-2 py-1 rounded font-medium">
                      Pending
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs text-gray-600 mb-3">
                    <div><strong>Discipline:</strong> {mentee.discipline}</div>
                    <div><strong>Location:</strong> {mentee.location}</div>
                  </div>
                  
                  {/* ENHANCED BUTTON LAYOUT */}
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() => setSelectedApplicant({ ...mentee, type: 'mentee' })}
                      className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                    >
                      <Eye className="w-4 h-4" />
                      Review Application
                    </button>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => handleApprove(mentee)}
                        className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
                      >
                        <CheckCircle className="w-4 h-4" />
                        Approve
                      </button>
                      <button 
                        onClick={() => handleReject(mentee)}
                        className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium"
                      >
                        <XCircle className="w-4 h-4" />
                        Reject
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Active Mentorships & Monthly Progress */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {/* Active Mentorships Status - ENHANCED WITH LIFECYCLE BADGES */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Active Mentorships Status</h2>
              <Link
                to="/admin/active-mentorships"
                className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
              >
                View All
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="space-y-4">
              {activeMentorships.map((mentorship) => (
                <div key={mentorship.id} className={`p-4 rounded-lg border-2 ${
                  mentorship.flag 
                    ? 'bg-red-50 border-red-200' 
                    : 'bg-gray-50 border-gray-200'
                }`}>
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{mentorship.mentee}</h3>
                      <p className="text-sm text-gray-600">↔ Mentor: {mentorship.mentor}</p>
                    </div>
                    <div className="flex flex-col gap-1 items-end">
                      {/* LIFECYCLE STATUS BADGE */}
                      <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded font-medium">
                        {mentorship.lifecycle}
                      </span>
                      <span className={`text-xs px-2 py-1 rounded font-medium ${
                        mentorship.status === 'Active' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {mentorship.status}
                      </span>
                    </div>
                  </div>
                  <div className="mb-3">
                    <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                      <span>Progress</span>
                      <span className="font-medium">{mentorship.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          mentorship.progress >= 60 ? 'bg-green-600' : 'bg-amber-600'
                        }`} 
                        style={{ width: `${mentorship.progress}%` }}
                      ></div>
                    </div>
                  </div>
                  
                  {/* QUICK ACTION FOR AT-RISK MENTORSHIPS */}
                  {mentorship.flag && (
                    <Link
                      to={`/admin/mentorship/${mentorship.id}`}
                      className="flex items-center justify-center gap-1 w-full px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium"
                    >
                      <AlertCircle className="w-4 h-4" />
                      View Progress Details
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Monthly Mentee Progress */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Monthly Mentee Progress</h2>
              <Link
                to="/admin/progress-tracking"
                className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
              >
                View Tracker
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                  <div className="text-2xl font-bold text-green-700 mb-1">128</div>
                  <div className="text-xs text-green-600 font-medium">On Track</div>
                </div>
                <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
                  <div className="text-2xl font-bold text-amber-700 mb-1">24</div>
                  <div className="text-xs text-amber-600 font-medium">Needs Support</div>
                </div>
                <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                  <div className="text-2xl font-bold text-red-700 mb-1">4</div>
                  <div className="text-xs text-red-600 font-medium">At Risk</div>
                </div>
              </div>

              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <h3 className="text-sm font-semibold text-blue-900 mb-2">Recent Feedback Submissions</h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-700">Dr. Anita Rao</span>
                    <span className="text-gray-500 text-xs">2 hours ago</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-700">Prof. Suresh Iyer</span>
                    <span className="text-gray-500 text-xs">5 hours ago</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-700">Dr. Vijay Kumar</span>
                    <span className="text-gray-500 text-xs">1 day ago</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Latest Opportunities & Recent Uploads */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Latest Opportunities */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <Briefcase className="w-5 h-5" />
                Latest Opportunities
              </h2>
              <Link
                to="/admin/opportunities"
                className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
              >
                Manage
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="space-y-3">
              <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 text-sm">PhD Fellowship in AI Research</h3>
                    <p className="text-xs text-gray-600">MIT</p>
                  </div>
                  <span className="text-xs px-2 py-1 rounded font-medium bg-green-100 text-green-700">
                    Active
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                    Fellowship
                  </span>
                  <span className="text-xs text-gray-500 flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    2024-03-15
                  </span>
                </div>
              </div>

              <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 text-sm">Postdoc Position in Quantum Physics</h3>
                    <p className="text-xs text-gray-600">Stanford University</p>
                  </div>
                  <span className="text-xs px-2 py-1 rounded font-medium bg-green-100 text-green-700">
                    Active
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                    Postdoc
                  </span>
                  <span className="text-xs text-gray-500 flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    2024-04-01
                  </span>
                </div>
              </div>

              <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 text-sm">Research Grant for Social Sciences</h3>
                    <p className="text-xs text-gray-600">NSF</p>
                  </div>
                  <span className="text-xs px-2 py-1 rounded font-medium bg-amber-100 text-amber-700">
                    Pending Review
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                    Grant
                  </span>
                  <span className="text-xs text-gray-500 flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    2024-03-20
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Document Uploads */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <Upload className="w-5 h-5" />
                Recent Document Uploads
              </h2>
              <Link
                to="/admin/repository-management"
                className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
              >
                Repository
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="space-y-3">
              <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FileText className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 text-sm truncate">Comprehensive Exam Sample - CS</h3>
                    <p className="text-xs text-gray-600">by Dr. Sharma</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded">
                        Exam Paper
                      </span>
                      <span className="text-xs text-gray-500">2024-01-22</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FileText className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 text-sm truncate">Research Proposal Template</h3>
                    <p className="text-xs text-gray-600">by Prof. Kumar</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded">
                        Template
                      </span>
                      <span className="text-xs text-gray-500">2024-01-21</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FileText className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 text-sm truncate">Conference Presentation Guide</h3>
                    <p className="text-xs text-gray-600">by Admin</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded">
                        Guide
                      </span>
                      <span className="text-xs text-gray-500">2024-01-20</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT DRAWER - Application Review */}
        {selectedApplicant && (
          <div className="fixed inset-0 bg-black/50 z-50 flex justify-end" onClick={() => setSelectedApplicant(null)}>
            <div 
              className="w-full max-w-2xl bg-white shadow-2xl overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between z-10">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Application Review</h2>
                  <p className="text-sm text-gray-600">
                    {selectedApplicant.type === 'mentor' ? 'Mentor Application' : 'Mentee Application'}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedApplicant(null)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-6">
                {/* Personal Details */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <Users className="w-5 h-5 text-blue-600" />
                    Personal Details
                  </h3>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs text-gray-500">Name</p>
                        <p className="font-medium">{selectedApplicant.name}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Email</p>
                        <p className="font-medium">{selectedApplicant.email}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Location</p>
                        <p className="font-medium">{selectedApplicant.location}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Applied Date</p>
                        <p className="font-medium">{selectedApplicant.date}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Academic Background */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <Award className="w-5 h-5 text-purple-600" />
                    Academic Background
                  </h3>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                    <div>
                      <p className="text-xs text-gray-500">Discipline</p>
                      <p className="font-medium">{selectedApplicant.discipline}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Area of Study</p>
                      <p className="font-medium">{selectedApplicant.area}</p>
                    </div>
                    {selectedApplicant.type === 'mentee' && (
                      <div>
                        <p className="text-xs text-gray-500">Education Level</p>
                        <p className="font-medium">{selectedApplicant.educationLevel}</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Motivation Statement */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Motivation Statement</h3>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-gray-700 leading-relaxed">{selectedApplicant.motivation}</p>
                  </div>
                </div>

                {/* CV / Documents */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-green-600" />
                    Documents
                  </h3>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                          <FileText className="w-5 h-5 text-green-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{selectedApplicant.cv}</p>
                          <p className="text-xs text-gray-500">Curriculum Vitae</p>
                        </div>
                      </div>
                      <button className="p-2 hover:bg-white rounded-lg transition-colors">
                        <Download className="w-5 h-5 text-gray-600" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Availability */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-amber-600" />
                    Availability
                  </h3>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-gray-700">{selectedApplicant.availability}</p>
                  </div>
                </div>

                {/* Experience (for mentors) */}
                {selectedApplicant.type === 'mentor' && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Mentoring Experience</h3>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <p className="text-gray-700">{selectedApplicant.experience}</p>
                    </div>
                  </div>
                )}

                {/* Applied Role */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <Shield className="w-5 h-5 text-blue-600" />
                    Applied Role
                  </h3>
                  <div className="bg-blue-50 rounded-lg p-4">
                    <p className="font-semibold text-blue-900 text-lg capitalize">{selectedApplicant.type}</p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="sticky bottom-0 bg-white border-t border-gray-200 pt-6 pb-2 -mx-6 px-6 space-y-3">
                  <button
                    onClick={() => handleApprove(selectedApplicant)}
                    className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold"
                  >
                    <CheckCircle className="w-5 h-5" />
                    Approve Application
                  </button>
                  <div className="flex gap-3">
                    <button 
                      onClick={() => handleReject(selectedApplicant)}
                      className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-semibold"
                    >
                      <XCircle className="w-5 h-5" />
                      Reject
                    </button>
                    <button
                      onClick={() => setSelectedApplicant(null)}
                      className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-semibold"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* APPROVAL CONFIRMATION MODAL */}
        {showApprovalModal && approvedApplicant && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Approved Successfully!</h2>
                <p className="text-gray-600">
                  {approvedApplicant.name} has been approved as a {approvedApplicant.type}.
                </p>
                <p className="text-sm text-gray-500 mt-2">
                  What would you like to do next?
                </p>
              </div>

              <div className="space-y-3">
                <button
                  onClick={handleMatchAndClose}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                >
                  <GitMerge className="w-5 h-5" />
                  Assign to Mentor–Mentee Matching
                </button>
                <button
                  onClick={handleReturnToDashboard}
                  className="w-full px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-semibold"
                >
                  Return to Dashboard
                </button>
              </div>
            </div>
          </div>
        )}

        {/* REJECTION CONFIRMATION MODAL */}
        {showRejectionModal && rejectedApplicant && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <XCircle className="w-8 h-8 text-red-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Reject Application</h2>
                <p className="text-gray-600">
                  Are you sure you want to reject {rejectedApplicant.name}'s application as a {rejectedApplicant.type}?
                </p>
                <p className="text-sm text-gray-500 mt-2">
                  Please provide a reason for rejection:
                </p>
                <textarea
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-lg mt-2"
                  placeholder="Enter rejection reason..."
                />
              </div>

              <div className="space-y-3">
                <button
                  onClick={confirmRejection}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-semibold"
                >
                  <XCircle className="w-5 h-5" />
                  Confirm Rejection
                </button>
                <button
                  onClick={() => setShowRejectionModal(false)}
                  className="w-full px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-semibold"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}