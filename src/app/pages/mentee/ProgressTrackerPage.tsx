import { MenteeLayout } from '@/app/components/MenteeLayout';
import { 
  Target,
  User,
  MessageCircle,
  CheckCircle,
  Circle,
  Clock,
  ChevronDown,
  ChevronUp,
  Upload,
  FileText,
  Download,
  Eye,
  RefreshCw,
  Calendar,
  Edit3,
  AlertCircle,
  X,
  Check,
  Loader2,
  Plus
} from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

type MilestoneStatus = 'not-started' | 'in-progress' | 'completed';
type TaskStatus = 'not-started' | 'in-progress' | 'completed';

interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
}

interface UploadedFile {
  id: string;
  name: string;
  type: string;
  size: string;
  uploadedDate: string;
  url: string;
}

interface MentorFeedback {
  id: string;
  content: string;
  date: string;
  reviewed: boolean;
  reviewedDate?: string;
}

interface Milestone {
  id: string;
  title: string;
  description: string;
  status: MilestoneStatus;
  startDate?: string;
  targetDate: string;
  tasks: Task[];
  uploadedFiles: UploadedFile[];
  menteeNotes: string;
  mentorFeedback?: MentorFeedback;
  mentorExpectations: string;
}

interface Mentor {
  id: string;
  name: string;
  designation: string;
  institution: string;
  avatar?: string;
}

export default function ProgressTrackerPage() {
  const navigate = useNavigate();
  
  // State management
  const [expandedMilestones, setExpandedMilestones] = useState<Set<string>>(new Set(['milestone-1']));
  const [editingNotes, setEditingNotes] = useState<string | null>(null);
  const [notesText, setNotesText] = useState<{ [key: string]: string }>({});
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadingMilestone, setUploadingMilestone] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  // Mock data - mentor
  const mentor: Mentor = {
    id: 'mentor-1',
    name: 'Dr. Priya Sharma',
    designation: 'Associate Professor',
    institution: 'MIT - Computer Science',
    avatar: undefined
  };

  // Mock data - goal
  const goalTitle = 'PhD Application to Top US Universities - Fall 2026';

  // Mock data - milestones
  const [milestones, setMilestones] = useState<Milestone[]>([
    {
      id: 'milestone-1',
      title: 'Research & University Selection',
      description: 'Identify target universities and potential advisors based on research interests in AI/ML.',
      status: 'in-progress',
      startDate: '2025-12-01',
      targetDate: '2026-01-15',
      tasks: [
        {
          id: 'task-1-1',
          title: 'Research 10 potential universities',
          description: 'Create a list of universities with strong AI/ML programs',
          status: 'completed'
        },
        {
          id: 'task-1-2',
          title: 'Identify 15 potential advisors',
          description: 'Find faculty whose research aligns with your interests',
          status: 'completed'
        },
        {
          id: 'task-1-3',
          title: 'Narrow down to 5-7 target universities',
          description: 'Select final list based on fit, funding, and location',
          status: 'in-progress'
        },
        {
          id: 'task-1-4',
          title: 'Create comparison spreadsheet',
          description: 'Compare programs on key criteria',
          status: 'not-started'
        }
      ],
      uploadedFiles: [
        {
          id: 'file-1-1',
          name: 'University_Research_List.pdf',
          type: 'PDF',
          size: '245 KB',
          uploadedDate: '2025-12-15',
          url: '#'
        },
        {
          id: 'file-1-2',
          name: 'Faculty_Advisors_Research.xlsx',
          type: 'XLSX',
          size: '89 KB',
          uploadedDate: '2025-12-20',
          url: '#'
        }
      ],
      menteeNotes: 'Focused on universities with strong robotics and computer vision labs. Particularly interested in Stanford, MIT, CMU, UC Berkeley, and UW.',
      mentorFeedback: {
        id: 'feedback-1',
        content: 'Excellent progress! Your research is thorough. I recommend also looking at Georgia Tech and UT Austin - both have strong AI programs with faculty doing cutting-edge work in your area. Make sure to check funding guarantees for international students.',
        date: '2025-12-22',
        reviewed: false
      },
      mentorExpectations: 'By the end of this milestone, you should have a clear list of 5-7 universities with specific faculty advisors you want to work with. Research their recent publications and understand how your interests align.'
    },
    {
      id: 'milestone-2',
      title: 'CV & Resume Development',
      description: 'Create and refine academic CV highlighting research experience, publications, and achievements.',
      status: 'in-progress',
      startDate: '2025-12-10',
      targetDate: '2026-01-20',
      tasks: [
        {
          id: 'task-2-1',
          title: 'Draft initial CV',
          description: 'Include all academic and research experience',
          status: 'completed'
        },
        {
          id: 'task-2-2',
          title: 'Add quantifiable achievements',
          description: 'Include metrics, outcomes, and impact',
          status: 'in-progress'
        },
        {
          id: 'task-2-3',
          title: 'Format for academic standards',
          description: 'Use LaTeX template or academic format',
          status: 'not-started'
        },
        {
          id: 'task-2-4',
          title: 'Get mentor review',
          description: 'Incorporate feedback and finalize',
          status: 'not-started'
        }
      ],
      uploadedFiles: [
        {
          id: 'file-2-1',
          name: 'CV_Draft_v1.pdf',
          type: 'PDF',
          size: '198 KB',
          uploadedDate: '2025-12-18',
          url: '#'
        }
      ],
      menteeNotes: 'Working on adding more details to research projects. Need to quantify impact of student organization leadership.',
      mentorFeedback: {
        id: 'feedback-2',
        content: 'Good start! Focus on your research contributions. Add more technical details about your projects - what technologies you used, what problems you solved, and what the outcomes were. Your leadership experience is valuable but keep it concise.',
        date: '2025-12-21',
        reviewed: true,
        reviewedDate: '2025-12-22'
      },
      mentorExpectations: 'Your CV should clearly demonstrate your research potential. Emphasize technical skills, research methodology, and any publications or presentations. Keep it to 2 pages maximum.'
    },
    {
      id: 'milestone-3',
      title: 'Statement of Purpose Writing',
      description: 'Craft compelling narrative connecting your background, interests, and future goals.',
      status: 'not-started',
      targetDate: '2026-02-10',
      tasks: [
        {
          id: 'task-3-1',
          title: 'Outline personal narrative',
          description: 'Map out your academic journey and motivations',
          status: 'not-started'
        },
        {
          id: 'task-3-2',
          title: 'Draft first version',
          description: 'Write complete 2-page statement',
          status: 'not-started'
        },
        {
          id: 'task-3-3',
          title: 'Customize for each university',
          description: 'Tailor to specific programs and faculty',
          status: 'not-started'
        },
        {
          id: 'task-3-4',
          title: 'Peer and mentor review',
          description: 'Get feedback and iterate',
          status: 'not-started'
        }
      ],
      uploadedFiles: [],
      menteeNotes: '',
      mentorExpectations: 'Your SOP should tell a compelling story about why you want to pursue a PhD, what unique perspective you bring, and how you will contribute to the field. Be specific about research interests and how they align with faculty at each university.'
    },
    {
      id: 'milestone-4',
      title: 'GRE Preparation & Testing',
      description: 'Prepare for and complete GRE examination with competitive scores.',
      status: 'not-started',
      targetDate: '2026-02-28',
      tasks: [
        {
          id: 'task-4-1',
          title: 'Take diagnostic test',
          description: 'Assess baseline scores',
          status: 'not-started'
        },
        {
          id: 'task-4-2',
          title: '3-month study plan',
          description: 'Create and follow structured prep schedule',
          status: 'not-started'
        },
        {
          id: 'task-4-3',
          title: 'Complete practice tests',
          description: 'Take at least 5 full-length practice exams',
          status: 'not-started'
        },
        {
          id: 'task-4-4',
          title: 'Schedule and take GRE',
          description: 'Register for test date',
          status: 'not-started'
        }
      ],
      uploadedFiles: [],
      menteeNotes: '',
      mentorExpectations: 'Aim for scores above 320 (160+ in Quant is especially important for CS/Engineering programs). Many top programs are test-optional now, but strong scores can strengthen your application.'
    },
    {
      id: 'milestone-5',
      title: 'Letters of Recommendation',
      description: 'Secure 3 strong recommendation letters from faculty and supervisors.',
      status: 'not-started',
      targetDate: '2026-03-15',
      tasks: [
        {
          id: 'task-5-1',
          title: 'Identify 3-4 potential recommenders',
          description: 'Choose people who know your work well',
          status: 'not-started'
        },
        {
          id: 'task-5-2',
          title: 'Prepare recommendation packet',
          description: 'CV, research summary, and talking points',
          status: 'not-started'
        },
        {
          id: 'task-5-3',
          title: 'Request letters',
          description: 'Reach out at least 6 weeks before deadline',
          status: 'not-started'
        },
        {
          id: 'task-5-4',
          title: 'Follow up and confirm',
          description: 'Ensure all letters are submitted',
          status: 'not-started'
        }
      ],
      uploadedFiles: [],
      menteeNotes: '',
      mentorExpectations: 'Choose recommenders who can speak to different aspects of your capabilities: research skills, academic performance, and leadership. Provide them with all necessary information and submit requests early.'
    }
  ]);

  // Calculate overall progress
  const calculateOverallProgress = () => {
    if (milestones.length === 0) return 0;
    
    const totalProgress = milestones.reduce((sum, milestone) => {
      return sum + calculateMilestoneProgress(milestone);
    }, 0);
    
    return Math.round(totalProgress / milestones.length);
  };

  // Calculate milestone progress based on completed tasks
  const calculateMilestoneProgress = (milestone: Milestone) => {
    if (milestone.tasks.length === 0) return 0;
    
    const completedTasks = milestone.tasks.filter(t => t.status === 'completed').length;
    return Math.round((completedTasks / milestone.tasks.length) * 100);
  };

  // Toggle milestone expansion
  const toggleMilestone = (milestoneId: string) => {
    setExpandedMilestones(prev => {
      const newSet = new Set(prev);
      if (newSet.has(milestoneId)) {
        newSet.delete(milestoneId);
      } else {
        newSet.add(milestoneId);
      }
      return newSet;
    });
  };

  // Handle task status change
  const handleTaskStatusChange = (milestoneId: string, taskId: string, newStatus: TaskStatus) => {
    setMilestones(prev => prev.map(milestone => {
      if (milestone.id === milestoneId) {
        const updatedTasks = milestone.tasks.map(task => 
          task.id === taskId ? { ...task, status: newStatus } : task
        );
        
        // Calculate new milestone status based on tasks
        const allCompleted = updatedTasks.every(t => t.status === 'completed');
        const anyStarted = updatedTasks.some(t => t.status !== 'not-started');
        
        let newMilestoneStatus: MilestoneStatus = milestone.status;
        if (allCompleted) {
          newMilestoneStatus = 'completed';
        } else if (anyStarted && milestone.status === 'not-started') {
          newMilestoneStatus = 'in-progress';
        }
        
        return {
          ...milestone,
          tasks: updatedTasks,
          status: newMilestoneStatus,
          startDate: milestone.startDate || (anyStarted ? new Date().toISOString().split('T')[0] : undefined)
        };
      }
      return milestone;
    }));
  };

  // Handle milestone action button
  const handleMilestoneAction = (milestone: Milestone) => {
    if (milestone.status === 'not-started') {
      // Start milestone - mark first task as in-progress
      if (milestone.tasks.length > 0) {
        handleTaskStatusChange(milestone.id, milestone.tasks[0].id, 'in-progress');
      }
    } else if (milestone.status === 'completed') {
      // View summary - scroll to top
      toggleMilestone(milestone.id);
    } else {
      // Continue - expand milestone
      if (!expandedMilestones.has(milestone.id)) {
        toggleMilestone(milestone.id);
      }
    }
  };

  // Handle notes editing
  const handleSaveNotes = (milestoneId: string) => {
    setMilestones(prev => prev.map(milestone => {
      if (milestone.id === milestoneId) {
        return {
          ...milestone,
          menteeNotes: notesText[milestoneId] || milestone.menteeNotes
        };
      }
      return milestone;
    }));
    setEditingNotes(null);
  };

  const handleCancelNotes = () => {
    setEditingNotes(null);
    setNotesText({});
  };

  const handleEditNotes = (milestoneId: string, currentNotes: string) => {
    setEditingNotes(milestoneId);
    setNotesText({ ...notesText, [milestoneId]: currentNotes });
  };

  // Handle feedback review
  const handleMarkFeedbackReviewed = (milestoneId: string, feedbackId: string) => {
    setMilestones(prev => prev.map(milestone => {
      if (milestone.id === milestoneId && milestone.mentorFeedback?.id === feedbackId) {
        return {
          ...milestone,
          mentorFeedback: {
            ...milestone.mentorFeedback,
            reviewed: true,
            reviewedDate: new Date().toISOString().split('T')[0]
          }
        };
      }
      return milestone;
    }));
  };

  // Handle file upload
  const handleOpenUploadModal = (milestoneId: string) => {
    setUploadingMilestone(milestoneId);
    setShowUploadModal(true);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleUploadFile = () => {
    if (!selectedFile || !uploadingMilestone) return;

    setIsUploading(true);
    setUploadProgress(0);

    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          
          // Add file to milestone
          const newFile: UploadedFile = {
            id: `file-${Date.now()}`,
            name: selectedFile.name,
            type: selectedFile.type.split('/')[1].toUpperCase(),
            size: `${Math.round(selectedFile.size / 1024)} KB`,
            uploadedDate: new Date().toISOString().split('T')[0],
            url: '#'
          };

          setMilestones(prevMilestones => prevMilestones.map(milestone => {
            if (milestone.id === uploadingMilestone) {
              return {
                ...milestone,
                uploadedFiles: [...milestone.uploadedFiles, newFile]
              };
            }
            return milestone;
          }));

          // Reset and close
          setTimeout(() => {
            setIsUploading(false);
            setShowUploadModal(false);
            setSelectedFile(null);
            setUploadProgress(0);
            setUploadingMilestone(null);
          }, 500);

          return 100;
        }
        return prev + 10;
      });
    }, 100);
  };

  const handleDownloadFile = (file: UploadedFile) => {
    const link = document.createElement('a');
    link.href = file.url;
    link.download = file.name;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleReplaceFile = (milestoneId: string, fileId: string) => {
    setUploadingMilestone(milestoneId);
    setShowUploadModal(true);
    
    // In production, you would delete the old file after new upload completes
    // For now, we'll just open the upload modal
  };

  const handleMessageMentor = () => {
    navigate('/mentee/messages');
  };

  const overallProgress = calculateOverallProgress();

  // Get status badge styling
  const getStatusBadge = (status: MilestoneStatus) => {
    const styles = {
      'not-started': 'bg-gray-100 text-gray-700',
      'in-progress': 'bg-blue-100 text-blue-800',
      'completed': 'bg-green-100 text-green-800'
    };

    const icons = {
      'not-started': <Circle className="w-3.5 h-3.5" />,
      'in-progress': <Clock className="w-3.5 h-3.5" />,
      'completed': <CheckCircle className="w-3.5 h-3.5" />
    };

    const labels = {
      'not-started': 'Not Started',
      'in-progress': 'In Progress',
      'completed': 'Completed'
    };

    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5 ${styles[status]}`}>
        {icons[status]}
        {labels[status]}
      </span>
    );
  };

  const getTaskStatusIcon = (status: TaskStatus) => {
    if (status === 'completed') {
      return <CheckCircle className="w-5 h-5 text-green-600" />;
    } else if (status === 'in-progress') {
      return <Clock className="w-5 h-5 text-blue-600" />;
    }
    return <Circle className="w-5 h-5 text-gray-400" />;
  };

  return (
    <MenteeLayout>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Progress Tracker</h1>
          <p className="text-gray-600">
            Track your journey through structured milestones and goals
          </p>
        </div>

        {/* Top Section - Goal & Mentor */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          {/* Goal Title */}
          <div className="flex items-start gap-3 mb-6">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <Target className="w-5 h-5 text-purple-600" />
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-gray-900 mb-1">{goalTitle}</h2>
              <p className="text-sm text-gray-500">Goal set by mentor • Updated regularly</p>
            </div>
          </div>

          {/* Mentor Card */}
          <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl p-4 mb-6 border border-purple-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                  {mentor.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{mentor.name}</p>
                  <p className="text-sm text-gray-600">{mentor.designation}</p>
                  <p className="text-xs text-gray-500">{mentor.institution}</p>
                </div>
              </div>
              <button
                onClick={handleMessageMentor}
                className="px-4 py-2 bg-purple-900 text-white rounded-lg hover:bg-purple-800 transition-colors font-medium flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                Message Mentor
              </button>
            </div>
          </div>

          {/* Overall Progress */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-gray-900">Overall Progress</h3>
              <span className="text-2xl font-bold text-purple-600">{overallProgress}%</span>
            </div>
            <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden mb-2">
              <div
                className="h-full bg-gradient-to-r from-purple-600 to-blue-600 transition-all duration-500 rounded-full"
                style={{ width: `${overallProgress}%` }}
              />
            </div>
            <p className="text-xs text-gray-500">
              Progress is calculated based on completed tasks across all milestones. Complete tasks to update your progress.
            </p>
          </div>
        </div>

        {/* Milestones Section */}
        <div className="space-y-4">
          {milestones.map((milestone, index) => {
            const isExpanded = expandedMilestones.has(milestone.id);
            const progress = calculateMilestoneProgress(milestone);
            const completedTasks = milestone.tasks.filter(t => t.status === 'completed').length;

            return (
              <div
                key={milestone.id}
                className={`bg-white rounded-xl border-2 transition-all ${
                  milestone.status === 'completed'
                    ? 'border-green-200 bg-green-50/30'
                    : milestone.status === 'in-progress'
                    ? 'border-purple-200'
                    : 'border-gray-200'
                }`}
              >
                {/* Milestone Header */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="px-2.5 py-0.5 bg-gray-100 text-gray-700 rounded text-sm font-semibold">
                          Milestone {index + 1}
                        </span>
                        {getStatusBadge(milestone.status)}
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{milestone.title}</h3>
                      <p className="text-gray-600 text-sm mb-3">{milestone.description}</p>
                      
                      {/* Dates */}
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                        {milestone.startDate && (
                          <div className="flex items-center gap-1.5">
                            <Calendar className="w-4 h-4 text-gray-400" />
                            <span>Started: {new Date(milestone.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                          </div>
                        )}
                        <div className="flex items-center gap-1.5">
                          <Target className="w-4 h-4 text-gray-400" />
                          <span>Target: {new Date(milestone.targetDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">
                        Tasks: {completedTasks}/{milestone.tasks.length} completed
                      </span>
                      <span className="text-sm font-bold text-gray-900">{progress}%</span>
                    </div>
                    <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all duration-500 rounded-full ${
                          milestone.status === 'completed'
                            ? 'bg-green-600'
                            : 'bg-gradient-to-r from-purple-600 to-blue-600'
                        }`}
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => handleMilestoneAction(milestone)}
                      className={`px-6 py-2.5 rounded-lg font-medium transition-all flex items-center gap-2 ${
                        milestone.status === 'completed'
                          ? 'bg-green-100 text-green-800 hover:bg-green-200'
                          : 'bg-purple-900 text-white hover:bg-purple-800'
                      }`}
                    >
                      {milestone.status === 'not-started' && 'Start Milestone'}
                      {milestone.status === 'in-progress' && 'Continue Working'}
                      {milestone.status === 'completed' && (
                        <>
                          <CheckCircle className="w-4 h-4" />
                          View Summary
                        </>
                      )}
                    </button>

                    <button
                      onClick={() => toggleMilestone(milestone.id)}
                      className="px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium flex items-center gap-2"
                    >
                      {isExpanded ? (
                        <>
                          <ChevronUp className="w-4 h-4" />
                          Collapse
                        </>
                      ) : (
                        <>
                          <ChevronDown className="w-4 h-4" />
                          Expand Details
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Expanded Content */}
                {isExpanded && (
                  <div className="border-t border-gray-200 p-6 bg-gray-50/50">
                    {/* Tasks Checklist */}
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-purple-600" />
                        Task Checklist
                      </h4>
                      <div className="space-y-3">
                        {milestone.tasks.map((task) => (
                          <div
                            key={task.id}
                            className={`bg-white border-2 rounded-lg p-4 transition-all ${
                              task.status === 'completed'
                                ? 'border-green-200 bg-green-50/50'
                                : task.status === 'in-progress'
                                ? 'border-blue-200'
                                : 'border-gray-200'
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              <button
                                onClick={() => {
                                  const nextStatus: TaskStatus = 
                                    task.status === 'not-started' ? 'in-progress' :
                                    task.status === 'in-progress' ? 'completed' :
                                    'not-started';
                                  handleTaskStatusChange(milestone.id, task.id, nextStatus);
                                }}
                                className="flex-shrink-0 mt-0.5"
                              >
                                {getTaskStatusIcon(task.status)}
                              </button>
                              <div className="flex-1">
                                <p className={`font-medium mb-1 ${
                                  task.status === 'completed' ? 'text-green-900 line-through' : 'text-gray-900'
                                }`}>
                                  {task.title}
                                </p>
                                <p className="text-sm text-gray-600">{task.description}</p>
                              </div>
                              <select
                                value={task.status}
                                onChange={(e) => handleTaskStatusChange(milestone.id, task.id, e.target.value as TaskStatus)}
                                className="text-sm border border-gray-300 rounded-lg px-3 py-1.5 font-medium"
                              >
                                <option value="not-started">Not Started</option>
                                <option value="in-progress">In Progress</option>
                                <option value="completed">Completed</option>
                              </select>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Uploaded Files */}
                    <div className="mb-6">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="font-semibold text-gray-900 flex items-center gap-2">
                          <FileText className="w-5 h-5 text-purple-600" />
                          Uploaded Files ({milestone.uploadedFiles.length})
                        </h4>
                        <button
                          onClick={() => handleOpenUploadModal(milestone.id)}
                          className="px-4 py-2 bg-purple-900 text-white rounded-lg hover:bg-purple-800 transition-colors font-medium text-sm flex items-center gap-2"
                        >
                          <Upload className="w-4 h-4" />
                          Upload File
                        </button>
                      </div>

                      {milestone.uploadedFiles.length > 0 ? (
                        <div className="space-y-2">
                          {milestone.uploadedFiles.map((file) => (
                            <div
                              key={file.id}
                              className="bg-white border border-gray-200 rounded-lg p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                            >
                              <div className="flex items-center gap-3 flex-1">
                                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                  <FileText className="w-5 h-5 text-purple-600" />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="font-medium text-gray-900 truncate">{file.name}</p>
                                  <p className="text-xs text-gray-500">
                                    {file.type} • {file.size} • Uploaded {new Date(file.uploadedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                  </p>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <button
                                  onClick={() => handleDownloadFile(file)}
                                  className="p-2 text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
                                  title="Download"
                                >
                                  <Download className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => handleReplaceFile(milestone.id, file.id)}
                                  className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                  title="Replace"
                                >
                                  <RefreshCw className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="bg-white border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                          <FileText className="w-10 h-10 text-gray-400 mx-auto mb-2" />
                          <p className="text-sm text-gray-500">No files uploaded yet</p>
                          <p className="text-xs text-gray-400 mt-1">Upload PDFs or DOCX files related to this milestone</p>
                        </div>
                      )}
                    </div>

                    {/* Notes Section */}
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                        <Edit3 className="w-5 h-5 text-purple-600" />
                        Notes & Feedback
                      </h4>

                      {/* Mentee Notes */}
                      <div className="bg-white border border-gray-200 rounded-lg p-4 mb-3">
                        <div className="flex items-center justify-between mb-2">
                          <p className="font-medium text-gray-900 text-sm">Your Notes</p>
                          {editingNotes !== milestone.id && (
                            <button
                              onClick={() => handleEditNotes(milestone.id, milestone.menteeNotes)}
                              className="text-sm text-purple-600 hover:text-purple-800 font-medium flex items-center gap-1"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                              Edit
                            </button>
                          )}
                        </div>
                        {editingNotes === milestone.id ? (
                          <div>
                            <textarea
                              value={notesText[milestone.id] || ''}
                              onChange={(e) => setNotesText({ ...notesText, [milestone.id]: e.target.value })}
                              className="w-full border border-gray-300 rounded-lg p-3 text-sm min-h-[100px] resize-none"
                              placeholder="Add your notes, thoughts, or questions..."
                            />
                            <div className="flex gap-2 mt-2">
                              <button
                                onClick={() => handleSaveNotes(milestone.id)}
                                className="px-4 py-1.5 bg-purple-900 text-white rounded-lg hover:bg-purple-800 transition-colors text-sm font-medium flex items-center gap-1"
                              >
                                <Check className="w-3.5 h-3.5" />
                                Save
                              </button>
                              <button
                                onClick={handleCancelNotes}
                                className="px-4 py-1.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          <p className="text-sm text-gray-700 whitespace-pre-wrap">
                            {milestone.menteeNotes || <span className="text-gray-400 italic">No notes yet. Click Edit to add your thoughts.</span>}
                          </p>
                        )}
                      </div>

                      {/* Mentor Feedback */}
                      {milestone.mentorFeedback ? (
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <p className="font-medium text-blue-900 text-sm">Mentor Feedback</p>
                              {milestone.mentorFeedback.reviewed && (
                                <span className="px-2 py-0.5 bg-green-100 text-green-800 rounded text-xs font-semibold">
                                  Reviewed
                                </span>
                              )}
                            </div>
                            <span className="text-xs text-blue-700">
                              {new Date(milestone.mentorFeedback.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                            </span>
                          </div>
                          <p className="text-sm text-blue-900 mb-3 leading-relaxed">
                            {milestone.mentorFeedback.content}
                          </p>
                          {!milestone.mentorFeedback.reviewed ? (
                            <div className="flex items-start gap-2 pt-2 border-t border-blue-200">
                              <input
                                type="checkbox"
                                id={`feedback-${milestone.mentorFeedback.id}`}
                                onChange={(e) => {
                                  if (e.target.checked) {
                                    handleMarkFeedbackReviewed(milestone.id, milestone.mentorFeedback!.id);
                                  }
                                }}
                                className="mt-0.5 w-4 h-4 text-purple-600 rounded"
                              />
                              <label htmlFor={`feedback-${milestone.mentorFeedback.id}`} className="text-xs text-blue-800 cursor-pointer">
                                Mark as reviewed (your mentor will be notified)
                              </label>
                            </div>
                          ) : (
                            <p className="text-xs text-green-700 pt-2 border-t border-blue-200">
                              ✓ Reviewed on {new Date(milestone.mentorFeedback.reviewedDate!).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                            </p>
                          )}
                        </div>
                      ) : (
                        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-center">
                          <p className="text-sm text-gray-500">No mentor feedback yet</p>
                          <p className="text-xs text-gray-400 mt-1">Your mentor will provide feedback as you progress</p>
                        </div>
                      )}
                    </div>

                    {/* Mentor Expectations */}
                    <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                      <h4 className="font-medium text-purple-900 text-sm mb-2 flex items-center gap-2">
                        <AlertCircle className="w-4 h-4" />
                        Mentor Expectations
                      </h4>
                      <p className="text-sm text-purple-800 leading-relaxed">
                        {milestone.mentorExpectations}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Empty State */}
        {milestones.length === 0 && (
          <div className="bg-white rounded-xl border-2 border-dashed border-gray-300 p-12 text-center">
            <div className="max-w-md mx-auto">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                No Milestones Yet
              </h3>
              <p className="text-gray-600 mb-6">
                Your mentor will set up milestones to guide your progress. Check back soon!
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Upload File Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold">Upload File</h3>
              <button
                onClick={() => {
                  setShowUploadModal(false);
                  setSelectedFile(null);
                  setUploadProgress(0);
                }}
                className="text-gray-400 hover:text-gray-600 p-1"
                disabled={isUploading}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-gray-600 mb-4">
              Upload PDFs or DOCX files related to this milestone (max 10MB)
            </p>

            {!isUploading ? (
              <div>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileSelect}
                  className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-purple-100 file:text-purple-700 hover:file:bg-purple-200 mb-4"
                />

                {selectedFile && (
                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 mb-4">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-purple-600" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">{selectedFile.name}</p>
                        <p className="text-xs text-gray-500">{Math.round(selectedFile.size / 1024)} KB</p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex gap-3">
                  <button
                    onClick={handleUploadFile}
                    disabled={!selectedFile}
                    className={`flex-1 px-4 py-2.5 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 ${
                      selectedFile
                        ? 'bg-purple-900 text-white hover:bg-purple-800'
                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    <Upload className="w-4 h-4" />
                    Upload
                  </button>
                  <button
                    onClick={() => {
                      setShowUploadModal(false);
                      setSelectedFile(null);
                    }}
                    className="px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex items-center justify-center mb-4">
                  <Loader2 className="w-8 h-8 text-purple-600 animate-spin" />
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden mb-2">
                  <div
                    className="h-full bg-purple-600 transition-all duration-300"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
                <p className="text-center text-sm text-gray-600">
                  Uploading... {uploadProgress}%
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </MenteeLayout>
  );
}
