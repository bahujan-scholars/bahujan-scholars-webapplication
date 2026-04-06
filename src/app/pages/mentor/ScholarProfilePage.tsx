import { MentorLayout } from '@/app/components/MentorLayout';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  Calendar,
  GraduationCap,
  BookOpen,
  Target,
  TrendingUp,
  MessageSquare,
  FileText,
  Award,
  Briefcase,
  User,
  Edit,
  Clock,
  CheckCircle
} from 'lucide-react';

export default function ScholarProfilePage() {
  const { id } = useParams();

  // Mock scholar data - in real app, fetch based on id
  const scholars = {
    '1': {
      id: '1',
      name: 'Rajesh Kumar',
      email: 'rajesh.kumar@university.edu',
      phone: '+1 (555) 123-4567',
      avatarInitials: 'RK',
      academicStage: 'PhD',
      field: 'Computer Science',
      specialization: 'Artificial Intelligence & Machine Learning',
      institution: 'Stanford University',
      location: 'Palo Alto, CA',
      currentGoal: 'Complete dissertation proposal and identify committee members',
      progressPercentage: 75,
      joinedDate: '2025-09-01',
      bio: 'Passionate about AI research with focus on natural language processing and deep learning. Seeking guidance on navigating the dissertation process and building an academic network.',
      background: {
        undergrad: 'IIT Delhi - Computer Science (2018)',
        masters: 'UC Berkeley - Computer Science (2020)',
        currentProgram: 'PhD in Computer Science - Stanford University (Expected 2026)'
      },
      researchInterests: [
        'Natural Language Processing',
        'Deep Learning',
        'Computer Vision',
        'Reinforcement Learning'
      ],
      achievements: [
        'Published 2 papers in top-tier conferences (NeurIPS, ICML)',
        'Google PhD Fellowship Recipient',
        'Best Paper Award - ICML 2024',
        'Teaching Assistant for CS229 (Machine Learning)'
      ],
      careerGoals: [
        'Complete PhD by 2026',
        'Publish 3+ papers in top conferences',
        'Secure postdoc or industry research position',
        'Build strong academic network'
      ],
      sessionHistory: {
        total: 12,
        completed: 12,
        upcoming: 1,
        lastSession: '2026-01-13',
        nextSession: '2026-01-27'
      },
      progress: {
        goals: [
          {
            id: 1,
            title: 'Literature Review',
            status: 'completed',
            completedDate: '2025-10-15'
          },
          {
            id: 2,
            title: 'Research Methodology',
            status: 'completed',
            completedDate: '2025-11-20'
          },
          {
            id: 3,
            title: 'Dissertation Proposal Draft',
            status: 'in-progress',
            progress: 75
          },
          {
            id: 4,
            title: 'Committee Formation',
            status: 'in-progress',
            progress: 60
          },
          {
            id: 5,
            title: 'Proposal Defense',
            status: 'pending'
          }
        ]
      }
    },
    '2': {
      id: '2',
      name: 'Priya Sharma',
      email: 'priya.sharma@college.edu',
      phone: '+1 (555) 234-5678',
      avatarInitials: 'PS',
      academicStage: 'Masters',
      field: 'Data Science',
      specialization: 'Statistical Learning & Data Analytics',
      institution: 'UC Berkeley',
      location: 'Berkeley, CA',
      currentGoal: 'Prepare PhD applications for Fall 2027 admission cycle',
      progressPercentage: 45,
      joinedDate: '2025-10-15',
      bio: 'Masters student passionate about using data science to solve real-world problems. Looking for guidance on PhD applications and research experience.',
      background: {
        undergrad: 'University of Mumbai - Statistics (2023)',
        masters: 'UC Berkeley - Data Science (Expected 2026)',
        currentProgram: 'MS in Data Science - UC Berkeley'
      },
      researchInterests: [
        'Statistical Learning',
        'Causal Inference',
        'Time Series Analysis',
        'Bayesian Methods'
      ],
      achievements: [
        'Dean\'s List - All Semesters',
        'Data Science Hackathon Winner',
        'Research Assistant - Berkeley AI Lab',
        'GPA: 3.9/4.0'
      ],
      careerGoals: [
        'Complete Masters by 2026',
        'Gain research experience',
        'Apply to top PhD programs',
        'Secure NSF GRFP funding'
      ],
      sessionHistory: {
        total: 8,
        completed: 7,
        upcoming: 1,
        lastSession: '2025-12-20',
        nextSession: '2026-01-25'
      },
      progress: {
        goals: [
          {
            id: 1,
            title: 'Research Program Selection',
            status: 'completed',
            completedDate: '2025-11-10'
          },
          {
            id: 2,
            title: 'Faculty Outreach',
            status: 'in-progress',
            progress: 40
          },
          {
            id: 3,
            title: 'GRE Preparation',
            status: 'completed',
            completedDate: '2025-12-01'
          },
          {
            id: 4,
            title: 'Statement of Purpose',
            status: 'in-progress',
            progress: 30
          },
          {
            id: 5,
            title: 'Letters of Recommendation',
            status: 'pending'
          }
        ]
      }
    },
    '3': {
      id: '3',
      name: 'Anita Desai',
      email: 'anita.desai@university.edu',
      phone: '+1 (555) 345-6789',
      avatarInitials: 'AD',
      academicStage: 'PhD',
      field: 'Economics',
      specialization: 'Development Economics',
      institution: 'MIT',
      location: 'Cambridge, MA',
      currentGoal: 'Revise research methodology and submit IRB approval',
      progressPercentage: 30,
      joinedDate: '2025-08-20',
      bio: 'PhD student focused on development economics with emphasis on gender equity and labor markets. Facing challenges with research timeline and seeking support.',
      background: {
        undergrad: 'Delhi School of Economics - Economics (2019)',
        masters: 'LSE - Development Economics (2021)',
        currentProgram: 'PhD in Economics - MIT (Expected 2027)'
      },
      researchInterests: [
        'Development Economics',
        'Gender Economics',
        'Labor Markets',
        'Microeconomics'
      ],
      achievements: [
        'Fulbright Scholar',
        'MIT Presidential Fellowship',
        'Published working paper series',
        'Conference presentations at AEA'
      ],
      careerGoals: [
        'Complete IRB approval',
        'Conduct field research in India',
        'Publish dissertation papers',
        'Academic position at research university'
      ],
      sessionHistory: {
        total: 15,
        completed: 15,
        upcoming: 1,
        lastSession: '2026-01-07',
        nextSession: '2026-01-28'
      },
      progress: {
        goals: [
          {
            id: 1,
            title: 'Dissertation Topic Selection',
            status: 'completed',
            completedDate: '2025-09-15'
          },
          {
            id: 2,
            title: 'Literature Review',
            status: 'completed',
            completedDate: '2025-11-01'
          },
          {
            id: 3,
            title: 'Research Methodology',
            status: 'in-progress',
            progress: 50
          },
          {
            id: 4,
            title: 'IRB Application',
            status: 'in-progress',
            progress: 30
          },
          {
            id: 5,
            title: 'Data Collection',
            status: 'pending'
          }
        ]
      }
    },
    '4': {
      id: '4',
      name: 'Vikram Patel',
      email: 'vikram.patel@college.edu',
      phone: '+1 (555) 456-7890',
      avatarInitials: 'VP',
      academicStage: 'UG',
      field: 'Engineering',
      specialization: 'Computer Engineering',
      institution: 'Georgia Tech',
      location: 'Atlanta, GA',
      currentGoal: 'Research graduate programs and prepare application materials',
      progressPercentage: 90,
      joinedDate: '2025-11-01',
      bio: 'Undergraduate student with strong academic record and research experience. Seeking guidance on graduate school selection and application strategy.',
      background: {
        undergrad: 'Georgia Institute of Technology - Computer Engineering (Expected 2026)',
        gpa: '3.85/4.0'
      },
      researchInterests: [
        'Machine Learning',
        'Computer Architecture',
        'Embedded Systems',
        'Robotics'
      ],
      achievements: [
        'Dean\'s List - 6 semesters',
        'Undergraduate Research Award',
        'Hackathon Winner - HackGT',
        'President of CS Club'
      ],
      careerGoals: [
        'Apply to top MS/PhD programs',
        'Complete GRE with 330+ score',
        'Publish undergraduate research',
        'Secure graduate funding'
      ],
      sessionHistory: {
        total: 6,
        completed: 5,
        upcoming: 1,
        lastSession: '2026-01-12',
        nextSession: '2026-01-26'
      },
      progress: {
        goals: [
          {
            id: 1,
            title: 'Graduate Program Research',
            status: 'completed',
            completedDate: '2025-11-15'
          },
          {
            id: 2,
            title: 'GRE Preparation',
            status: 'completed',
            completedDate: '2025-12-15'
          },
          {
            id: 3,
            title: 'Statement of Purpose Draft',
            status: 'in-progress',
            progress: 80
          },
          {
            id: 4,
            title: 'Letters of Recommendation',
            status: 'in-progress',
            progress: 100
          },
          {
            id: 5,
            title: 'Application Submission',
            status: 'pending'
          }
        ]
      }
    },
    '5': {
      id: '5',
      name: 'Meera Singh',
      email: 'meera.singh@university.edu',
      phone: '+1 (555) 567-8901',
      avatarInitials: 'MS',
      academicStage: 'Masters',
      field: 'Public Health',
      specialization: 'Epidemiology',
      institution: 'Johns Hopkins',
      location: 'Baltimore, MD',
      currentGoal: 'Complete thesis proposal and begin literature review',
      progressPercentage: 65,
      joinedDate: '2025-09-15',
      bio: 'Masters student passionate about global health and epidemiology. Exploring both PhD and industry career paths.',
      background: {
        undergrad: 'University of Delhi - Biology (2023)',
        masters: 'Johns Hopkins - Public Health (Expected 2026)',
        currentProgram: 'MPH in Epidemiology - Johns Hopkins'
      },
      researchInterests: [
        'Infectious Disease Epidemiology',
        'Global Health',
        'Health Policy',
        'Biostatistics'
      ],
      achievements: [
        'Delta Omega Honor Society',
        'Research Fellowship - Bloomberg School',
        'Graduate Student Award',
        'Conference Presentation - APHA'
      ],
      careerGoals: [
        'Complete MPH thesis',
        'Decide PhD vs. Industry path',
        'Build professional network',
        'Secure post-graduation position'
      ],
      sessionHistory: {
        total: 10,
        completed: 9,
        upcoming: 1,
        lastSession: '2026-01-15',
        nextSession: '2026-01-29'
      },
      progress: {
        goals: [
          {
            id: 1,
            title: 'Thesis Topic Selection',
            status: 'completed',
            completedDate: '2025-10-01'
          },
          {
            id: 2,
            title: 'Proposal Writing',
            status: 'completed',
            completedDate: '2025-12-15'
          },
          {
            id: 3,
            title: 'Literature Review',
            status: 'in-progress',
            progress: 60
          },
          {
            id: 4,
            title: 'Career Planning',
            status: 'in-progress',
            progress: 40
          },
          {
            id: 5,
            title: 'Thesis Writing',
            status: 'pending'
          }
        ]
      }
    }
  };

  const scholar = scholars[id as keyof typeof scholars];

  if (!scholar) {
    return (
      <MentorLayout>
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
            <User className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600 font-medium mb-2">Scholar not found</p>
            <Link
              to="/mentor/scholars"
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to My Scholars
            </Link>
          </div>
        </div>
      </MentorLayout>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-600 bg-green-100';
      case 'in-progress':
        return 'text-blue-600 bg-blue-100';
      case 'pending':
        return 'text-gray-600 bg-gray-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <MentorLayout>
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <Link
          to="/mentor/scholars"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm font-medium">Back to My Scholars</span>
        </Link>

        {/* Header Card */}
        <div className="bg-white rounded-xl border border-gray-200 mb-6">
          <div className="p-6">
            <div className="flex items-start gap-6">
              {/* Avatar */}
              <div className="w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center text-white text-3xl font-semibold flex-shrink-0">
                {scholar.avatarInitials}
              </div>

              {/* Info */}
              <div className="flex-1">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">{scholar.name}</h1>
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-sm px-3 py-1 bg-blue-100 text-blue-800 rounded-full font-medium">
                        {scholar.academicStage}
                      </span>
                      <span className="text-gray-600">{scholar.field}</span>
                    </div>
                    <p className="text-sm text-gray-600">{scholar.specialization}</p>
                  </div>
                </div>

                {/* Contact Info */}
                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Mail className="w-4 h-4" />
                    <a href={`mailto:${scholar.email}`} className="hover:text-blue-600">
                      {scholar.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Phone className="w-4 h-4" />
                    <a href={`tel:${scholar.phone}`} className="hover:text-blue-600">
                      {scholar.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin className="w-4 h-4" />
                    {scholar.location}
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                  <GraduationCap className="w-4 h-4" />
                  {scholar.institution}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3">
                  <Link
                    to={`/mentor/messages/scholars?scholar=${scholar.id}`}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Send Message
                  </Link>
                  <Link
                    to={`/mentor/sessions/upcoming`}
                    className="px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
                  >
                    <Calendar className="w-4 h-4" />
                    Schedule Session
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="col-span-2 space-y-6">
            {/* About */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">About</h2>
              <p className="text-gray-700 leading-relaxed">{scholar.bio}</p>
            </div>

            {/* Current Goal & Progress */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center gap-2 mb-4">
                <Target className="w-5 h-5 text-blue-600" />
                <h2 className="text-xl font-semibold text-gray-900">Current Goal</h2>
              </div>
              <p className="text-gray-700 mb-4">{scholar.currentGoal}</p>
              
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-gray-600 font-medium">Overall Progress</span>
                  <span className="text-gray-900 font-bold">{scholar.progressPercentage}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-blue-600 h-3 rounded-full transition-all"
                    style={{ width: `${scholar.progressPercentage}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Academic Background */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center gap-2 mb-4">
                <BookOpen className="w-5 h-5 text-blue-600" />
                <h2 className="text-xl font-semibold text-gray-900">Academic Background</h2>
              </div>
              <div className="space-y-3">
                {scholar.background.undergrad && (
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-gray-900">Undergraduate</p>
                      <p className="text-sm text-gray-600">{scholar.background.undergrad}</p>
                    </div>
                  </div>
                )}
                {scholar.background.masters && (
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-gray-900">Master's</p>
                      <p className="text-sm text-gray-600">{scholar.background.masters}</p>
                    </div>
                  </div>
                )}
                {scholar.background.currentProgram && (
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-gray-900">Current Program</p>
                      <p className="text-sm text-gray-600">{scholar.background.currentProgram}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Progress Tracking */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-blue-600" />
                <h2 className="text-xl font-semibold text-gray-900">Progress Milestones</h2>
              </div>
              <div className="space-y-3">
                {scholar.progress.goals.map((goal) => (
                  <div key={goal.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3 flex-1">
                      {goal.status === 'completed' && (
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                      )}
                      {goal.status === 'in-progress' && (
                        <Clock className="w-5 h-5 text-blue-600 flex-shrink-0" />
                      )}
                      {goal.status === 'pending' && (
                        <div className="w-5 h-5 border-2 border-gray-300 rounded-full flex-shrink-0" />
                      )}
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">{goal.title}</p>
                        {goal.status === 'completed' && goal.completedDate && (
                          <p className="text-xs text-gray-500">Completed: {new Date(goal.completedDate).toLocaleDateString()}</p>
                        )}
                        {goal.status === 'in-progress' && goal.progress !== undefined && (
                          <div className="mt-1">
                            <div className="w-full bg-gray-200 rounded-full h-1.5">
                              <div
                                className="bg-blue-600 h-1.5 rounded-full"
                                style={{ width: `${goal.progress}%` }}
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${getStatusColor(goal.status)}`}>
                      {goal.status === 'in-progress' ? 'In Progress' : goal.status === 'completed' ? 'Completed' : 'Pending'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Session History */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center gap-2 mb-4">
                <Calendar className="w-5 h-5 text-blue-600" />
                <h2 className="text-lg font-semibold text-gray-900">Session History</h2>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Total Sessions</span>
                  <span className="text-lg font-bold text-gray-900">{scholar.sessionHistory.total}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Completed</span>
                  <span className="text-sm font-medium text-gray-900">{scholar.sessionHistory.completed}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Last Session</span>
                  <span className="text-sm font-medium text-gray-900">
                    {new Date(scholar.sessionHistory.lastSession).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Next Session</span>
                  <span className="text-sm font-medium text-blue-600">
                    {new Date(scholar.sessionHistory.nextSession).toLocaleDateString()}
                  </span>
                </div>
              </div>
              <Link
                to="/mentor/sessions/upcoming"
                className="mt-4 w-full px-4 py-2 border border-blue-600 text-blue-600 hover:bg-blue-50 text-sm font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                View All Sessions
              </Link>
            </div>

            {/* Research Interests */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center gap-2 mb-4">
                <BookOpen className="w-5 h-5 text-blue-600" />
                <h2 className="text-lg font-semibold text-gray-900">Research Interests</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {scholar.researchInterests.map((interest, index) => (
                  <span
                    key={index}
                    className="text-xs px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full font-medium"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center gap-2 mb-4">
                <Award className="w-5 h-5 text-blue-600" />
                <h2 className="text-lg font-semibold text-gray-900">Achievements</h2>
              </div>
              <ul className="space-y-2">
                {scholar.achievements.map((achievement, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                    <span className="text-sm text-gray-700">{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Career Goals */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center gap-2 mb-4">
                <Briefcase className="w-5 h-5 text-blue-600" />
                <h2 className="text-lg font-semibold text-gray-900">Career Goals</h2>
              </div>
              <ul className="space-y-2">
                {scholar.careerGoals.map((goal, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                    <span className="text-sm text-gray-700">{goal}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </MentorLayout>
  );
}
