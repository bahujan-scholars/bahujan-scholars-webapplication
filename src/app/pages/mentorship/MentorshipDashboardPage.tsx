import { DashboardLayout } from '@/app/components/DashboardLayout';
import { 
  Award, Calendar, MessageSquare, Upload, FileText, Clock, 
  Target, TrendingUp, CheckCircle, AlertCircle, User, MapPin, 
  BookOpen, Video, Send, Download, Edit, Plus, ArrowRight, 
  Building2, CheckCheck, FileCheck, Bell
} from 'lucide-react';
import { useState } from 'react';
import { Badge } from '@/app/components/ui/badge';
import { Button } from '@/app/components/ui/button';
import { Progress } from '@/app/components/ui/progress';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/app/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/app/components/ui/dialog';
import { Link } from 'react-router-dom';

type Goal = {
  id: number;
  title: string;
  priority: 'High' | 'Medium' | 'Low';
  status: 'In Progress' | 'Completed' | 'Not Started';
  deadline: string;
};

type Activity = {
  id: number;
  type: 'comment' | 'upload' | 'meeting' | 'feedback';
  title: string;
  description: string;
  timestamp: string;
  author?: string;
};

export default function MentorshipDashboardPage() {
  const [updateDialogOpen, setUpdateDialogOpen] = useState(false);
  const [goalsDialogOpen, setGoalsDialogOpen] = useState(false);

  // Mock Data
  const mentor = {
    name: 'Dr. Priya Sharma',
    discipline: 'Computer Science',
    institution: 'MIT',
    bio: 'Associate Professor specializing in Machine Learning and AI Ethics. 15+ years of research experience.',
    avatar: 'PS',
  };

  const programInfo = {
    duration: 6,
    startDate: '2025-09-01',
    currentMonth: 5,
    status: 'Active',
  };

  const upcomingMeeting = {
    date: '2026-01-28',
    time: '7:00 PM',
    agenda: 'Review SOP draft and discuss university shortlist',
    meetingLink: '#',
  };

  const goals: Goal[] = [
    {
      id: 1,
      title: 'Complete Statement of Purpose draft',
      priority: 'High',
      status: 'In Progress',
      deadline: '2026-02-01',
    },
    {
      id: 2,
      title: 'Finalize university shortlist (8-10 universities)',
      priority: 'High',
      status: 'In Progress',
      deadline: '2026-02-10',
    },
    {
      id: 3,
      title: 'Gather letters of recommendation',
      priority: 'Medium',
      status: 'Not Started',
      deadline: '2026-02-20',
    },
    {
      id: 4,
      title: 'Prepare for GRE verbal section',
      priority: 'Medium',
      status: 'Completed',
      deadline: '2026-01-15',
    },
  ];

  const monthlyUpdate = {
    status: 'Pending',
    dueDate: '2026-01-31',
    lastSubmitted: '2025-12-31',
    mentorFeedback: 'Great progress on the SOP! Your research narrative is becoming much clearer. Focus on connecting your undergraduate work to your PhD goals more explicitly.',
    feedbackDate: '2026-01-05',
  };

  const recentActivity: Activity[] = [
    {
      id: 1,
      type: 'feedback',
      title: 'Mentor provided feedback on SOP draft',
      description: 'Reviewed Version 3 with detailed comments on research interests section',
      timestamp: '2026-01-20',
      author: 'Dr. Priya Sharma',
    },
    {
      id: 2,
      type: 'upload',
      title: 'You uploaded SOP Draft v3',
      description: 'Statement_of_Purpose_v3_Jan2026.pdf',
      timestamp: '2026-01-18',
    },
    {
      id: 3,
      type: 'meeting',
      title: 'Meeting completed: Application strategy discussion',
      description: 'Discussed timeline, funding opportunities, and research fit',
      timestamp: '2026-01-15',
      author: 'Dr. Priya Sharma',
    },
    {
      id: 4,
      type: 'comment',
      title: 'Mentor commented on university list',
      description: 'Consider adding 2-3 safety schools to your list',
      timestamp: '2026-01-12',
      author: 'Dr. Priya Sharma',
    },
  ];

  const recommendedResources = [
    { title: 'SOP Template for CS PhD', type: 'Template', link: '/resources' },
    { title: 'University Shortlisting Guide', type: 'Guide', link: '/resources' },
    { title: 'Sample Recommendation Letter Request Email', type: 'Template', link: '/resources' },
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-700 border-red-200';
      case 'Medium': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'Low': return 'bg-green-100 text-green-700 border-green-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed': return 'bg-green-100 text-green-700 border-green-200';
      case 'In Progress': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Not Started': return 'bg-gray-100 text-gray-700 border-gray-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'comment': return MessageSquare;
      case 'upload': return Upload;
      case 'meeting': return Video;
      case 'feedback': return FileCheck;
      default: return Bell;
    }
  };

  const calculateProgress = () => {
    return ((programInfo.currentMonth - 1) / programInfo.duration) * 100;
  };

  const calculateDaysRemaining = (deadline: string) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Mentorship Dashboard</h1>
          <p className="text-gray-600">Track your one-to-one mentorship journey and goals</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content - Left Column (2/3) */}
          <div className="lg:col-span-2 space-y-6">
            {/* Mentor Overview Card */}
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-blue-900 rounded-full flex items-center justify-center text-white font-semibold text-xl">
                      {mentor.avatar}
                    </div>
                    <div>
                      <CardTitle className="text-xl mb-1">{mentor.name}</CardTitle>
                      <CardDescription className="flex items-center gap-2 text-sm">
                        <BookOpen className="w-4 h-4" />
                        {mentor.discipline}
                      </CardDescription>
                      <CardDescription className="flex items-center gap-2 text-sm mt-1">
                        <Building2 className="w-4 h-4" />
                        {mentor.institution}
                      </CardDescription>
                    </div>
                  </div>
                  <Link to="/messages">
                    <Button size="sm" className="bg-blue-900 hover:bg-blue-800">
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Message Mentor
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-700">{mentor.bio}</p>
              </CardContent>
            </Card>

            {/* Program Status & Timeline */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-blue-900" />
                      Program Status & Timeline
                    </CardTitle>
                    <CardDescription>
                      {programInfo.duration}-month mentorship program
                    </CardDescription>
                  </div>
                  <Badge className="bg-green-100 text-green-700 border-green-200">
                    {programInfo.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Start Date</p>
                    <p className="font-semibold text-gray-900">
                      {new Date(programInfo.startDate).toLocaleDateString('en-US', {
                        month: 'short',
                        year: 'numeric',
                      })}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Current Stage</p>
                    <p className="font-semibold text-gray-900">
                      Month {programInfo.currentMonth} of {programInfo.duration}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Expected End</p>
                    <p className="font-semibold text-gray-900">
                      {new Date(new Date(programInfo.startDate).setMonth(
                        new Date(programInfo.startDate).getMonth() + programInfo.duration
                      )).toLocaleDateString('en-US', {
                        month: 'short',
                        year: 'numeric',
                      })}
                    </p>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Overall Progress</span>
                    <span className="text-sm font-semibold text-blue-900">
                      {Math.round(calculateProgress())}%
                    </span>
                  </div>
                  <Progress value={calculateProgress()} className="h-3" />
                  <div className="flex justify-between mt-2">
                    <span className="text-xs text-gray-500">Start</span>
                    <span className="text-xs text-gray-500">Month {programInfo.currentMonth}</span>
                    <span className="text-xs text-gray-500">End</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Meeting */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-blue-900" />
                  Upcoming Meeting
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-gray-600" />
                        <span className="font-semibold text-gray-900">
                          {new Date(upcomingMeeting.date).toLocaleDateString('en-US', {
                            weekday: 'long',
                            month: 'long',
                            day: 'numeric',
                            year: 'numeric',
                          })}
                          {' at '}
                          {upcomingMeeting.time}
                        </span>
                      </div>
                      {upcomingMeeting.agenda && (
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                          <p className="text-sm font-medium text-blue-900 mb-1">Agenda</p>
                          <p className="text-sm text-blue-800">{upcomingMeeting.agenda}</p>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      <Calendar className="w-4 h-4 mr-2" />
                      Add to Calendar
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      <Edit className="w-4 h-4 mr-2" />
                      Reschedule
                    </Button>
                    <Button size="sm" className="flex-1 bg-blue-900 hover:bg-blue-800">
                      <Video className="w-4 h-4 mr-2" />
                      Join Meeting
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Mentorship Goals */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-5 h-5 text-blue-900" />
                    Mentorship Goals
                  </CardTitle>
                  <Dialog open={goalsDialogOpen} onOpenChange={setGoalsDialogOpen}>
                    <DialogTrigger asChild>
                      <Button size="sm" variant="outline">
                        <Edit className="w-4 h-4 mr-2" />
                        Update Goals
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle>Update Mentorship Goals</DialogTitle>
                        <DialogDescription>
                          Manage your goals and track your progress toward your academic objectives.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <p className="text-sm text-gray-600">
                          Work with your mentor to set SMART goals (Specific, Measurable, Achievable, Relevant, Time-bound).
                          Regular goal updates help track your progress and adjust strategies as needed.
                        </p>
                        <Button className="w-full bg-blue-900 hover:bg-blue-800">
                          <Plus className="w-4 h-4 mr-2" />
                          Add New Goal
                        </Button>
                      </div>
                      <DialogFooter>
                        <Button variant="outline" onClick={() => setGoalsDialogOpen(false)}>
                          Close
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {goals.map((goal) => {
                    const daysRemaining = calculateDaysRemaining(goal.deadline);
                    const isUrgent = daysRemaining <= 7 && goal.status !== 'Completed';
                    
                    return (
                      <div
                        key={goal.id}
                        className={`border rounded-lg p-4 ${
                          isUrgent ? 'border-red-300 bg-red-50' : 'border-gray-200'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3 mb-2">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h4 className="font-semibold text-gray-900">{goal.title}</h4>
                            </div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <Badge variant="outline" className={getPriorityColor(goal.priority)}>
                                {goal.priority} Priority
                              </Badge>
                              <Badge variant="outline" className={getStatusColor(goal.status)}>
                                {goal.status === 'Completed' && <CheckCircle className="w-3 h-3 mr-1" />}
                                {goal.status === 'In Progress' && <Clock className="w-3 h-3 mr-1" />}
                                {goal.status}
                              </Badge>
                              <span className="text-xs text-gray-600 flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                Due: {new Date(goal.deadline).toLocaleDateString('en-US', {
                                  month: 'short',
                                  day: 'numeric',
                                })}
                                {daysRemaining > 0 && goal.status !== 'Completed' && (
                                  <span className={isUrgent ? 'text-red-700 font-semibold' : ''}>
                                    ({daysRemaining} days left)
                                  </span>
                                )}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="w-5 h-5 text-blue-900" />
                  Recent Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivity.map((activity) => {
                    const ActivityIcon = getActivityIcon(activity.type);
                    
                    return (
                      <div key={activity.id} className="flex items-start gap-3 pb-4 border-b border-gray-200 last:border-0 last:pb-0">
                        <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                          <ActivityIcon className="w-5 h-5 text-blue-900" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-gray-900 text-sm mb-1">
                            {activity.title}
                          </h4>
                          <p className="text-sm text-gray-600 mb-2">{activity.description}</p>
                          <div className="flex items-center gap-2 text-xs text-gray-500">
                            <Clock className="w-3 h-3" />
                            {new Date(activity.timestamp).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric',
                            })}
                            {activity.author && (
                              <>
                                <span>•</span>
                                <span>{activity.author}</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Right Column (1/3) */}
          <div className="space-y-6">
            {/* Monthly Updates & Feedback */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <FileCheck className="w-5 h-5 text-blue-900" />
                  Monthly Update
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-gray-700">Status</span>
                    {monthlyUpdate.status === 'Pending' ? (
                      <Badge variant="outline" className="bg-amber-100 text-amber-700 border-amber-200">
                        <AlertCircle className="w-3 h-3 mr-1" />
                        Pending
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="bg-green-100 text-green-700 border-green-200">
                        <CheckCheck className="w-3 h-3 mr-1" />
                        Submitted
                      </Badge>
                    )}
                  </div>
                  
                  {monthlyUpdate.status === 'Pending' && (
                    <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 mb-3">
                      <p className="text-sm text-amber-900 font-medium mb-1">
                        Update due by {new Date(monthlyUpdate.dueDate).toLocaleDateString('en-US', {
                          month: 'long',
                          day: 'numeric',
                        })}
                      </p>
                      <p className="text-xs text-amber-800">
                        Submit your monthly progress update to stay on track
                      </p>
                    </div>
                  )}
                </div>

                {monthlyUpdate.mentorFeedback && (
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-2">Latest Mentor Feedback</h4>
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-2">
                      <p className="text-sm text-blue-900">{monthlyUpdate.mentorFeedback}</p>
                    </div>
                    <p className="text-xs text-gray-500">
                      Provided on {new Date(monthlyUpdate.feedbackDate).toLocaleDateString('en-US', {
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </p>
                  </div>
                )}

                <Dialog open={updateDialogOpen} onOpenChange={setUpdateDialogOpen}>
                  <DialogTrigger asChild>
                    <Button className="w-full bg-blue-900 hover:bg-blue-800">
                      <Send className="w-4 h-4 mr-2" />
                      Submit Monthly Update
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle>Submit Monthly Update</DialogTitle>
                      <DialogDescription>
                        Share your progress, challenges, and plans for the next month
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                      <div>
                        <label className="text-sm font-semibold mb-2 block">
                          What progress have you made this month?
                        </label>
                        <textarea
                          className="w-full min-h-[80px] px-3 py-2 border border-gray-300 rounded-md text-sm"
                          placeholder="Describe your accomplishments, completed goals, and milestones..."
                        />
                      </div>
                      <div>
                        <label className="text-sm font-semibold mb-2 block">
                          What challenges did you face?
                        </label>
                        <textarea
                          className="w-full min-h-[60px] px-3 py-2 border border-gray-300 rounded-md text-sm"
                          placeholder="Share any obstacles or difficulties..."
                        />
                      </div>
                      <div>
                        <label className="text-sm font-semibold mb-2 block">
                          What are your goals for next month?
                        </label>
                        <textarea
                          className="w-full min-h-[60px] px-3 py-2 border border-gray-300 rounded-md text-sm"
                          placeholder="Outline your plans and objectives..."
                        />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setUpdateDialogOpen(false)}>
                        Cancel
                      </Button>
                      <Button className="bg-blue-900 hover:bg-blue-800" onClick={() => setUpdateDialogOpen(false)}>
                        Submit Update
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </CardContent>
            </Card>

            {/* Mentorship Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Link to="/messages">
                    <Button variant="outline" className="w-full justify-start">
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Message Mentor
                    </Button>
                  </Link>
                  <Button variant="outline" className="w-full justify-start">
                    <Upload className="w-4 h-4 mr-2" />
                    Upload Draft (SOP / Proposal)
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Calendar className="w-4 h-4 mr-2" />
                    Schedule Meeting
                  </Button>
                  <Link to="/mentorship/progress">
                    <Button variant="outline" className="w-full justify-start">
                      <TrendingUp className="w-4 h-4 mr-2" />
                      View Progress Tracker
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Recommended Resources */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-blue-900" />
                  Recommended Resources
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {recommendedResources.map((resource, index) => (
                    <Link key={index} to={resource.link}>
                      <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors group">
                        <div className="flex-1">
                          <h4 className="text-sm font-medium text-gray-900 group-hover:text-blue-900 transition-colors">
                            {resource.title}
                          </h4>
                          <p className="text-xs text-gray-500">{resource.type}</p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-blue-900 transition-colors" />
                      </div>
                    </Link>
                  ))}
                  <Link to="/resources">
                    <Button variant="outline" className="w-full mt-2" size="sm">
                      <BookOpen className="w-4 h-4 mr-2" />
                      Browse All Resources
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}