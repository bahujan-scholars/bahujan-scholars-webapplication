import { AdminLayout } from '@/app/components/AdminLayout';
import { useState } from 'react';
import {
  TrendingUp, TrendingDown, Users, Target, BookOpen, Award,
  Download, Calendar, ChevronDown, AlertCircle, CheckCircle,
  BarChart3, PieChart, Globe, GraduationCap, Activity
} from 'lucide-react';
import {
  LineChart, Line, BarChart, Bar, PieChart as RePieChart, Pie, Cell,
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer
} from 'recharts';

type DateRange = '7d' | '30d' | '90d' | '1y' | 'all';
type ExportFormat = 'pdf' | 'csv';

// Mock Data
const scholarGrowthData = [
  { month: 'Jul', scholars: 45, active: 38 },
  { month: 'Aug', scholars: 58, active: 52 },
  { month: 'Sep', scholars: 72, active: 65 },
  { month: 'Oct', scholars: 89, active: 78 },
  { month: 'Nov', scholars: 105, active: 92 },
  { month: 'Dec', scholars: 118, active: 103 },
  { month: 'Jan', scholars: 135, active: 118 },
];

const engagementByStageData = [
  { stage: 'Undergrad', active: 25, inactive: 5 },
  { stage: 'Masters', active: 42, inactive: 8 },
  { stage: 'PhD', active: 38, inactive: 12 },
  { stage: 'Postdoc', active: 13, inactive: 2 },
];

const mentorshipData = [
  { month: 'Jul', active: 32, paused: 3, completed: 5 },
  { month: 'Aug', active: 41, paused: 4, completed: 7 },
  { month: 'Sep', active: 48, paused: 5, completed: 9 },
  { month: 'Oct', active: 55, paused: 4, completed: 12 },
  { month: 'Nov', active: 62, paused: 6, completed: 14 },
  { month: 'Dec', active: 68, paused: 5, completed: 18 },
  { month: 'Jan', active: 75, paused: 7, completed: 21 },
];

const programParticipationData = [
  { name: 'One-to-One Mentoring', value: 75, color: '#3B82F6' },
  { name: 'Group Webinars', value: 62, color: '#8B5CF6' },
  { name: 'Courses', value: 48, color: '#10B981' },
  { name: 'Workshops', value: 35, color: '#F59E0B' },
];

const courseCompletionData = [
  { course: 'Research Methods', enrolled: 45, completed: 36, dropped: 9 },
  { course: 'Academic Writing', enrolled: 38, completed: 32, dropped: 6 },
  { course: 'Grant Writing', enrolled: 42, completed: 25, dropped: 17 },
  { course: 'Job Market Prep', enrolled: 28, completed: 22, dropped: 6 },
];

const opportunityEngagementData = [
  { month: 'Jul', discovered: 12, published: 8, views: 245, clicks: 67 },
  { month: 'Aug', discovered: 15, published: 11, views: 312, clicks: 89 },
  { month: 'Sep', discovered: 18, published: 14, views: 398, clicks: 124 },
  { month: 'Oct', discovered: 22, published: 17, views: 456, clicks: 152 },
  { month: 'Nov', discovered: 19, published: 15, views: 428, clicks: 138 },
  { month: 'Dec', discovered: 24, published: 19, views: 512, clicks: 176 },
  { month: 'Jan', discovered: 21, published: 16, views: 489, clicks: 168 },
];

const geographicDistribution = [
  { region: 'North America', scholars: 52, color: '#3B82F6' },
  { region: 'Europe', scholars: 28, color: '#8B5CF6' },
  { region: 'Asia', scholars: 38, color: '#10B981' },
  { region: 'Other', scholars: 17, color: '#F59E0B' },
];

const disciplineDistribution = [
  { discipline: 'Social Sciences', count: 42 },
  { discipline: 'STEM', count: 38 },
  { discipline: 'Humanities', count: 28 },
  { discipline: 'Education', count: 15 },
  { discipline: 'Arts', count: 12 },
];

interface KPICard {
  title: string;
  value: string | number;
  change: number;
  icon: any;
  color: string;
}

const COLORS = ['#3B82F6', '#8B5CF6', '#10B981', '#F59E0B', '#EF4444'];

export default function ReportsAnalyticsPage() {
  const [activeTab, setActiveTab] = useState<'scholars' | 'mentorship' | 'programs' | 'opportunities' | 'equity'>('scholars');
  const [dateRange, setDateRange] = useState<DateRange>('30d');
  const [showExportModal, setShowExportModal] = useState(false);
  const [exportFormat, setExportFormat] = useState<ExportFormat>('pdf');
  const [toastMessage, setToastMessage] = useState('');

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const handleExport = () => {
    showToast(`📥 Exporting report as ${exportFormat.toUpperCase()}...`);
    setShowExportModal(false);
    // Simulate export
    setTimeout(() => {
      showToast(`✅ Report exported successfully!`);
    }, 2000);
  };

  // KPI Data
  const kpiCards: KPICard[] = [
    {
      title: 'Total Scholars',
      value: 135,
      change: 14.3,
      icon: Users,
      color: 'blue'
    },
    {
      title: 'Active Scholars',
      value: 118,
      change: 8.7,
      icon: Activity,
      color: 'green'
    },
    {
      title: 'Active Mentorships',
      value: 75,
      change: 10.3,
      icon: Target,
      color: 'purple'
    },
    {
      title: 'Program Participation',
      value: '87%',
      change: 5.2,
      icon: Award,
      color: 'amber'
    },
    {
      title: 'Course Completion',
      value: '76%',
      change: -3.1,
      icon: BookOpen,
      color: 'indigo'
    },
    {
      title: 'Opportunity Engagement',
      value: '34%',
      change: 12.8,
      icon: TrendingUp,
      color: 'teal'
    }
  ];

  const getKPIColor = (color: string) => {
    const colors = {
      blue: 'bg-blue-100 text-blue-600',
      green: 'bg-green-100 text-green-600',
      purple: 'bg-purple-100 text-purple-600',
      amber: 'bg-amber-100 text-amber-600',
      indigo: 'bg-indigo-100 text-indigo-600',
      teal: 'bg-teal-100 text-teal-600'
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  // Auto-generated insights
  const insights = [
    {
      type: 'success',
      message: 'Scholar enrollment is up 14.3% compared to the previous period, with strong engagement across all academic stages.'
    },
    {
      type: 'warning',
      message: 'Course completion rate decreased by 3.1%. Grant Writing Bootcamp shows a 40% drop-off rate - consider reviewing content difficulty.'
    },
    {
      type: 'info',
      message: 'Opportunity engagement increased by 12.8%. AI discovery is performing well with an 76% publish rate.'
    },
    {
      type: 'success',
      message: 'Mentorship completion rate is at 21 this month, up from 18 last month. Average sessions per mentorship: 9.2.'
    }
  ];

  return (
    <AdminLayout>
      <div className="p-6 max-w-[1800px] mx-auto">
        {/* Toast */}
        {toastMessage && (
          <div className="fixed top-4 right-4 z-50 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 animate-fade-in">
            <CheckCircle className="w-5 h-5" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Reports & Analytics</h1>
              <p className="text-gray-600">High-level insights into platform performance and scholar engagement</p>
            </div>
            <div className="flex items-center gap-3">
              {/* Date Range Selector */}
              <div className="relative">
                <select
                  value={dateRange}
                  onChange={(e) => setDateRange(e.target.value as DateRange)}
                  className="pl-10 pr-10 py-3 border border-gray-300 rounded-lg bg-white font-semibold text-gray-900 focus:ring-2 focus:ring-blue-500 appearance-none cursor-pointer"
                >
                  <option value="7d">Last 7 days</option>
                  <option value="30d">Last 30 days</option>
                  <option value="90d">Last 90 days</option>
                  <option value="1y">Last year</option>
                  <option value="all">All time</option>
                </select>
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
              </div>

              {/* Export Button */}
              <button
                onClick={() => setShowExportModal(true)}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold flex items-center gap-2"
              >
                <Download className="w-5 h-5" />
                Export Report
              </button>
            </div>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
          {kpiCards.map((kpi, idx) => (
            <div key={idx} className="bg-white rounded-xl border border-gray-200 p-5">
              <div className="flex items-center justify-between mb-3">
                <div className={`p-2 rounded-lg ${getKPIColor(kpi.color)}`}>
                  <kpi.icon className="w-5 h-5" />
                </div>
                <div className={`flex items-center gap-1 text-sm font-semibold ${
                  kpi.change >= 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {kpi.change >= 0 ? (
                    <TrendingUp className="w-4 h-4" />
                  ) : (
                    <TrendingDown className="w-4 h-4" />
                  )}
                  {Math.abs(kpi.change)}%
                </div>
              </div>
              <p className="text-2xl font-bold text-gray-900 mb-1">{kpi.value}</p>
              <p className="text-sm text-gray-600">{kpi.title}</p>
            </div>
          ))}
        </div>

        {/* Insights Section */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-200 p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-blue-600" />
            Key Insights & Trends
          </h2>
          <div className="space-y-3">
            {insights.map((insight, idx) => (
              <div
                key={idx}
                className={`flex items-start gap-3 p-4 rounded-lg ${
                  insight.type === 'success' ? 'bg-green-50 border border-green-200' :
                  insight.type === 'warning' ? 'bg-yellow-50 border border-yellow-200' :
                  'bg-blue-50 border border-blue-200'
                }`}
              >
                {insight.type === 'success' && <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />}
                {insight.type === 'warning' && <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />}
                {insight.type === 'info' && <BarChart3 className="w-5 h-5 text-blue-600 mt-0.5" />}
                <p className={`flex-1 text-sm ${
                  insight.type === 'success' ? 'text-green-900' :
                  insight.type === 'warning' ? 'text-yellow-900' :
                  'text-blue-900'
                }`}>
                  {insight.message}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl border border-gray-200 mb-6">
          <div className="flex border-b border-gray-200 overflow-x-auto">
            <button
              onClick={() => setActiveTab('scholars')}
              className={`px-6 py-4 font-semibold text-sm whitespace-nowrap transition-colors ${
                activeTab === 'scholars'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Scholar Engagement
            </button>
            <button
              onClick={() => setActiveTab('mentorship')}
              className={`px-6 py-4 font-semibold text-sm whitespace-nowrap transition-colors ${
                activeTab === 'mentorship'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Mentorship Effectiveness
            </button>
            <button
              onClick={() => setActiveTab('programs')}
              className={`px-6 py-4 font-semibold text-sm whitespace-nowrap transition-colors ${
                activeTab === 'programs'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Group Programs & Courses
            </button>
            <button
              onClick={() => setActiveTab('opportunities')}
              className={`px-6 py-4 font-semibold text-sm whitespace-nowrap transition-colors ${
                activeTab === 'opportunities'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Opportunities Impact
            </button>
            <button
              onClick={() => setActiveTab('equity')}
              className={`px-6 py-4 font-semibold text-sm whitespace-nowrap transition-colors ${
                activeTab === 'equity'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Equity & Reach
            </button>
          </div>
        </div>

        {/* Tab Content */}
        <div className="space-y-6">
          {/* Scholar Engagement Tab */}
          {activeTab === 'scholars' && (
            <>
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Scholar Growth Over Time</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={scholarGrowthData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis dataKey="month" stroke="#6B7280" />
                    <YAxis stroke="#6B7280" />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#FFF', border: '1px solid #E5E7EB', borderRadius: '8px' }}
                    />
                    <Legend />
                    <Area type="monotone" dataKey="scholars" stackId="1" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.6} name="Total Scholars" />
                    <Area type="monotone" dataKey="active" stackId="2" stroke="#10B981" fill="#10B981" fillOpacity={0.6} name="Active Scholars" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl border border-gray-200 p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Engagement by Academic Stage</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={engagementByStageData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                      <XAxis dataKey="stage" stroke="#6B7280" />
                      <YAxis stroke="#6B7280" />
                      <Tooltip
                        contentStyle={{ backgroundColor: '#FFF', border: '1px solid #E5E7EB', borderRadius: '8px' }}
                      />
                      <Legend />
                      <Bar dataKey="active" fill="#10B981" name="Active" />
                      <Bar dataKey="inactive" fill="#EF4444" name="Inactive" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Activity Summary</h3>
                  <div className="space-y-4 mt-8">
                    <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                      <div>
                        <p className="text-sm text-green-700 font-semibold">Active Scholars</p>
                        <p className="text-2xl font-bold text-green-900">118</p>
                      </div>
                      <div className="text-green-600">
                        <TrendingUp className="w-8 h-8" />
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg">
                      <div>
                        <p className="text-sm text-red-700 font-semibold">Inactive Scholars</p>
                        <p className="text-2xl font-bold text-red-900">17</p>
                      </div>
                      <div className="text-red-600">
                        <TrendingDown className="w-8 h-8" />
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                      <div>
                        <p className="text-sm text-blue-700 font-semibold">Engagement Rate</p>
                        <p className="text-2xl font-bold text-blue-900">87.4%</p>
                      </div>
                      <div className="text-blue-600">
                        <Activity className="w-8 h-8" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Mentorship Effectiveness Tab */}
          {activeTab === 'mentorship' && (
            <>
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Mentorship Trends Over Time</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={mentorshipData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis dataKey="month" stroke="#6B7280" />
                    <YAxis stroke="#6B7280" />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#FFF', border: '1px solid #E5E7EB', borderRadius: '8px' }}
                    />
                    <Legend />
                    <Line type="monotone" dataKey="active" stroke="#10B981" strokeWidth={2} name="Active Mentorships" />
                    <Line type="monotone" dataKey="paused" stroke="#F59E0B" strokeWidth={2} name="Paused" />
                    <Line type="monotone" dataKey="completed" stroke="#3B82F6" strokeWidth={2} name="Completed" />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white rounded-xl border border-gray-200 p-6">
                  <h3 className="text-sm font-semibold text-gray-600 mb-2">Active Mentorships</h3>
                  <p className="text-3xl font-bold text-gray-900 mb-1">75</p>
                  <div className="flex items-center gap-1 text-sm text-green-600 font-semibold">
                    <TrendingUp className="w-4 h-4" />
                    10.3% vs last period
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 p-6">
                  <h3 className="text-sm font-semibold text-gray-600 mb-2">Avg Sessions per Mentorship</h3>
                  <p className="text-3xl font-bold text-gray-900 mb-1">9.2</p>
                  <div className="flex items-center gap-1 text-sm text-green-600 font-semibold">
                    <TrendingUp className="w-4 h-4" />
                    6.2% vs last period
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 p-6">
                  <h3 className="text-sm font-semibold text-gray-600 mb-2">Completion Rate</h3>
                  <p className="text-3xl font-bold text-gray-900 mb-1">82%</p>
                  <div className="flex items-center gap-1 text-sm text-green-600 font-semibold">
                    <TrendingUp className="w-4 h-4" />
                    4.1% vs last period
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Group Programs & Courses Tab */}
          {activeTab === 'programs' && (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl border border-gray-200 p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Program Participation by Type</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <RePieChart>
                      <Pie
                        data={programParticipationData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, value }) => `${name}: ${value}`}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {programParticipationData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </RePieChart>
                  </ResponsiveContainer>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Course Enrollment vs Completion</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={courseCompletionData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                      <XAxis dataKey="course" stroke="#6B7280" angle={-15} textAnchor="end" height={80} />
                      <YAxis stroke="#6B7280" />
                      <Tooltip
                        contentStyle={{ backgroundColor: '#FFF', border: '1px solid #E5E7EB', borderRadius: '8px' }}
                      />
                      <Legend />
                      <Bar dataKey="enrolled" fill="#3B82F6" name="Enrolled" />
                      <Bar dataKey="completed" fill="#10B981" name="Completed" />
                      <Bar dataKey="dropped" fill="#EF4444" name="Dropped" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Course Performance Summary</h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">Course</th>
                        <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">Enrolled</th>
                        <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">Completed</th>
                        <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">Completion Rate</th>
                        <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">Drop-off Rate</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {courseCompletionData.map((course, idx) => (
                        <tr key={idx} className="hover:bg-gray-50">
                          <td className="px-4 py-3 font-medium text-gray-900">{course.course}</td>
                          <td className="px-4 py-3 text-gray-700">{course.enrolled}</td>
                          <td className="px-4 py-3 text-gray-700">{course.completed}</td>
                          <td className="px-4 py-3">
                            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                              (course.completed / course.enrolled * 100) >= 75
                                ? 'bg-green-100 text-green-700'
                                : (course.completed / course.enrolled * 100) >= 50
                                ? 'bg-yellow-100 text-yellow-700'
                                : 'bg-red-100 text-red-700'
                            }`}>
                              {Math.round(course.completed / course.enrolled * 100)}%
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                              (course.dropped / course.enrolled * 100) <= 15
                                ? 'bg-green-100 text-green-700'
                                : (course.dropped / course.enrolled * 100) <= 30
                                ? 'bg-yellow-100 text-yellow-700'
                                : 'bg-red-100 text-red-700'
                            }`}>
                              {Math.round(course.dropped / course.enrolled * 100)}%
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {/* Opportunities Impact Tab */}
          {activeTab === 'opportunities' && (
            <>
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">AI Discovery & Engagement Trends</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={opportunityEngagementData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis dataKey="month" stroke="#6B7280" />
                    <YAxis stroke="#6B7280" />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#FFF', border: '1px solid #E5E7EB', borderRadius: '8px' }}
                    />
                    <Legend />
                    <Line type="monotone" dataKey="discovered" stroke="#8B5CF6" strokeWidth={2} name="AI Discovered" />
                    <Line type="monotone" dataKey="published" stroke="#3B82F6" strokeWidth={2} name="Published" />
                    <Line type="monotone" dataKey="views" stroke="#10B981" strokeWidth={2} name="Total Views" />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white rounded-xl border border-gray-200 p-6">
                  <h3 className="text-sm font-semibold text-gray-600 mb-2">AI Discovered</h3>
                  <p className="text-3xl font-bold text-gray-900 mb-1">21</p>
                  <p className="text-xs text-gray-500">This month</p>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 p-6">
                  <h3 className="text-sm font-semibold text-gray-600 mb-2">Published</h3>
                  <p className="text-3xl font-bold text-gray-900 mb-1">16</p>
                  <p className="text-xs text-gray-500">76% publish rate</p>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 p-6">
                  <h3 className="text-sm font-semibold text-gray-600 mb-2">Total Views</h3>
                  <p className="text-3xl font-bold text-gray-900 mb-1">489</p>
                  <p className="text-xs text-gray-500">This month</p>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 p-6">
                  <h3 className="text-sm font-semibold text-gray-600 mb-2">Click-through Rate</h3>
                  <p className="text-3xl font-bold text-gray-900 mb-1">34%</p>
                  <p className="text-xs text-gray-500">Views to clicks</p>
                </div>
              </div>
            </>
          )}

          {/* Equity & Reach Tab */}
          {activeTab === 'equity' && (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl border border-gray-200 p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Globe className="w-5 h-5" />
                    Geographic Distribution
                  </h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <RePieChart>
                      <Pie
                        data={geographicDistribution}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, value }) => `${name}: ${value}`}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="scholars"
                      >
                        {geographicDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </RePieChart>
                  </ResponsiveContainer>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <GraduationCap className="w-5 h-5" />
                    Discipline Distribution
                  </h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={disciplineDistribution} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                      <XAxis type="number" stroke="#6B7280" />
                      <YAxis type="category" dataKey="discipline" stroke="#6B7280" width={120} />
                      <Tooltip
                        contentStyle={{ backgroundColor: '#FFF', border: '1px solid #E5E7EB', borderRadius: '8px' }}
                      />
                      <Bar dataKey="count" fill="#8B5CF6" name="Scholars" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Diversity Metrics</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
                    <p className="text-sm font-semibold text-blue-700 mb-2">Geographic Reach</p>
                    <p className="text-3xl font-bold text-blue-900 mb-1">4</p>
                    <p className="text-sm text-blue-700">Regions represented</p>
                  </div>

                  <div className="bg-purple-50 rounded-lg p-6 border border-purple-200">
                    <p className="text-sm font-semibold text-purple-700 mb-2">Discipline Diversity</p>
                    <p className="text-3xl font-bold text-purple-900 mb-1">5</p>
                    <p className="text-sm text-purple-700">Major fields covered</p>
                  </div>

                  <div className="bg-green-50 rounded-lg p-6 border border-green-200">
                    <p className="text-sm font-semibold text-green-700 mb-2">Academic Stages</p>
                    <p className="text-3xl font-bold text-green-900 mb-1">4</p>
                    <p className="text-sm text-green-700">UG to Postdoc</p>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Export Modal */}
        {showExportModal && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowExportModal(false)}>
            <div className="bg-white rounded-xl shadow-2xl max-w-md w-full" onClick={(e) => e.stopPropagation()}>
              <div className="border-b border-gray-200 p-6">
                <h2 className="text-2xl font-bold text-gray-900">Export Report</h2>
                <p className="text-sm text-gray-600 mt-1">Choose export format</p>
              </div>
              <div className="p-6">
                <div className="space-y-3">
                  <button
                    onClick={() => setExportFormat('pdf')}
                    className={`w-full p-4 border-2 rounded-lg text-left transition-all ${
                      exportFormat === 'pdf'
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-bold text-gray-900">PDF Report</p>
                        <p className="text-sm text-gray-600">Full visual report with all charts</p>
                      </div>
                      {exportFormat === 'pdf' && <CheckCircle className="w-5 h-5 text-blue-600" />}
                    </div>
                  </button>

                  <button
                    onClick={() => setExportFormat('csv')}
                    className={`w-full p-4 border-2 rounded-lg text-left transition-all ${
                      exportFormat === 'csv'
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-bold text-gray-900">CSV Data</p>
                        <p className="text-sm text-gray-600">Raw data for further analysis</p>
                      </div>
                      {exportFormat === 'csv' && <CheckCircle className="w-5 h-5 text-blue-600" />}
                    </div>
                  </button>
                </div>

                <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-sm text-blue-900">
                    <strong>Date range:</strong> Last 30 days<br />
                    <strong>Generated:</strong> {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                  </p>
                </div>
              </div>
              <div className="bg-gray-50 border-t border-gray-200 p-6 flex justify-end gap-3">
                <button
                  onClick={() => setShowExportModal(false)}
                  className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={handleExport}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Export as {exportFormat.toUpperCase()}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
