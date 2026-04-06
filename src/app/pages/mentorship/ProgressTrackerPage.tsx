import { DashboardLayout } from '@/app/components/DashboardLayout';
import { 
  TrendingUp, Award, CheckCircle, Circle, MessageSquare, Calendar, 
  Upload, Video, Send, ChevronRight, Lightbulb, Target, FileText,
  AlertCircle, Clock, Edit, Plus, Sparkles, ArrowRight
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
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/app/components/ui/accordion';
import { Link } from 'react-router-dom';

type Milestone = {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  completedDate?: string;
  mentorComment?: string;
  targetMonth: number;
};

type MonthlyUpdate = {
  id: number;
  month: number;
  progress: string;
  challenges: string;
  support: string;
  submittedDate: string;
  mentorFeedback?: string;
  mentorFeedbackDate?: string;
};

export default function ProgressTrackerPage() {
  const [reflectionDialogOpen, setReflectionDialogOpen] = useState(false);
  const [goalsDialogOpen, setGoalsDialogOpen] = useState(false);

  const programInfo = {
    currentMonth: 5,
    totalMonths: 6,
    startDate: '2025-09-01',
  };

  const milestones: Milestone[] = [
    {
      id: 1,
      title: 'Complete Profile & Initial Meeting',
      description: 'Set up mentee profile and complete introductory meeting with mentor',
      completed: true,
      completedDate: '2025-09-15',
      mentorComment: 'Great start! Your goals are clear and well-articulated.',
      targetMonth: 1,
    },
    {
      id: 2,
      title: 'Research Interest Statement Draft',
      description: 'Draft initial research interests and academic background narrative',
      completed: true,
      completedDate: '2025-10-20',
      mentorComment: 'Solid foundation. Consider narrowing your research focus to 2-3 specific areas.',
      targetMonth: 2,
    },
    {
      id: 3,
      title: 'University Shortlist (8-10 Programs)',
      description: 'Research and finalize list of target universities/programs',
      completed: true,
      completedDate: '2025-11-30',
      mentorComment: 'Excellent balance of reach, match, and safety schools. Good geographic diversity.',
      targetMonth: 3,
    },
    {
      id: 4,
      title: 'Statement of Purpose Complete',
      description: 'Finalize SOP with mentor feedback incorporated',
      completed: true,
      completedDate: '2026-01-10',
      mentorComment: 'Your SOP has improved tremendously. The narrative is compelling and specific.',
      targetMonth: 4,
    },
    {
      id: 5,
      title: 'Letters of Recommendation Secured',
      description: 'Request and confirm 3 letters of recommendation',
      completed: true,
      completedDate: '2026-01-20',
      mentorComment: 'All three recommenders confirmed. Make sure to send them thank you notes.',
      targetMonth: 5,
    },
    {
      id: 6,
      title: 'Application Materials Finalized',
      description: 'Complete all application materials including transcripts, test scores, CV',
      completed: false,
      targetMonth: 5,
    },
    {
      id: 7,
      title: 'Submit All Applications',
      description: 'Submit applications to all target programs before deadlines',
      completed: false,
      targetMonth: 6,
    },
    {
      id: 8,
      title: 'Interview Preparation',
      description: 'Prepare for potential interviews with practice sessions',
      completed: false,
      targetMonth: 6,
    },
  ];

  const monthlyUpdates: MonthlyUpdate[] = [
    {
      id: 1,
      month: 1,
      progress: 'Completed initial mentor meeting, set up profile, outlined academic goals for PhD applications.',
      challenges: 'Feeling overwhelmed by the application timeline. Need to break it into smaller tasks.',
      support: 'Would like guidance on creating a realistic timeline and prioritizing tasks.',
      submittedDate: '2025-09-30',
      mentorFeedback: 'Great first month! Breaking down the process is exactly the right approach. Let\'s create a detailed month-by-month plan in our next meeting.',
      mentorFeedbackDate: '2025-10-02',
    },
    {
      id: 2,
      month: 2,
      progress: 'Drafted research interest statement, started exploring potential advisors at target universities.',
      challenges: 'Struggling to narrow down research focus - interested in multiple areas within CS.',
      support: 'Need help understanding how to present interdisciplinary interests in SOP.',
      submittedDate: '2025-10-31',
      mentorFeedback: 'Your diverse interests are a strength! We can frame them as connected rather than scattered. Focus on the common thread in your next draft.',
      mentorFeedbackDate: '2025-11-03',
    },
    {
      id: 3,
      month: 3,
      progress: 'Finalized university shortlist, researched faculty at each institution, started SOP first draft.',
      challenges: 'Balancing current coursework with application prep is demanding.',
      support: 'Time management strategies would be helpful.',
      submittedDate: '2025-11-30',
      mentorFeedback: 'Excellent progress on the university list! For time management, try blocking 2-hour chunks for deep work on applications. Quality over quantity.',
      mentorFeedbackDate: '2025-12-02',
    },
    {
      id: 4,
      month: 4,
      progress: 'Completed SOP draft v3 after multiple rounds of feedback, reached out to recommenders, took GRE.',
      challenges: 'Received constructive criticism on SOP that requires significant rewriting.',
      support: 'Would appreciate examples of successful SOPs in my field.',
      submittedDate: '2025-12-31',
      mentorFeedback: 'Don\'t be discouraged by the feedback - it\'s a sign you\'re improving! I\'ll share some sample SOPs that demonstrate strong narratives.',
      mentorFeedbackDate: '2026-01-05',
    },
  ];

  const personalGoals = [
    'Finalize application fee waiver requests by Feb 1',
    'Practice interview responses with mentor',
    'Complete diversity statement drafts',
    'Research funding opportunities at each university',
  ];

  const nextActions = [
    {
      title: 'Upload final SOP version',
      description: 'Submit your latest SOP draft for final mentor review',
      icon: Upload,
      action: 'upload',
    },
    {
      title: 'Schedule final check-in meeting',
      description: 'Book a meeting to review application materials before submission',
      icon: Video,
      action: 'schedule',
    },
    {
      title: 'Submit Month 5 reflection',
      description: 'Share your progress and challenges from this month',
      icon: Send,
      action: 'reflect',
    },
  ];

  const calculateProgress = () => {
    return ((programInfo.currentMonth - 1) / programInfo.totalMonths) * 100;
  };

  const completedMilestones = milestones.filter(m => m.completed).length;
  const totalMilestones = milestones.length;

  const getMotivationalMessage = () => {
    const progress = calculateProgress();
    if (progress >= 80) return "You're in the final stretch! Keep up the excellent work!";
    if (progress >= 60) return "Outstanding progress! You're well on track to success.";
    if (progress >= 40) return "Great momentum! You're making steady progress.";
    if (progress >= 20) return "You're building a strong foundation. Keep going!";
    return "Welcome to your mentorship journey! Exciting times ahead.";
  };

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Progress Tracker</h1>
          <p className="text-gray-600">Track your mentorship journey, milestones, and growth</p>
        </div>

        {/* Program Timeline Overview */}
        <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-purple-900 rounded-lg p-8 text-white mb-8 shadow-lg">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                <TrendingUp className="w-8 h-8" />
              </div>
              <div>
                <h2 className="text-3xl font-bold mb-1">
                  Month {programInfo.currentMonth} of {programInfo.totalMonths}
                </h2>
                <p className="text-blue-100 text-lg">{getMotivationalMessage()}</p>
              </div>
            </div>
            <Badge className="bg-white/20 text-white border-white/30 text-sm px-4 py-2">
              {completedMilestones} of {totalMilestones} milestones completed
            </Badge>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm text-blue-100">
              <span>Program Progress</span>
              <span className="font-semibold">{Math.round(calculateProgress())}%</span>
            </div>
            <div className="w-full bg-white/20 h-4 rounded-full overflow-hidden backdrop-blur-sm">
              <div 
                className="bg-gradient-to-r from-green-400 to-emerald-500 h-4 rounded-full transition-all duration-500 flex items-center justify-end"
                style={{ width: `${calculateProgress()}%` }}
              >
                <span className="text-xs font-semibold pr-2">
                  {programInfo.currentMonth}/{programInfo.totalMonths}
                </span>
              </div>
            </div>
            <div className="flex justify-between text-xs text-blue-200 mt-2">
              <span>Start: {new Date(programInfo.startDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</span>
              <span>Current</span>
              <span>End: {new Date(new Date(programInfo.startDate).setMonth(new Date(programInfo.startDate).getMonth() + programInfo.totalMonths)).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</span>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content - Left Column (2/3) */}
          <div className="lg:col-span-2 space-y-6">
            {/* Milestones Section */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-blue-900" />
                    Academic Milestones
                  </CardTitle>
                  <Badge variant="secondary">
                    {completedMilestones}/{totalMilestones} completed
                  </Badge>
                </div>
                <CardDescription>
                  Track your progress through key academic milestones in your mentorship program
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {milestones.map((milestone, index) => (
                    <div 
                      key={milestone.id}
                      className={`border rounded-lg p-4 transition-all ${
                        milestone.completed 
                          ? 'border-green-200 bg-green-50' 
                          : milestone.targetMonth === programInfo.currentMonth
                          ? 'border-blue-300 bg-blue-50'
                          : 'border-gray-200'
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        {/* Milestone Icon */}
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                          milestone.completed 
                            ? 'bg-green-500' 
                            : milestone.targetMonth === programInfo.currentMonth
                            ? 'bg-blue-500'
                            : 'bg-gray-300'
                        }`}>
                          {milestone.completed ? (
                            <CheckCircle className="w-6 h-6 text-white" />
                          ) : (
                            <Circle className="w-6 h-6 text-white" />
                          )}
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-3 mb-2">
                            <div className="flex-1">
                              <h4 className={`font-semibold mb-1 ${
                                milestone.completed ? 'text-green-900' : 'text-gray-900'
                              }`}>
                                {milestone.title}
                              </h4>
                              <p className="text-sm text-gray-600">{milestone.description}</p>
                            </div>
                            <Badge variant="outline" className="flex-shrink-0">
                              Month {milestone.targetMonth}
                            </Badge>
                          </div>
                          
                          {milestone.completed && milestone.completedDate && (
                            <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
                              <CheckCircle className="w-3 h-3" />
                              Completed on {new Date(milestone.completedDate).toLocaleDateString('en-US', {
                                month: 'long',
                                day: 'numeric',
                                year: 'numeric',
                              })}
                            </div>
                          )}
                          
                          {milestone.mentorComment && (
                            <div className="bg-blue-50 border border-blue-200 rounded-md p-3 mt-2">
                              <div className="flex items-start gap-2">
                                <MessageSquare className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                                <div className="flex-1">
                                  <p className="text-xs font-semibold text-blue-900 mb-1">Mentor Comment</p>
                                  <p className="text-sm text-blue-800">{milestone.mentorComment}</p>
                                </div>
                              </div>
                            </div>
                          )}

                          {!milestone.completed && milestone.targetMonth === programInfo.currentMonth && (
                            <div className="bg-amber-50 border border-amber-200 rounded-md p-2 mt-2">
                              <p className="text-xs text-amber-900 font-medium">
                                <Clock className="w-3 h-3 inline mr-1" />
                                Focus for this month
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Monthly Feedback & Reflection */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-blue-900" />
                    Monthly Reflections & Feedback
                  </CardTitle>
                  <Dialog open={reflectionDialogOpen} onOpenChange={setReflectionDialogOpen}>
                    <DialogTrigger asChild>
                      <Button size="sm" className="bg-blue-900 hover:bg-blue-800">
                        <Plus className="w-4 h-4 mr-2" />
                        Submit Reflection
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle>Month {programInfo.currentMonth} Reflection</DialogTitle>
                        <DialogDescription>
                          Reflect on your progress, challenges, and growth this month
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div>
                          <label className="text-sm font-semibold mb-2 block">
                            What progress did you make this month?
                          </label>
                          <textarea
                            className="w-full min-h-[100px] px-3 py-2 border border-gray-300 rounded-md text-sm"
                            placeholder="Describe your accomplishments, completed milestones, and achievements..."
                          />
                          <p className="text-xs text-gray-500 mt-1">
                            Include specific milestones, drafts completed, meetings attended, etc.
                          </p>
                        </div>
                        <div>
                          <label className="text-sm font-semibold mb-2 block">
                            What challenges did you face?
                          </label>
                          <textarea
                            className="w-full min-h-[80px] px-3 py-2 border border-gray-300 rounded-md text-sm"
                            placeholder="Share obstacles, difficulties, or areas where you struggled..."
                          />
                          <p className="text-xs text-gray-500 mt-1">
                            Be honest about challenges - they help your mentor support you better
                          </p>
                        </div>
                        <div>
                          <label className="text-sm font-semibold mb-2 block">
                            What support do you need?
                          </label>
                          <textarea
                            className="w-full min-h-[80px] px-3 py-2 border border-gray-300 rounded-md text-sm"
                            placeholder="Describe the guidance, resources, or assistance you need..."
                          />
                          <p className="text-xs text-gray-500 mt-1">
                            Specific requests help your mentor provide targeted support
                          </p>
                        </div>
                      </div>
                      <DialogFooter>
                        <Button variant="outline" onClick={() => setReflectionDialogOpen(false)}>
                          Save Draft
                        </Button>
                        <Button className="bg-blue-900 hover:bg-blue-800" onClick={() => setReflectionDialogOpen(false)}>
                          <Send className="w-4 h-4 mr-2" />
                          Submit Reflection
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
                <CardDescription>
                  Review your monthly submissions and mentor feedback
                </CardDescription>
              </CardHeader>
              <CardContent>
                {monthlyUpdates.length === 0 ? (
                  <div className="text-center py-8">
                    <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                    <p className="text-gray-600 text-sm">No reflections submitted yet</p>
                    <p className="text-gray-500 text-xs mt-1">Submit your first monthly reflection to start tracking your journey</p>
                  </div>
                ) : (
                  <Accordion type="single" collapsible className="w-full">
                    {monthlyUpdates.map((update) => (
                      <AccordionItem key={update.id} value={`month-${update.month}`}>
                        <AccordionTrigger className="hover:no-underline">
                          <div className="flex items-center justify-between w-full pr-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                                <span className="font-semibold text-blue-900">M{update.month}</span>
                              </div>
                              <div className="text-left">
                                <p className="font-semibold">Month {update.month} Reflection</p>
                                <p className="text-xs text-gray-500">
                                  Submitted {new Date(update.submittedDate).toLocaleDateString('en-US', {
                                    month: 'short',
                                    day: 'numeric',
                                    year: 'numeric',
                                  })}
                                </p>
                              </div>
                            </div>
                            {update.mentorFeedback && (
                              <Badge variant="secondary" className="bg-green-100 text-green-700 border-green-200">
                                Feedback received
                              </Badge>
                            )}
                          </div>
                        </AccordionTrigger>
                        <AccordionContent>
                          <div className="space-y-4 pt-4">
                            <div>
                              <h4 className="text-sm font-semibold text-gray-900 mb-2">Progress Made</h4>
                              <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-md">{update.progress}</p>
                            </div>
                            <div>
                              <h4 className="text-sm font-semibold text-gray-900 mb-2">Challenges Faced</h4>
                              <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-md">{update.challenges}</p>
                            </div>
                            <div>
                              <h4 className="text-sm font-semibold text-gray-900 mb-2">Support Needed</h4>
                              <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-md">{update.support}</p>
                            </div>
                            
                            {update.mentorFeedback && (
                              <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4 mt-4">
                                <div className="flex items-start gap-3">
                                  <Sparkles className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                                  <div className="flex-1">
                                    <div className="flex items-center justify-between mb-2">
                                      <h4 className="text-sm font-semibold text-blue-900">Mentor Feedback</h4>
                                      <span className="text-xs text-blue-700">
                                        {new Date(update.mentorFeedbackDate!).toLocaleDateString('en-US', {
                                          month: 'short',
                                          day: 'numeric',
                                          year: 'numeric',
                                        })}
                                      </span>
                                    </div>
                                    <p className="text-sm text-blue-900">{update.mentorFeedback}</p>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Right Column (1/3) */}
          <div className="space-y-6">
            {/* Goals & Notes */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Target className="w-5 h-5 text-blue-900" />
                    Personal Goals
                  </CardTitle>
                  <Dialog open={goalsDialogOpen} onOpenChange={setGoalsDialogOpen}>
                    <DialogTrigger asChild>
                      <Button size="sm" variant="outline">
                        <Edit className="w-4 h-4 mr-2" />
                        Edit
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Update Personal Goals</DialogTitle>
                        <DialogDescription>
                          Set goals for your upcoming month
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div>
                          <label className="text-sm font-semibold mb-2 block">
                            Goals for Month {programInfo.currentMonth + 1}
                          </label>
                          <textarea
                            className="w-full min-h-[120px] px-3 py-2 border border-gray-300 rounded-md text-sm"
                            placeholder="List your specific, measurable goals for next month..."
                            defaultValue={personalGoals.join('\n')}
                          />
                        </div>
                        <div>
                          <label className="text-sm font-semibold mb-2 block">
                            Personal Notes
                          </label>
                          <textarea
                            className="w-full min-h-[100px] px-3 py-2 border border-gray-300 rounded-md text-sm"
                            placeholder="Add any notes, reminders, or reflections..."
                          />
                        </div>
                      </div>
                      <DialogFooter>
                        <Button variant="outline" onClick={() => setGoalsDialogOpen(false)}>
                          Cancel
                        </Button>
                        <Button className="bg-blue-900 hover:bg-blue-800" onClick={() => setGoalsDialogOpen(false)}>
                          Save Goals
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {personalGoals.map((goal, index) => (
                    <div key={index} className="flex items-start gap-2 p-2 hover:bg-gray-50 rounded-md transition-colors">
                      <ChevronRight className="w-4 h-4 text-blue-900 mt-0.5 flex-shrink-0" />
                      <p className="text-sm text-gray-700">{goal}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Next Steps & Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Lightbulb className="w-5 h-5 text-blue-900" />
                  Next Steps & Actions
                </CardTitle>
                <CardDescription>
                  Recommended actions based on your progress
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {nextActions.map((action, index) => {
                    const ActionIcon = action.icon;
                    return (
                      <div 
                        key={index}
                        className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 hover:bg-blue-50 transition-all cursor-pointer group"
                      >
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-blue-200 transition-colors">
                            <ActionIcon className="w-5 h-5 text-blue-900" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-semibold text-sm text-gray-900 mb-1 group-hover:text-blue-900 transition-colors">
                              {action.title}
                            </h4>
                            <p className="text-xs text-gray-600">{action.description}</p>
                          </div>
                          <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-blue-900 transition-colors flex-shrink-0" />
                        </div>
                      </div>
                    );
                  })}
                </div>
                
                <div className="mt-4 pt-4 border-t border-gray-200 space-y-2">
                  <Link to="/messages">
                    <Button variant="outline" className="w-full justify-start" size="sm">
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Message your mentor
                    </Button>
                  </Link>
                  <Link to="/mentorship/dashboard">
                    <Button variant="outline" className="w-full justify-start" size="sm">
                      <Award className="w-4 h-4 mr-2" />
                      View mentorship dashboard
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Current Month Status */}
            <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
              <CardHeader>
                <CardTitle className="text-lg text-blue-900">Current Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Milestones completed</span>
                  <Badge variant="secondary" className="bg-green-100 text-green-700">
                    {completedMilestones}/{totalMilestones}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Month {programInfo.currentMonth} reflection</span>
                  <Badge variant="secondary" className="bg-amber-100 text-amber-700">
                    <AlertCircle className="w-3 h-3 mr-1" />
                    Pending
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Program progress</span>
                  <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                    {Math.round(calculateProgress())}%
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}