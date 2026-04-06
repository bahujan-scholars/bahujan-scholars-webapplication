import { AdminLayout } from '@/app/components/AdminLayout';
import { useState } from 'react';
import {
  BookOpen, Users, TrendingUp, Award, Plus, Search, Filter, ChevronDown,
  Eye, Edit, UserPlus, Archive, X, CheckCircle, Video, FileText, 
  ClipboardCheck, ChevronRight, GripVertical, Trash2, Upload, Save,
  Play, Download, BarChart3, Calendar, Clock, Target, Move
} from 'lucide-react';

type CourseStatus = 'Draft' | 'Active' | 'Archived';
type CourseLevel = 'Beginner' | 'Intermediate' | 'Advanced';
type CourseType = 'Self-Paced' | 'Instructor-Led' | 'Hybrid';
type ModuleContentType = 'Video' | 'Reading' | 'Assignment' | 'Quiz';

interface ModuleContent {
  id: string;
  type: ModuleContentType;
  title: string;
  description: string;
  duration?: string;
  required: boolean;
}

interface Module {
  id: string;
  title: string;
  description: string;
  order: number;
  contents: ModuleContent[];
  estimatedHours: number;
}

interface Enrollment {
  scholarId: string;
  scholarName: string;
  enrolledDate: string;
  progress: number;
  completedModules: number;
  totalModules: number;
  lastActivity: string;
  status: 'Active' | 'Completed' | 'Dropped';
}

interface Course {
  id: string;
  title: string;
  description: string;
  level: CourseLevel;
  type: CourseType;
  status: CourseStatus;
  discipline: string;
  instructors: string[];
  modules: Module[];
  enrolledCount: number;
  completionRate: number;
  visibility: 'Public' | 'Mentees Only' | 'Invited Only';
  thumbnail?: string;
  createdDate: string;
  lastUpdated: string;
  enrollments: Enrollment[];
}

export default function CoursesManagementPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [statusFilter, setStatusFilter] = useState('all');
  const [levelFilter, setLevelFilter] = useState('all');
  const [disciplineFilter, setDisciplineFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');

  // Modal states
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showEnrollmentModal, setShowEnrollmentModal] = useState(false);
  const [showModuleModal, setShowModuleModal] = useState(false);
  const [showContentModal, setShowContentModal] = useState(false);
  const [showArchiveModal, setShowArchiveModal] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [selectedModule, setSelectedModule] = useState<Module | null>(null);
  const [viewingCourseDetail, setViewingCourseDetail] = useState<string | null>(null);

  // Form states
  const [courseTitle, setCourseTitle] = useState('');
  const [courseDescription, setCourseDescription] = useState('');
  const [courseLevel, setCourseLevel] = useState<CourseLevel>('Beginner');
  const [courseType, setCourseType] = useState<CourseType>('Self-Paced');
  const [courseDiscipline, setCourseDiscipline] = useState('');
  const [courseInstructors, setCourseInstructors] = useState('');
  const [courseVisibility, setCourseVisibility] = useState<'Public' | 'Mentees Only' | 'Invited Only'>('Mentees Only');

  // Module form states
  const [moduleTitle, setModuleTitle] = useState('');
  const [moduleDescription, setModuleDescription] = useState('');
  const [moduleHours, setModuleHours] = useState('');

  // Content form states
  const [contentType, setContentType] = useState<ModuleContentType>('Video');
  const [contentTitle, setContentTitle] = useState('');
  const [contentDescription, setContentDescription] = useState('');
  const [contentDuration, setContentDuration] = useState('');
  const [contentRequired, setContentRequired] = useState(true);
  const [contentFile, setContentFile] = useState<File | null>(null);

  // Toast
  const [toastMessage, setToastMessage] = useState('');

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(''), 3000);
  };

  // Mock data
  const courses: Course[] = [
    {
      id: 'c1',
      title: 'Research Methods for Social Sciences',
      description: 'Comprehensive course covering qualitative and quantitative research methodologies',
      level: 'Intermediate',
      type: 'Instructor-Led',
      status: 'Active',
      discipline: 'Social Sciences',
      instructors: ['Dr. Priya Sharma', 'Dr. Arun Kumar'],
      modules: [
        {
          id: 'm1',
          title: 'Introduction to Research Design',
          description: 'Fundamentals of research methodology',
          order: 1,
          estimatedHours: 4,
          contents: [
            {
              id: 'c1',
              type: 'Video',
              title: 'Welcome and Overview',
              description: 'Course introduction',
              duration: '15 min',
              required: true
            },
            {
              id: 'c2',
              type: 'Reading',
              title: 'Research Paradigms',
              description: 'Core reading on research approaches',
              duration: '30 min',
              required: true
            },
            {
              id: 'c3',
              type: 'Assignment',
              title: 'Research Proposal Draft',
              description: 'Submit initial research proposal',
              required: true
            }
          ]
        },
        {
          id: 'm2',
          title: 'Data Collection Methods',
          description: 'Survey design, interviews, and observations',
          order: 2,
          estimatedHours: 6,
          contents: []
        },
        {
          id: 'm3',
          title: 'Data Analysis Techniques',
          description: 'Statistical and thematic analysis',
          order: 3,
          estimatedHours: 8,
          contents: []
        }
      ],
      enrolledCount: 45,
      completionRate: 67,
      visibility: 'Mentees Only',
      createdDate: '2025-12-01',
      lastUpdated: '2026-01-20',
      enrollments: [
        {
          scholarId: 's1',
          scholarName: 'Kavita Desai',
          enrolledDate: '2026-01-05',
          progress: 85,
          completedModules: 2,
          totalModules: 3,
          lastActivity: '2026-01-22',
          status: 'Active'
        },
        {
          scholarId: 's2',
          scholarName: 'Ravi Patel',
          enrolledDate: '2026-01-08',
          progress: 45,
          completedModules: 1,
          totalModules: 3,
          lastActivity: '2026-01-21',
          status: 'Active'
        }
      ]
    },
    {
      id: 'c2',
      title: 'Academic Writing & Publishing',
      description: 'Master the art of writing research papers and navigating the publication process',
      level: 'Advanced',
      type: 'Self-Paced',
      status: 'Active',
      discipline: 'Academic Skills',
      instructors: ['Prof. Meera Iyer'],
      modules: [
        {
          id: 'm4',
          title: 'Structure of Research Papers',
          description: 'Learn IMRaD format and conventions',
          order: 1,
          estimatedHours: 3,
          contents: []
        },
        {
          id: 'm5',
          title: 'Literature Review Writing',
          description: 'Crafting comprehensive literature reviews',
          order: 2,
          estimatedHours: 5,
          contents: []
        }
      ],
      enrolledCount: 32,
      completionRate: 78,
      visibility: 'Mentees Only',
      createdDate: '2025-11-15',
      lastUpdated: '2026-01-18',
      enrollments: []
    },
    {
      id: 'c3',
      title: 'Introduction to Graduate Studies',
      description: 'Essential skills and knowledge for starting your graduate journey',
      level: 'Beginner',
      type: 'Hybrid',
      status: 'Active',
      discipline: 'Academic Skills',
      instructors: ['Dr. Anjali Verma'],
      modules: [
        {
          id: 'm6',
          title: 'Navigating Graduate School',
          description: 'Understanding the graduate school landscape',
          order: 1,
          estimatedHours: 2,
          contents: []
        }
      ],
      enrolledCount: 67,
      completionRate: 82,
      visibility: 'Public',
      createdDate: '2025-10-01',
      lastUpdated: '2026-01-15',
      enrollments: []
    },
    {
      id: 'c4',
      title: 'Statistics for Research',
      description: 'Applied statistics and data analysis for research projects',
      level: 'Intermediate',
      type: 'Instructor-Led',
      status: 'Draft',
      discipline: 'Data Science',
      instructors: ['Dr. Suresh Iyer'],
      modules: [],
      enrolledCount: 0,
      completionRate: 0,
      visibility: 'Mentees Only',
      createdDate: '2026-01-10',
      lastUpdated: '2026-01-10',
      enrollments: []
    }
  ];

  const disciplines = ['Social Sciences', 'Academic Skills', 'Data Science', 'Computer Science', 'Economics', 'Psychology'];

  // Stats
  const stats = {
    totalCourses: courses.length,
    activeCourses: courses.filter(c => c.status === 'Active').length,
    enrolledScholars: courses.reduce((sum, c) => sum + c.enrolledCount, 0),
    avgCompletionRate: Math.round(
      courses.filter(c => c.enrolledCount > 0).reduce((sum, c) => sum + c.completionRate, 0) / 
      courses.filter(c => c.enrolledCount > 0).length
    )
  };

  // Filtering
  const filteredCourses = courses.filter(c => {
    if (statusFilter !== 'all' && c.status !== statusFilter) return false;
    if (levelFilter !== 'all' && c.level !== levelFilter) return false;
    if (disciplineFilter !== 'all' && c.discipline !== disciplineFilter) return false;
    if (typeFilter !== 'all' && c.type !== typeFilter) return false;
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        c.title.toLowerCase().includes(query) ||
        c.description.toLowerCase().includes(query) ||
        c.discipline.toLowerCase().includes(query) ||
        c.instructors.some(i => i.toLowerCase().includes(query))
      );
    }
    
    return true;
  });

  const getStatusColor = (status: CourseStatus) => {
    switch (status) {
      case 'Active':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'Draft':
        return 'bg-gray-100 text-gray-700 border-gray-200';
      case 'Archived':
        return 'bg-red-100 text-red-700 border-red-200';
    }
  };

  const getLevelColor = (level: CourseLevel) => {
    switch (level) {
      case 'Beginner':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Intermediate':
        return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'Advanced':
        return 'bg-amber-100 text-amber-700 border-amber-200';
    }
  };

  // Handlers
  const handleCreateCourse = () => {
    if (!courseTitle || !courseDiscipline) {
      showToast('Please fill in all required fields');
      return;
    }
    showToast(`Course "${courseTitle}" created successfully`);
    setShowCreateModal(false);
    resetCourseForm();
  };

  const handleEditCourse = () => {
    if (!courseTitle || !courseDiscipline) {
      showToast('Please fill in all required fields');
      return;
    }
    showToast(`Course "${courseTitle}" updated successfully`);
    setShowEditModal(false);
    setSelectedCourse(null);
    resetCourseForm();
  };

  const handleAddModule = () => {
    if (!moduleTitle) {
      showToast('Please enter module title');
      return;
    }
    showToast(`Module "${moduleTitle}" added successfully`);
    setShowModuleModal(false);
    resetModuleForm();
  };

  const handleAddContent = () => {
    if (!contentTitle) {
      showToast('Please enter content title');
      return;
    }
    showToast(`Content "${contentTitle}" added successfully`);
    setShowContentModal(false);
    resetContentForm();
  };

  const handleArchiveCourse = () => {
    showToast(`Course "${selectedCourse?.title}" archived successfully`);
    setShowArchiveModal(false);
    setSelectedCourse(null);
  };

  const resetCourseForm = () => {
    setCourseTitle('');
    setCourseDescription('');
    setCourseLevel('Beginner');
    setCourseType('Self-Paced');
    setCourseDiscipline('');
    setCourseInstructors('');
    setCourseVisibility('Mentees Only');
  };

  const resetModuleForm = () => {
    setModuleTitle('');
    setModuleDescription('');
    setModuleHours('');
  };

  const resetContentForm = () => {
    setContentType('Video');
    setContentTitle('');
    setContentDescription('');
    setContentDuration('');
    setContentRequired(true);
    setContentFile(null);
  };

  const openEditModal = (course: Course) => {
    setSelectedCourse(course);
    setCourseTitle(course.title);
    setCourseDescription(course.description);
    setCourseLevel(course.level);
    setCourseType(course.type);
    setCourseDiscipline(course.discipline);
    setCourseInstructors(course.instructors.join(', '));
    setCourseVisibility(course.visibility);
    setShowEditModal(true);
  };

  const openEnrollmentModal = (course: Course) => {
    setSelectedCourse(course);
    setShowEnrollmentModal(true);
  };

  const openArchiveModal = (course: Course) => {
    setSelectedCourse(course);
    setShowArchiveModal(true);
  };

  const openModuleModal = (course: Course, module?: Module) => {
    setSelectedCourse(course);
    if (module) {
      setSelectedModule(module);
      setModuleTitle(module.title);
      setModuleDescription(module.description);
      setModuleHours(module.estimatedHours.toString());
    } else {
      setSelectedModule(null);
      resetModuleForm();
    }
    setShowModuleModal(true);
  };

  const openContentModal = (module: Module) => {
    setSelectedModule(module);
    resetContentForm();
    setShowContentModal(true);
  };

  // Course Detail View
  if (viewingCourseDetail) {
    const course = courses.find(c => c.id === viewingCourseDetail);
    if (!course) {
      setViewingCourseDetail(null);
      return null;
    }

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
            onClick={() => setViewingCourseDetail(null)}
            className="mb-6 flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
          >
            <ChevronRight className="w-4 h-4 rotate-180" />
            Back to Courses
          </button>

          {/* Course Header */}
          <div className="bg-white rounded-xl border border-gray-200 p-8 mb-6">
            <div className="flex items-start justify-between mb-6">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <h1 className="text-3xl font-bold text-gray-900">{course.title}</h1>
                  <span className={`px-3 py-1 text-sm font-semibold rounded-full border ${getStatusColor(course.status)}`}>
                    {course.status}
                  </span>
                  <span className={`px-3 py-1 text-sm font-semibold rounded-full border ${getLevelColor(course.level)}`}>
                    {course.level}
                  </span>
                </div>
                <p className="text-gray-600 text-lg mb-4">{course.description}</p>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Type</p>
                    <p className="font-semibold text-gray-900">{course.type}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Discipline</p>
                    <p className="font-semibold text-gray-900">{course.discipline}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Visibility</p>
                    <p className="font-semibold text-gray-900">{course.visibility}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Modules</p>
                    <p className="font-semibold text-gray-900">{course.modules.length}</p>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col gap-2 ml-6">
                <button
                  onClick={() => openEditModal(course)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold flex items-center gap-2"
                >
                  <Edit className="w-4 h-4" />
                  Edit Course
                </button>
                {course.status === 'Active' && (
                  <button
                    onClick={() => openArchiveModal(course)}
                    className="px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold flex items-center gap-2"
                  >
                    <Archive className="w-4 h-4" />
                    Archive
                  </button>
                )}
              </div>
            </div>

            {/* Instructors */}
            {course.instructors.length > 0 && (
              <div className="pt-6 border-t border-gray-200">
                <h3 className="text-sm font-semibold text-gray-700 mb-3">Instructors</h3>
                <div className="flex flex-wrap gap-2">
                  {course.instructors.map((instructor, idx) => (
                    <span key={idx} className="px-3 py-1.5 bg-indigo-50 text-indigo-700 rounded-lg text-sm font-medium border border-indigo-200">
                      {instructor}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-3xl font-bold text-gray-900">{course.enrolledCount}</p>
                  <p className="text-sm font-semibold text-gray-700">Enrolled Scholars</p>
                </div>
              </div>
              <button
                onClick={() => openEnrollmentModal(course)}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                Manage Enrollments →
              </button>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-green-100 rounded-lg">
                  <Award className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-3xl font-bold text-gray-900">{course.completionRate}%</p>
                  <p className="text-sm font-semibold text-gray-700">Completion Rate</p>
                </div>
              </div>
              <div className="mt-2 bg-gray-200 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full" style={{ width: `${course.completionRate}%` }} />
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-purple-100 rounded-lg">
                  <BookOpen className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-3xl font-bold text-gray-900">{course.modules.length}</p>
                  <p className="text-sm font-semibold text-gray-700">Total Modules</p>
                </div>
              </div>
              <button
                onClick={() => openModuleModal(course)}
                className="text-sm text-purple-600 hover:text-purple-700 font-medium"
              >
                + Add Module
              </button>
            </div>
          </div>

          {/* Module Builder */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <BookOpen className="w-5 h-5" />
                Course Modules
              </h2>
              <button
                onClick={() => openModuleModal(course)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Add Module
              </button>
            </div>

            {course.modules.length === 0 ? (
              <div className="text-center py-12">
                <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-900 font-semibold mb-2">No modules yet</p>
                <p className="text-sm text-gray-500 mb-4">Add your first module to start building the course curriculum</p>
                <button
                  onClick={() => openModuleModal(course)}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold inline-flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Add First Module
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {course.modules.map((module, idx) => (
                  <div key={module.id} className="border border-gray-200 rounded-lg">
                    <div className="p-4 bg-gray-50 flex items-center justify-between">
                      <div className="flex items-center gap-3 flex-1">
                        <button className="cursor-move p-1 hover:bg-gray-200 rounded">
                          <GripVertical className="w-5 h-5 text-gray-400" />
                        </button>
                        <div className="flex items-center gap-3 flex-1">
                          <span className="px-2.5 py-1 bg-blue-600 text-white rounded-lg text-sm font-bold">
                            {idx + 1}
                          </span>
                          <div className="flex-1">
                            <h3 className="font-bold text-gray-900">{module.title}</h3>
                            <p className="text-sm text-gray-600">{module.description}</p>
                            <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {module.estimatedHours}h
                              </span>
                              <span className="flex items-center gap-1">
                                <FileText className="w-3 h-3" />
                                {module.contents.length} contents
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => openContentModal(module)}
                          className="px-3 py-1.5 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm font-semibold flex items-center gap-1"
                        >
                          <Plus className="w-3 h-3" />
                          Content
                        </button>
                        <button
                          onClick={() => openModuleModal(course, module)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            if (window.confirm(`Delete module "${module.title}"?`)) {
                              showToast('Module deleted successfully');
                            }
                          }}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Module Contents */}
                    {module.contents.length > 0 && (
                      <div className="p-4 space-y-2">
                        {module.contents.map((content) => (
                          <div key={content.id} className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200">
                            <div className="flex items-center gap-3">
                              <div className={`p-2 rounded-lg ${
                                content.type === 'Video' ? 'bg-red-100' :
                                content.type === 'Reading' ? 'bg-blue-100' :
                                content.type === 'Assignment' ? 'bg-purple-100' : 'bg-green-100'
                              }`}>
                                {content.type === 'Video' ? <Play className="w-4 h-4 text-red-600" /> :
                                 content.type === 'Reading' ? <FileText className="w-4 h-4 text-blue-600" /> :
                                 content.type === 'Assignment' ? <ClipboardCheck className="w-4 h-4 text-purple-600" /> :
                                 <CheckCircle className="w-4 h-4 text-green-600" />}
                              </div>
                              <div>
                                <div className="flex items-center gap-2">
                                  <p className="font-semibold text-gray-900 text-sm">{content.title}</p>
                                  {content.required && (
                                    <span className="px-2 py-0.5 bg-red-100 text-red-700 rounded text-xs font-semibold">Required</span>
                                  )}
                                </div>
                                <p className="text-xs text-gray-500">{content.description}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              {content.duration && (
                                <span className="text-xs text-gray-500">{content.duration}</span>
                              )}
                              <button
                                onClick={() => {
                                  if (window.confirm(`Delete content "${content.title}"?`)) {
                                    showToast('Content deleted successfully');
                                  }
                                }}
                                className="p-1.5 text-red-600 hover:bg-red-50 rounded"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Scholar Progress */}
          {course.enrollments.length > 0 && (
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <BarChart3 className="w-5 h-5" />
                  Scholar Progress
                </h2>
                <button
                  onClick={() => showToast('Progress report exported')}
                  className="px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Export Report
                </button>
              </div>

              <div className="space-y-3">
                {course.enrollments.map((enrollment) => (
                  <div key={enrollment.scholarId} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                          {enrollment.scholarName.charAt(0)}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">{enrollment.scholarName}</p>
                          <p className="text-xs text-gray-500">
                            Enrolled {new Date(enrollment.enrolledDate).toLocaleDateString()} • 
                            Last active {new Date(enrollment.lastActivity).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-gray-900">{enrollment.progress}%</p>
                        <p className="text-xs text-gray-500">
                          {enrollment.completedModules}/{enrollment.totalModules} modules
                        </p>
                      </div>
                    </div>
                    <div className="bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${enrollment.progress >= 70 ? 'bg-green-600' : enrollment.progress >= 40 ? 'bg-amber-600' : 'bg-red-600'}`}
                        style={{ width: `${enrollment.progress}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Modals */}
          {showEditModal && selectedCourse && (
            <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowEditModal(false)}>
              <div className="bg-white rounded-xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                <div className="sticky top-0 bg-white border-b border-gray-200 p-6 z-10">
                  <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-gray-900">Edit Course</h2>
                    <button onClick={() => setShowEditModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                <div className="p-6 space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Course Title <span className="text-red-600">*</span></label>
                    <input type="text" value={courseTitle} onChange={(e) => setCourseTitle(e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Description <span className="text-red-600">*</span></label>
                    <textarea value={courseDescription} onChange={(e) => setCourseDescription(e.target.value)} rows={4} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Level</label>
                      <select value={courseLevel} onChange={(e) => setCourseLevel(e.target.value as CourseLevel)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                        <option value="Beginner">Beginner</option>
                        <option value="Intermediate">Intermediate</option>
                        <option value="Advanced">Advanced</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Type</label>
                      <select value={courseType} onChange={(e) => setCourseType(e.target.value as CourseType)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                        <option value="Self-Paced">Self-Paced</option>
                        <option value="Instructor-Led">Instructor-Led</option>
                        <option value="Hybrid">Hybrid</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Discipline <span className="text-red-600">*</span></label>
                    <select value={courseDiscipline} onChange={(e) => setCourseDiscipline(e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                      <option value="">Select discipline</option>
                      {disciplines.map(d => <option key={d} value={d}>{d}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Instructors (comma-separated)</label>
                    <input type="text" value={courseInstructors} onChange={(e) => setCourseInstructors(e.target.value)} placeholder="e.g., Dr. Priya Sharma, Dr. Arun Kumar" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Visibility</label>
                    <select value={courseVisibility} onChange={(e) => setCourseVisibility(e.target.value as any)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                      <option value="Public">Public</option>
                      <option value="Mentees Only">Mentees Only</option>
                      <option value="Invited Only">Invited Only</option>
                    </select>
                  </div>
                </div>
                <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 p-6 flex justify-end gap-3">
                  <button onClick={() => setShowEditModal(false)} className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 font-semibold">Cancel</button>
                  <button onClick={handleEditCourse} className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold">Save Changes</button>
                </div>
              </div>
            </div>
          )}

          {showEnrollmentModal && selectedCourse && (
            <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowEnrollmentModal(false)}>
              <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                <div className="sticky top-0 bg-white border-b border-gray-200 p-6 z-10">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">Manage Enrollments</h2>
                      <p className="text-sm text-gray-600 mt-1">{selectedCourse.title}</p>
                    </div>
                    <button onClick={() => setShowEnrollmentModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                <div className="p-6">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 flex items-center justify-between">
                    <div>
                      <p className="text-2xl font-bold text-blue-900">{selectedCourse.enrolledCount}</p>
                      <p className="text-sm text-blue-700">Total Enrolled</p>
                    </div>
                    <button onClick={() => showToast('Scholar added to course')} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold flex items-center gap-2">
                      <UserPlus className="w-4 h-4" />
                      Add Scholar
                    </button>
                  </div>

                  {selectedCourse.enrollments.length === 0 ? (
                    <div className="text-center py-12">
                      <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-900 font-semibold mb-2">No enrollments yet</p>
                      <p className="text-sm text-gray-500">Scholars will appear here once enrolled</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {selectedCourse.enrollments.map((enrollment) => (
                        <div key={enrollment.scholarId} className="p-4 bg-gray-50 rounded-lg border border-gray-200 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                              {enrollment.scholarName.charAt(0)}
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">{enrollment.scholarName}</p>
                              <p className="text-xs text-gray-500">Progress: {enrollment.progress}% • {enrollment.completedModules}/{enrollment.totalModules} modules</p>
                            </div>
                          </div>
                          <button
                            onClick={() => {
                              if (window.confirm(`Remove ${enrollment.scholarName} from this course?`)) {
                                showToast('Scholar removed from course');
                              }
                            }}
                            className="px-3 py-1.5 text-red-600 hover:bg-red-50 rounded-lg text-sm font-semibold"
                          >
                            Remove
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {showModuleModal && selectedCourse && (
            <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowModuleModal(false)}>
              <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full" onClick={(e) => e.stopPropagation()}>
                <div className="border-b border-gray-200 p-6">
                  <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-gray-900">{selectedModule ? 'Edit' : 'Add'} Module</h2>
                    <button onClick={() => setShowModuleModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                <div className="p-6 space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Module Title <span className="text-red-600">*</span></label>
                    <input type="text" value={moduleTitle} onChange={(e) => setModuleTitle(e.target.value)} placeholder="e.g., Introduction to Research Design" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
                    <textarea value={moduleDescription} onChange={(e) => setModuleDescription(e.target.value)} rows={3} placeholder="Brief description of module content..." className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Estimated Hours</label>
                    <input type="number" value={moduleHours} onChange={(e) => setModuleHours(e.target.value)} placeholder="e.g., 4" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
                  </div>
                </div>
                <div className="bg-gray-50 border-t border-gray-200 p-6 flex justify-end gap-3">
                  <button onClick={() => setShowModuleModal(false)} className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 font-semibold">Cancel</button>
                  <button onClick={handleAddModule} className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold">{selectedModule ? 'Update' : 'Add'} Module</button>
                </div>
              </div>
            </div>
          )}

          {showContentModal && selectedModule && (
            <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowContentModal(false)}>
              <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                <div className="sticky top-0 bg-white border-b border-gray-200 p-6 z-10">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">Add Content</h2>
                      <p className="text-sm text-gray-600 mt-1">{selectedModule.title}</p>
                    </div>
                    <button onClick={() => setShowContentModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                <div className="p-6 space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Content Type</label>
                    <select value={contentType} onChange={(e) => setContentType(e.target.value as ModuleContentType)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                      <option value="Video">Video</option>
                      <option value="Reading">Reading Material</option>
                      <option value="Assignment">Assignment</option>
                      <option value="Quiz">Quiz</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Content Title <span className="text-red-600">*</span></label>
                    <input type="text" value={contentTitle} onChange={(e) => setContentTitle(e.target.value)} placeholder="e.g., Welcome and Overview" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
                    <textarea value={contentDescription} onChange={(e) => setContentDescription(e.target.value)} rows={3} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Duration (optional)</label>
                    <input type="text" value={contentDuration} onChange={(e) => setContentDuration(e.target.value)} placeholder="e.g., 15 min" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Upload File</label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors">
                      <Upload className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                      <input type="file" onChange={(e) => { if (e.target.files && e.target.files[0]) { setContentFile(e.target.files[0]); } }} className="hidden" id="content-upload" />
                      <label htmlFor="content-upload" className="cursor-pointer">
                        <span className="text-blue-600 font-medium">Click to upload</span>
                        <span className="text-gray-500"> or drag and drop</span>
                      </label>
                      {contentFile && (
                        <div className="mt-4 p-3 bg-blue-50 rounded-lg inline-flex items-center gap-2">
                          <FileText className="w-4 h-4 text-blue-600" />
                          <span className="text-sm font-medium text-blue-900">{contentFile.name}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <input type="checkbox" id="required" checked={contentRequired} onChange={(e) => setContentRequired(e.target.checked)} className="w-4 h-4 text-blue-600 rounded" />
                    <label htmlFor="required" className="text-sm font-semibold text-gray-700">Required content</label>
                  </div>
                </div>
                <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 p-6 flex justify-end gap-3">
                  <button onClick={() => setShowContentModal(false)} className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 font-semibold">Cancel</button>
                  <button onClick={handleAddContent} className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold">Add Content</button>
                </div>
              </div>
            </div>
          )}

          {showArchiveModal && selectedCourse && (
            <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowArchiveModal(false)}>
              <div className="bg-white rounded-xl shadow-2xl max-w-md w-full" onClick={(e) => e.stopPropagation()}>
                <div className="border-b border-gray-200 p-6">
                  <h2 className="text-2xl font-bold text-gray-900">Archive Course</h2>
                </div>
                <div className="p-6">
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-4">
                    <p className="text-amber-900 font-semibold mb-1">⚠️ Confirm Archive</p>
                    <p className="text-sm text-amber-700">This will archive "{selectedCourse.title}". Enrolled scholars will still have access, but new enrollments will be disabled.</p>
                  </div>
                </div>
                <div className="bg-gray-50 border-t border-gray-200 p-6 flex justify-end gap-3">
                  <button onClick={() => setShowArchiveModal(false)} className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 font-semibold">Cancel</button>
                  <button onClick={handleArchiveCourse} className="px-6 py-3 bg-amber-600 text-white rounded-lg hover:bg-amber-700 font-semibold">Archive Course</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </AdminLayout>
    );
  }

  // Main Courses List Page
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

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Courses Management</h1>
          <p className="text-gray-600">Create and manage structured learning courses for scholars</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <BookOpen className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-1">{stats.totalCourses}</p>
            <p className="text-sm font-semibold text-gray-700">Total Courses</p>
            <p className="text-xs text-gray-500 mt-1">All courses created</p>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-green-100 rounded-lg">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-1">{stats.activeCourses}</p>
            <p className="text-sm font-semibold text-gray-700">Active Courses</p>
            <p className="text-xs text-gray-500 mt-1">Currently running</p>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-purple-100 rounded-lg">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-1">{stats.enrolledScholars}</p>
            <p className="text-sm font-semibold text-gray-700">Enrolled Scholars</p>
            <p className="text-xs text-gray-500 mt-1">Across all courses</p>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-amber-100 rounded-lg">
                <Award className="w-6 h-6 text-amber-600" />
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-1">{stats.avgCompletionRate}%</p>
            <p className="text-sm font-semibold text-gray-700">Avg Completion Rate</p>
            <p className="text-xs text-gray-500 mt-1">Student success metric</p>
          </div>
        </div>

        {/* Action Bar */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
          <button
            onClick={() => setShowCreateModal(true)}
            className="px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Create Course
          </button>
        </div>

        {/* Filters Bar */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
          <div className="flex items-center gap-4 flex-wrap">
            <div className="relative flex-1 min-w-[250px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search courses by title, discipline, or instructor..."
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`px-4 py-2.5 rounded-lg border font-medium flex items-center gap-2 transition-colors ${
                showFilters ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
              }`}
            >
              <Filter className="w-4 h-4" />
              Filters
              <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
            </button>

            {(statusFilter !== 'all' || levelFilter !== 'all' || disciplineFilter !== 'all' || typeFilter !== 'all' || searchQuery) && (
              <button
                onClick={() => {
                  setStatusFilter('all');
                  setLevelFilter('all');
                  setDisciplineFilter('all');
                  setTypeFilter('all');
                  setSearchQuery('');
                }}
                className="px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 rounded-lg font-medium transition-colors"
              >
                Clear All
              </button>
            )}
          </div>

          {showFilters && (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4 pt-4 border-t border-gray-200">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Status</label>
                <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                  <option value="all">All Status</option>
                  <option value="Active">Active</option>
                  <option value="Draft">Draft</option>
                  <option value="Archived">Archived</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Level</label>
                <select value={levelFilter} onChange={(e) => setLevelFilter(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                  <option value="all">All Levels</option>
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Discipline</label>
                <select value={disciplineFilter} onChange={(e) => setDisciplineFilter(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                  <option value="all">All Disciplines</option>
                  {disciplines.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Type</label>
                <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                  <option value="all">All Types</option>
                  <option value="Self-Paced">Self-Paced</option>
                  <option value="Instructor-Led">Instructor-Led</option>
                  <option value="Hybrid">Hybrid</option>
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="mb-4">
          <p className="text-sm text-gray-600">
            Showing <span className="font-semibold text-gray-900">{filteredCourses.length}</span> of <span className="font-semibold text-gray-900">{courses.length}</span> courses
          </p>
        </div>

        {/* Courses List */}
        {filteredCourses.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 p-16 text-center">
            <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-900 font-semibold mb-2">
              {searchQuery || statusFilter !== 'all' || levelFilter !== 'all' || disciplineFilter !== 'all' || typeFilter !== 'all'
                ? 'No courses found'
                : 'No courses yet'}
            </p>
            <p className="text-sm text-gray-500 mb-4">
              {searchQuery || statusFilter !== 'all' || levelFilter !== 'all' || disciplineFilter !== 'all' || typeFilter !== 'all'
                ? 'Try adjusting your filters or search criteria'
                : 'Create your first course to get started'}
            </p>
            {!searchQuery && statusFilter === 'all' && levelFilter === 'all' && disciplineFilter === 'all' && typeFilter === 'all' && (
              <button
                onClick={() => setShowCreateModal(true)}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold inline-flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Create First Course
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredCourses.map((course) => (
              <div key={course.id} className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-xl font-bold text-gray-900">{course.title}</h3>
                    </div>
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">{course.description}</p>
                    <div className="flex flex-wrap gap-2">
                      <span className={`px-2.5 py-1 text-xs font-semibold rounded-full border ${getStatusColor(course.status)}`}>
                        {course.status}
                      </span>
                      <span className={`px-2.5 py-1 text-xs font-semibold rounded-full border ${getLevelColor(course.level)}`}>
                        {course.level}
                      </span>
                      <span className="px-2.5 py-1 text-xs font-semibold rounded-full border bg-blue-100 text-blue-700 border-blue-200">
                        {course.type}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-4 pb-4 border-b border-gray-200">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-gray-900">{course.modules.length}</p>
                    <p className="text-xs text-gray-500">Modules</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-gray-900">{course.enrolledCount}</p>
                    <p className="text-xs text-gray-500">Enrolled</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-gray-900">{course.completionRate}%</p>
                    <p className="text-xs text-gray-500">Completion</p>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-xs font-semibold text-gray-700 mb-2">Discipline</p>
                  <p className="text-sm text-gray-600">{course.discipline}</p>
                </div>

                {course.instructors.length > 0 && (
                  <div className="mb-4">
                    <p className="text-xs font-semibold text-gray-700 mb-2">Instructors</p>
                    <p className="text-sm text-gray-600">{course.instructors.join(', ')}</p>
                  </div>
                )}

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setViewingCourseDetail(course.id)}
                    className="flex-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold text-sm flex items-center justify-center gap-2"
                  >
                    <Eye className="w-4 h-4" />
                    View Course
                  </button>
                  <button
                    onClick={() => openEditModal(course)}
                    className="p-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                    title="Edit"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => openEnrollmentModal(course)}
                    className="p-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                    title="Manage Enrollment"
                  >
                    <UserPlus className="w-4 h-4" />
                  </button>
                  {course.status === 'Active' && (
                    <button
                      onClick={() => openArchiveModal(course)}
                      className="p-2 border border-amber-300 text-amber-600 rounded-lg hover:bg-amber-50"
                      title="Archive Course"
                    >
                      <Archive className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Create Course Modal */}
        {showCreateModal && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowCreateModal(false)}>
            <div className="bg-white rounded-xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="sticky top-0 bg-white border-b border-gray-200 p-6 z-10">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-900">Create New Course</h2>
                  <button onClick={() => setShowCreateModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Course Title <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    value={courseTitle}
                    onChange={(e) => setCourseTitle(e.target.value)}
                    placeholder="e.g., Research Methods for Social Sciences"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Description <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    value={courseDescription}
                    onChange={(e) => setCourseDescription(e.target.value)}
                    placeholder="Brief description of the course..."
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Level <span className="text-red-600">*</span>
                    </label>
                    <select
                      value={courseLevel}
                      onChange={(e) => setCourseLevel(e.target.value as CourseLevel)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Advanced">Advanced</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Course Type <span className="text-red-600">*</span>
                    </label>
                    <select
                      value={courseType}
                      onChange={(e) => setCourseType(e.target.value as CourseType)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="Self-Paced">Self-Paced</option>
                      <option value="Instructor-Led">Instructor-Led</option>
                      <option value="Hybrid">Hybrid</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Discipline <span className="text-red-600">*</span>
                  </label>
                  <select
                    value={courseDiscipline}
                    onChange={(e) => setCourseDiscipline(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select discipline</option>
                    {disciplines.map(d => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Instructors (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={courseInstructors}
                    onChange={(e) => setCourseInstructors(e.target.value)}
                    placeholder="e.g., Dr. Priya Sharma, Dr. Arun Kumar"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Visibility <span className="text-red-600">*</span>
                  </label>
                  <select
                    value={courseVisibility}
                    onChange={(e) => setCourseVisibility(e.target.value as 'Public' | 'Mentees Only' | 'Invited Only')}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="Public">Public (Anyone can enroll)</option>
                    <option value="Mentees Only">Mentees Only</option>
                    <option value="Invited Only">Invited Only</option>
                  </select>
                </div>
              </div>

              <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 p-6 flex justify-end gap-3">
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreateCourse}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
                >
                  Create Course
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
