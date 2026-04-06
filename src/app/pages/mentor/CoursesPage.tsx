import { MentorLayout } from '@/app/components/MentorLayout';
import { useState } from 'react';
import { BookOpen, Plus, Search, Users, Clock, FileText, ArrowRight, Tag, CheckCircle, Calendar } from 'lucide-react';

interface Course {
  id: string;
  title: string;
  description: string;
  instructor: string;
  category: 'Graduate School' | 'Research Skills' | 'Writing' | 'Career Development';
  duration: string;
  learners: number;
  status: 'Active' | 'Upcoming' | 'Completed';
}

export default function CoursesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showOfferModal, setShowOfferModal] = useState(false);
  const [courseTitle, setCourseTitle] = useState('');
  const [courseDescription, setCourseDescription] = useState('');
  const [courseCategory, setCourseCategory] = useState('Graduate School');
  const [courseDuration, setCourseDuration] = useState('short');

  // Mock courses data
  const courses: Course[] = [
    {
      id: '1',
      title: 'PhD Application Essentials',
      description: 'Comprehensive guide to PhD applications covering program selection, SOP writing, and interview preparation.',
      instructor: 'Dr. Priya Sharma',
      category: 'Graduate School',
      duration: '6 weeks',
      learners: 24,
      status: 'Active'
    },
    {
      id: '2',
      title: 'Research Methodology Fundamentals',
      description: 'Learn qualitative and quantitative research methods essential for graduate-level academic work.',
      instructor: 'Prof. Amit Kumar',
      category: 'Research Skills',
      duration: '8 weeks',
      learners: 18,
      status: 'Active'
    },
    {
      id: '3',
      title: 'Academic Writing Excellence',
      description: 'Master academic writing skills including research papers, literature reviews, and thesis writing.',
      instructor: 'Dr. Meena Iyer',
      category: 'Writing',
      duration: '4 weeks',
      learners: 31,
      status: 'Active'
    },
    {
      id: '4',
      title: 'Fellowship Application Strategies',
      description: 'Learn how to identify and apply for fellowships, grants, and funding opportunities.',
      instructor: 'Prof. Raj Kumar',
      category: 'Graduate School',
      duration: '3 weeks',
      learners: 27,
      status: 'Active'
    },
    {
      id: '5',
      title: 'Data Analysis for Social Scientists',
      description: 'Introduction to statistical analysis and data visualization for social science research.',
      instructor: 'Dr. Karthik Reddy',
      category: 'Research Skills',
      duration: '10 weeks',
      learners: 15,
      status: 'Active'
    },
    {
      id: '6',
      title: 'Career Planning for Academics',
      description: 'Navigate academic career paths, from postdoc positions to tenure track and beyond.',
      instructor: 'Prof. Suresh Nair',
      category: 'Career Development',
      duration: '5 weeks',
      learners: 22,
      status: 'Upcoming'
    }
  ];

  const categories = ['Graduate School', 'Research Skills', 'Writing', 'Career Development'];

  const getStatusColor = (status: Course['status']) => {
    switch (status) {
      case 'Active':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Upcoming':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Completed':
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getCategoryColor = (category: Course['category']) => {
    switch (category) {
      case 'Graduate School':
        return 'bg-blue-50 text-blue-700';
      case 'Research Skills':
        return 'bg-teal-50 text-teal-700';
      case 'Writing':
        return 'bg-purple-50 text-purple-700';
      case 'Career Development':
        return 'bg-amber-50 text-amber-700';
    }
  };

  const filteredCourses = courses.filter(course =>
    course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    course.instructor.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleOfferCourse = () => {
    // In real app, this would submit to backend for admin approval
    console.log('Offering course:', {
      courseTitle,
      courseDescription,
      courseCategory,
      courseDuration
    });
    setShowOfferModal(false);
    setCourseTitle('');
    setCourseDescription('');
    setCourseCategory('Graduate School');
    setCourseDuration('short');
  };

  return (
    <MentorLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-3">Courses</h1>
          <p className="text-lg text-gray-600">
            Teaching & learning space - view available courses and offer your own
          </p>
        </div>

        {/* Action Bar */}
        <div className="flex flex-col lg:flex-row gap-4 mb-8">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search courses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Offer Course Button */}
          <button
            onClick={() => setShowOfferModal(true)}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white font-semibold rounded-xl shadow-md transition-all whitespace-nowrap"
          >
            <Plus className="w-5 h-5" />
            Offer a Course
          </button>
        </div>

        {/* Info Banner */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-8">
          <div className="flex items-start gap-3">
            <BookOpen className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-blue-900 mb-1">
                About Courses
              </p>
              <p className="text-sm text-blue-800">
                Browse and access available courses. If you'd like to teach a course, click "Offer a Course" 
                to submit your proposal. All courses require admin approval before publishing.
              </p>
            </div>
          </div>
        </div>

        {/* Category Filter */}
        <div className="mb-6">
          <div className="flex flex-wrap gap-3">
            <button className="px-4 py-2 bg-gray-900 text-white rounded-lg font-medium">
              All Courses
            </button>
            {categories.map((category) => (
              <button
                key={category}
                className="px-4 py-2 bg-white border border-gray-300 hover:border-gray-400 text-gray-700 rounded-lg font-medium transition-colors"
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Courses Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className="bg-white border-2 border-gray-200 hover:border-blue-300 hover:shadow-lg rounded-xl p-6 transition-all"
            >
              {/* Course Header */}
              <div className="flex items-start justify-between mb-4">
                <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(course.status)}`}>
                  {course.status}
                </span>
                <span className={`px-3 py-1 rounded-lg text-xs font-semibold ${getCategoryColor(course.category)}`}>
                  {course.category}
                </span>
              </div>

              {/* Course Content */}
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {course.title}
              </h3>
              
              <p className="text-sm text-gray-600 mb-1">
                Instructor: <span className="font-semibold">{course.instructor}</span>
              </p>

              <p className="text-sm text-gray-700 mb-4 line-clamp-3">
                {course.description}
              </p>

              {/* Course Meta */}
              <div className="space-y-2 mb-4 pb-4 border-b border-gray-200">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Clock className="w-4 h-4 text-teal-600" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Users className="w-4 h-4 text-teal-600" />
                  <span>{course.learners} learners enrolled</span>
                </div>
              </div>

              {/* View Course Button */}
              <button className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors">
                <span>View Course</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredCourses.length === 0 && (
          <div className="bg-white rounded-xl border-2 border-gray-200 p-12 text-center">
            <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">No courses found</h3>
            <p className="text-gray-600">Try adjusting your search</p>
          </div>
        )}

        {/* My Course Proposals Section */}
        <div className="mt-12 bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-200 rounded-xl p-6">
          <div className="flex items-start gap-4 mb-4">
            <div className="p-3 bg-amber-100 rounded-lg">
              <FileText className="w-6 h-6 text-amber-700" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-gray-900 mb-2">My Course Proposals</h3>
              <p className="text-sm text-gray-700 mb-4">
                Track the status of courses you've proposed. Proposals are reviewed by admin before being published.
              </p>
            </div>
          </div>

          {/* Mock Proposals */}
          <div className="space-y-3">
            <div className="bg-white rounded-lg p-4 border border-amber-200">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-bold text-gray-900">Advanced Research Methods</h4>
                <span className="px-3 py-1 bg-yellow-100 text-yellow-800 text-xs font-bold rounded-full border border-yellow-200">
                  Under Review
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-2">
                Submitted on January 28, 2026
              </p>
              <p className="text-xs text-gray-500">
                Your course proposal is being reviewed by the admin team. You'll receive an email notification once it's approved.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Offer Course Modal */}
      {showOfferModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Offer a Course</h2>
              <button
                onClick={() => setShowOfferModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <span className="text-2xl text-gray-400">×</span>
              </button>
            </div>

            <div className="space-y-6">
              {/* Info Banner */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-900">
                  <span className="font-semibold">Admin Approval Required:</span> Your course proposal will be reviewed by the admin team before being published on the platform.
                </p>
              </div>

              {/* Course Title */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Course Title *
                </label>
                <input
                  type="text"
                  value={courseTitle}
                  onChange={(e) => setCourseTitle(e.target.value)}
                  placeholder="Enter course title"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Course Description */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Course Description *
                </label>
                <textarea
                  value={courseDescription}
                  onChange={(e) => setCourseDescription(e.target.value)}
                  placeholder="Describe what learners will gain from this course..."
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Category *
                </label>
                <select
                  value={courseCategory}
                  onChange={(e) => setCourseCategory(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              {/* Duration */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Course Duration *
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setCourseDuration('short')}
                    className={`px-4 py-3 rounded-lg border-2 font-medium transition-all ${
                      courseDuration === 'short'
                        ? 'border-blue-600 bg-blue-50 text-blue-900'
                        : 'border-gray-200 hover:border-gray-300 text-gray-700'
                    }`}
                  >
                    Short Term (2-4 weeks)
                  </button>
                  <button
                    onClick={() => setCourseDuration('long')}
                    className={`px-4 py-3 rounded-lg border-2 font-medium transition-all ${
                      courseDuration === 'long'
                        ? 'border-blue-600 bg-blue-50 text-blue-900'
                        : 'border-gray-200 hover:border-gray-300 text-gray-700'
                    }`}
                  >
                    Long Term (6-12 weeks)
                  </button>
                </div>
              </div>

              {/* Topics/Outline */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Course Topics/Outline
                </label>
                <textarea
                  placeholder="List the main topics or modules you plan to cover..."
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-4 border-t">
                <button
                  onClick={() => setShowOfferModal(false)}
                  className="flex-1 px-4 py-3 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg font-semibold transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleOfferCourse}
                  disabled={!courseTitle || !courseDescription}
                  className={`flex-1 px-4 py-3 rounded-lg font-semibold transition-colors ${
                    courseTitle && courseDescription
                      ? 'bg-teal-600 hover:bg-teal-700 text-white'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  Submit for Approval
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </MentorLayout>
  );
}
