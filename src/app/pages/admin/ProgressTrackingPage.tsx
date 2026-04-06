import { AdminLayout } from '@/app/components/AdminLayout';
import { useState } from 'react';
import { 
  TrendingUp, TrendingDown, Users, Target, Eye, ChevronRight, 
  AlertCircle, CheckCircle, BarChart3, LineChart as LineChartIcon
} from 'lucide-react';
import { 
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell 
} from 'recharts';
import { Link } from 'react-router-dom';

interface ScholarProgress {
  id: string;
  mentee: string;
  mentor: string;
  discipline: string;
  currentMilestone: string;
  completionPercent: number;
  lastActivity: string;
  riskLevel: 'low' | 'medium' | 'high';
}

export default function ProgressTrackingPage() {
  const [selectedDiscipline, setSelectedDiscipline] = useState('all');
  const [selectedCountry, setSelectedCountry] = useState('all');

  const scholars: ScholarProgress[] = [
    {
      id: '1',
      mentee: 'Amit Singh',
      mentor: 'Dr. Aisha Patel',
      discipline: 'Computer Science',
      currentMilestone: 'Research Proposal',
      completionPercent: 67,
      lastActivity: '2024-01-20',
      riskLevel: 'low'
    },
    {
      id: '2',
      mentee: 'Neha Desai',
      mentor: 'Prof. Rajesh Kumar',
      discipline: 'Physics',
      currentMilestone: 'PhD Application',
      completionPercent: 83,
      lastActivity: '2024-01-18',
      riskLevel: 'low'
    },
    {
      id: '3',
      mentee: 'Rohan Verma',
      mentor: 'Dr. Priya Sharma',
      discipline: 'Biology',
      currentMilestone: 'Statement of Purpose',
      completionPercent: 25,
      lastActivity: '2024-01-08',
      riskLevel: 'medium'
    },
    {
      id: '4',
      mentee: 'Anjali Rao',
      mentor: 'Dr. Vikram Mehta',
      discipline: 'Mathematics',
      currentMilestone: 'University Selection',
      completionPercent: 33,
      lastActivity: '2023-12-10',
      riskLevel: 'high'
    },
    {
      id: '5',
      mentee: 'Kiran Deshmukh',
      mentor: 'Dr. Sunita Yadav',
      discipline: 'Sociology',
      currentMilestone: 'Program Completed',
      completionPercent: 100,
      lastActivity: '2024-01-15',
      riskLevel: 'low'
    }
  ];

  // Mock data for charts
  const progressOverTime = [
    { month: 'Sep', active: 45, completed: 5, atRisk: 3 },
    { month: 'Oct', active: 52, completed: 8, atRisk: 4 },
    { month: 'Nov', active: 58, completed: 12, atRisk: 5 },
    { month: 'Dec', active: 62, completed: 18, atRisk: 4 },
    { month: 'Jan', active: 68, completed: 24, atRisk: 6 }
  ];

  const statusDistribution = [
    { status: 'On Track', count: 98, fill: '#10b981' },
    { status: 'Needs Attention', count: 32, fill: '#f59e0b' },
    { status: 'At Risk', count: 12, fill: '#ef4444' }
  ];

  const disciplineOutcomes = [
    { discipline: 'CS', completed: 45, active: 38, atRisk: 5 },
    { discipline: 'Physics', completed: 32, active: 28, atRisk: 3 },
    { discipline: 'Biology', completed: 28, active: 24, atRisk: 4 },
    { discipline: 'Math', completed: 24, active: 22, atRisk: 2 },
    { discipline: 'Sociology', completed: 18, active: 15, atRisk: 1 }
  ];

  const countryOutcomes = [
    { country: 'India', mentees: 85 },
    { country: 'USA', mentees: 42 },
    { country: 'UK', mentees: 38 },
    { country: 'Canada', mentees: 28 },
    { country: 'Australia', mentees: 22 }
  ];

  const COLORS = ['#10b981', '#f59e0b', '#ef4444'];

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low': return 'bg-green-100 text-green-700 border-green-200';
      case 'medium': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'high': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Progress Tracking & Analytics</h1>
          <p className="text-gray-600 mt-2">Evaluate program outcomes, scholar progress, and long-term effectiveness</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">Avg Completion Rate</h3>
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900">78%</p>
            <p className="text-xs text-green-600 mt-1">+5% from last quarter</p>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">Avg Time to Milestone</h3>
              <Target className="w-5 h-5 text-blue-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900">6.2 wks</p>
            <p className="text-xs text-blue-600 mt-1">Within target range</p>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">% At Risk</h3>
              <AlertCircle className="w-5 h-5 text-red-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900">8%</p>
            <p className="text-xs text-red-600 mt-1">12 mentorships need intervention</p>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">Active vs Completed</h3>
              <Users className="w-5 h-5 text-purple-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900">142 : 87</p>
            <p className="text-xs text-purple-600 mt-1">62% active rate</p>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Progress Over Time - Line Chart */}
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Progress Over Time</h3>
                <p className="text-sm text-gray-600">Monthly trend analysis</p>
              </div>
              <LineChartIcon className="w-5 h-5 text-gray-400" />
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={progressOverTime}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#6b7280" style={{ fontSize: '12px' }} />
                <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    fontSize: '12px'
                  }} 
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Line type="monotone" dataKey="active" stroke="#3b82f6" strokeWidth={2} name="Active" />
                <Line type="monotone" dataKey="completed" stroke="#10b981" strokeWidth={2} name="Completed" />
                <Line type="monotone" dataKey="atRisk" stroke="#ef4444" strokeWidth={2} name="At Risk" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Status Distribution - Pie Chart */}
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Status Distribution</h3>
                <p className="text-sm text-gray-600">Current mentorship health</p>
              </div>
              <BarChart3 className="w-5 h-5 text-gray-400" />
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={statusDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ status, count }) => `${status}: ${count}`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="count"
                >
                  {statusDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    fontSize: '12px'
                  }} 
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Discipline-wise Outcomes - Bar Chart */}
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Discipline-wise Outcomes</h3>
                <p className="text-sm text-gray-600">Performance by academic track</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={disciplineOutcomes}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="discipline" stroke="#6b7280" style={{ fontSize: '12px' }} />
                <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    fontSize: '12px'
                  }} 
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="completed" fill="#10b981" name="Completed" />
                <Bar dataKey="active" fill="#3b82f6" name="Active" />
                <Bar dataKey="atRisk" fill="#ef4444" name="At Risk" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Country-wise Outcomes - Bar Chart */}
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Country-wise Distribution</h3>
                <p className="text-sm text-gray-600">Geographic reach</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={countryOutcomes} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis type="number" stroke="#6b7280" style={{ fontSize: '12px' }} />
                <YAxis dataKey="country" type="category" stroke="#6b7280" style={{ fontSize: '12px' }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    fontSize: '12px'
                  }} 
                />
                <Bar dataKey="mentees" fill="#6366f1" name="Mentees" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <select 
              value={selectedDiscipline}
              onChange={(e) => setSelectedDiscipline(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Disciplines</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Physics">Physics</option>
              <option value="Biology">Biology</option>
              <option value="Mathematics">Mathematics</option>
              <option value="Sociology">Sociology</option>
            </select>

            <select 
              value={selectedCountry}
              onChange={(e) => setSelectedCountry(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Countries</option>
              <option value="India">India</option>
              <option value="USA">USA</option>
              <option value="UK">UK</option>
              <option value="Canada">Canada</option>
              <option value="Australia">Australia</option>
            </select>

            <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium">
              Clear Filters
            </button>
          </div>
        </div>

        {/* Scholar Progress Table */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Scholar Progress Table</h3>
            <p className="text-sm text-gray-600">Detailed view of individual mentee progress</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Mentee
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Mentor
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Discipline
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Current Milestone
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Completion %
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Last Activity
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Risk Level
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {scholars.map((scholar) => (
                  <tr key={scholar.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{scholar.mentee}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-600">{scholar.mentor}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-600">{scholar.discipline}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{scholar.currentMilestone}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${
                              scholar.completionPercent >= 70 ? 'bg-green-500' :
                              scholar.completionPercent >= 40 ? 'bg-amber-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${scholar.completionPercent}%` }}
                          />
                        </div>
                        <span className="text-sm font-semibold text-gray-900">{scholar.completionPercent}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-600">{new Date(scholar.lastActivity).toLocaleDateString()}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-3 py-1 text-xs font-medium rounded-full border ${getRiskColor(scholar.riskLevel)}`}>
                        {scholar.riskLevel}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Link
                        to={`/admin/scholar-progress/${scholar.id}`}
                        className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700"
                      >
                        <Eye className="w-4 h-4" />
                        View Details
                        <ChevronRight className="w-4 h-4" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
