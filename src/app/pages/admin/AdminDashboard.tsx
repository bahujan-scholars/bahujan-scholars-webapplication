import { AdminLayout } from '@/app/components/AdminLayout';
import { Link } from 'react-router-dom';
import { 
  Users, UserCheck, GitMerge, TrendingUp, Eye, 
  CheckCircle, XCircle, FileText, Briefcase, Upload,
  Calendar, ChevronRight
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { adminAPI } from '@/app/utils/api';
import { toast } from 'sonner';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    pendingMentors: 0,
    pendingMentees: 0,
    approvedMentors: 0,
    approvedMentees: 0,
    communityMembers: 0,
    directoryMembers: 0
  });
  const [loading, setLoading] = useState(true);

  // Fetch real stats from API
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await adminAPI.getStats();
        if (response.success) {
          setStats(response.stats);
        } else {
          toast.error('Failed to load statistics');
        }
      } catch (error) {
        console.error('Error fetching stats:', error);
        toast.error('Failed to load dashboard statistics');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const pendingApprovals = stats.pendingMentors + stats.pendingMentees;
  const activeMentorships = stats.approvedMentors; // Approximation

  // Mock data for detailed lists (these would come from separate API calls in production)
  const pendingMentors = [
    { id: 1, name: 'Dr. Priya Sharma', email: 'priya.sharma@university.edu', discipline: 'Computer Science', area: 'Machine Learning', location: 'USA', date: '2024-01-20', status: 'pending' },
    { id: 2, name: 'Prof. Amit Kumar', email: 'amit.k@iit.ac.in', discipline: 'Physics', area: 'Quantum Computing', location: 'India', date: '2024-01-19', status: 'pending' },
    { id: 3, name: 'Dr. Meera Patel', email: 'meera.p@cambridge.ac.uk', discipline: 'Biology', area: 'Genetics', location: 'UK', date: '2024-01-18', status: 'pending' },
  ];

  const pendingMentees = [
    { id: 1, name: 'Rahul Verma', email: 'rahul.v@student.edu', discipline: 'Engineering', area: 'Robotics', location: 'India', date: '2024-01-21', status: 'pending' },
    { id: 2, name: 'Sneha Reddy', email: 'sneha.r@undergrad.edu', discipline: 'Mathematics', area: 'Applied Math', location: 'USA', date: '2024-01-20', status: 'pending' },
    { id: 3, name: 'Arjun Singh', email: 'arjun.s@college.edu', discipline: 'Chemistry', area: 'Organic Chemistry', location: 'Canada', date: '2024-01-19', status: 'pending' },
  ];

  const activeMentorshipsData = [
    { id: 1, mentee: 'Kavita Desai', mentor: 'Dr. Anita Rao', program: 'One-on-One', status: 'On Track', progress: 75 },
    { id: 2, mentee: 'Ravi Patel', mentor: 'Prof. Suresh Iyer', program: 'One-on-One', status: 'On Track', progress: 60 },
    { id: 3, mentee: 'Lakshmi Nair', mentor: 'Dr. Vijay Kumar', program: 'One-on-One', status: 'Needs Attention', progress: 30 },
  ];

  const recentOpportunities = [
    { id: 1, title: 'PhD Fellowship in AI Research', type: 'Fellowship', institution: 'MIT', deadline: '2024-03-15', status: 'Active' },
    { id: 2, title: 'Postdoc Position in Quantum Physics', type: 'Postdoc', institution: 'Stanford University', deadline: '2024-04-01', status: 'Active' },
    { id: 3, title: 'Research Grant for Social Sciences', type: 'Grant', institution: 'NSF', deadline: '2024-03-20', status: 'Pending Review' },
  ];

  const recentUploads = [
    { id: 1, title: 'Comprehensive Exam Sample - CS', type: 'Exam Paper', uploader: 'Dr. Sharma', date: '2024-01-22' },
    { id: 2, title: 'Research Proposal Template', type: 'Template', uploader: 'Prof. Kumar', date: '2024-01-21' },
    { id: 3, title: 'Conference Presentation Guide', type: 'Guide', uploader: 'Admin', date: '2024-01-20' },
  ];

  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Manage approvals, mentorships, and platform content</p>
        </div>

        {/* Top Metric Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <span className="text-2xl font-bold text-gray-900">
                {loading ? '...' : stats.totalUsers}
              </span>
            </div>
            <h3 className="text-sm font-medium text-gray-600 mb-1">Total Users</h3>
            <p className="text-xs text-gray-500">
              {stats.approvedMentors} mentors • {stats.approvedMentees} mentees
            </p>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                <UserCheck className="w-6 h-6 text-amber-600" />
              </div>
              <span className="text-2xl font-bold text-gray-900">
                {loading ? '...' : pendingApprovals}
              </span>
            </div>
            <h3 className="text-sm font-medium text-gray-600 mb-1">Pending Approvals</h3>
            <p className="text-xs text-amber-600">
              {stats.pendingMentors} mentors • {stats.pendingMentees} mentees
            </p>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <GitMerge className="w-6 h-6 text-green-600" />
              </div>
              <span className="text-2xl font-bold text-gray-900">
                {loading ? '...' : activeMentorships}
              </span>
            </div>
            <h3 className="text-sm font-medium text-gray-600 mb-1">Active Mentors</h3>
            <p className="text-xs text-green-600">Approved and ready</p>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
              <span className="text-2xl font-bold text-gray-900">
                {loading ? '...' : stats.directoryMembers}
              </span>
            </div>
            <h3 className="text-sm font-medium text-gray-600 mb-1">Directory Members</h3>
            <p className="text-xs text-purple-600">Total in directory</p>
          </div>
        </div>

        {/* Pending Approvals Section */}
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
                  <div className="flex gap-2">
                    <Link
                      to={`/admin/pending-mentors/${mentor.id}`}
                      className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                    >
                      <Eye className="w-4 h-4" />
                      Review
                    </Link>
                    <button className="flex items-center justify-center gap-1 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm">
                      <CheckCircle className="w-4 h-4" />
                    </button>
                    <button className="flex items-center justify-center gap-1 px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm">
                      <XCircle className="w-4 h-4" />
                    </button>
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
                  <div className="flex gap-2">
                    <Link
                      to={`/admin/pending-mentees/${mentee.id}`}
                      className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                    >
                      <Eye className="w-4 h-4" />
                      Review
                    </Link>
                    <button className="flex items-center justify-center gap-1 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm">
                      <CheckCircle className="w-4 h-4" />
                    </button>
                    <button className="flex items-center justify-center gap-1 px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm">
                      <XCircle className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Active Mentorships & Monthly Progress */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {/* Active Mentorships Status */}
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
              {activeMentorshipsData.map((mentorship) => (
                <div key={mentorship.id} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{mentorship.mentee}</h3>
                      <p className="text-sm text-gray-600">Mentor: {mentorship.mentor}</p>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded font-medium ${
                      mentorship.status === 'On Track' 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {mentorship.status}
                    </span>
                  </div>
                  <div className="mb-2">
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
                </div>
              ))}
            </div>
          </div>

          {/* Monthly Mentee Progress */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Monthly Mentee Progress</h2>
              <Link
                to="/admin/feedback-tracker"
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
                  <div className="text-xs text-green-600">On Track</div>
                </div>
                <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
                  <div className="text-2xl font-bold text-amber-700 mb-1">24</div>
                  <div className="text-xs text-amber-600">Needs Support</div>
                </div>
                <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                  <div className="text-2xl font-bold text-red-700 mb-1">4</div>
                  <div className="text-xs text-red-600">At Risk</div>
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
              {recentOpportunities.map((opp) => (
                <div key={opp.id} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 text-sm">{opp.title}</h3>
                      <p className="text-xs text-gray-600">{opp.institution}</p>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded font-medium ${
                      opp.status === 'Active' 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-amber-100 text-amber-700'
                    }`}>
                      {opp.status}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                      {opp.type}
                    </span>
                    <span className="text-xs text-gray-500 flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {opp.deadline}
                    </span>
                  </div>
                </div>
              ))}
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
                to="/admin/repository"
                className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
              >
                Repository
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="space-y-3">
              {recentUploads.map((upload) => (
                <div key={upload.id} className="p-4 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <FileText className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 text-sm truncate">{upload.title}</h3>
                      <p className="text-xs text-gray-600">by {upload.uploader}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded">
                          {upload.type}
                        </span>
                        <span className="text-xs text-gray-500">{upload.date}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}