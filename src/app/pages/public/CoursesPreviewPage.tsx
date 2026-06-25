import { PublicLayout } from '@/app/components/PublicLayout';
import { BookOpen, Clock, Layers, CheckCircle } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '@/app/contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from '@/app/components/ui/alert-dialog';

interface Course {
  id: string;
  title: string;
  facilitator: string;
  description: string;
  duration: string;
  modules: number;
  level: 'Beginner' | 'Intermediate' | 'All Levels';
  available: boolean;
}

export default function CoursesPreviewPage() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [showEnrollmentPrompt, setShowEnrollmentPrompt] = useState(false);
  const [showEnrollmentSuccess, setShowEnrollmentSuccess] = useState(false);
  const [showComingSoon, setShowComingSoon] = useState(false);

  const courses: Course[] = [
    {
      id: 'c1',
      title: 'Graduate School Application Mastery',
      facilitator: 'Dr. Priya Sharma',
      duration: '4 weeks',
      level: 'Beginner',
      modules: 12,
      description: 'Complete guide to preparing competitive graduate school applications with step-by-step guidance on essays, recommendations, and more.',
      available: true
    },
    {
      id: 'c2',
      title: 'Research Methodology Fundamentals',
      facilitator: 'Prof. Raj Kumar',
      duration: '6 weeks',
      level: 'Intermediate',
      modules: 18,
      description: 'Learn essential research methods and frameworks used in academic research across disciplines.',
      available: true
    },
    {
      id: 'c3',
      title: 'Academic Writing Excellence',
      facilitator: 'Dr. Anita Patel',
      duration: '5 weeks',
      level: 'All Levels',
      modules: 15,
      description: 'Master the art of academic writing, from literature reviews to publication-ready manuscripts.',
      available: true
    },
    {
      id: 'c4',
      title: 'Fellowship Application Strategies',
      facilitator: 'Prof. Meera Iyer',
      duration: '3 weeks',
      level: 'Beginner',
      modules: 10,
      description: 'Navigate the fellowship application process and secure funding for your graduate studies.',
      available: true
    },
    {
      id: 'c5',
      title: 'Navigating PhD Programs Globally',
      facilitator: 'Dr. Vikram Singh',
      duration: '4 weeks',
      level: 'All Levels',
      modules: 14,
      description: 'Explore PhD program options worldwide and understand application requirements across regions.',
      available: true
    },
    {
      id: 'c6',
      title: 'Quantitative Research Methods',
      facilitator: 'Prof. Lakshmi Rao',
      duration: '8 weeks',
      level: 'Intermediate',
      modules: 24,
      description: 'Advanced statistical methods and data analysis techniques for academic research.',
      available: false // Coming soon
    }
  ];

  const handleEnrollClick = (course: Course) => {
    setSelectedCourse(course);
    
    if (!course.available) {
      setShowComingSoon(true);
      return;
    }

    if (isAuthenticated) {
      // User is logged in, enroll them
      setShowEnrollmentSuccess(true);
    } else {
      // User is not logged in, show prompt
      setShowEnrollmentPrompt(true);
    }
  };

  const handleLoginRedirect = () => {
    setShowEnrollmentPrompt(false);
    navigate('/login', { state: { returnTo: '/courses' } });
  };

  const handleSignupRedirect = () => {
    setShowEnrollmentPrompt(false);
    navigate('/signup', { state: { returnTo: '/courses' } });
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner':
        return 'bg-green-100 text-green-900';
      case 'Intermediate':
        return 'bg-amber-100 text-amber-900';
      case 'All Levels':
        return 'bg-blue-100 text-blue-900';
      default:
        return 'bg-gray-100 text-gray-900';
    }
  };

  return (
    <PublicLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <h1 className="mb-4">Online Courses</h1>
          <p className="text-lg text-gray-700">
            Structured learning pathways to build academic skills and knowledge
          </p>
        </div>

        {/* Intro Banner */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 sm:p-8 mb-6">
          <p className="text-gray-900 mb-4">
            Create a free account to enroll in courses and track your learning progress. 
            Browsing courses is open to everyone.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              to="/signup"
              className="px-6 py-3 bg-blue-900 text-white rounded-lg hover:bg-blue-800 transition-colors inline-block text-center"
            >
              Create Free Account
            </Link>
            <Link
              to="/login"
              className="px-6 py-3 border border-blue-900 text-blue-900 rounded-lg hover:bg-blue-50 transition-colors inline-block text-center"
            >
              Log In
            </Link>
          </div>
        </div>

        {/* Context Note */}
        <div className="mb-12">
          <p className="text-sm text-gray-600">
            Courses are designed to complement Bahujan Scholars mentoring programs and are often 
            recommended by mentors during the academic journey.
          </p>
        </div>

        {/* Course Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <div
              key={course.id}
              className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-all hover:border-blue-300"
            >
              {/* Course Header with Icon */}
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 h-40 flex items-center justify-center">
                <BookOpen className="w-16 h-16 text-blue-900 opacity-40" />
              </div>

              <div className="p-6">
                {/* Level Badge */}
                <div className={`inline-block px-3 py-1 rounded-full text-sm mb-3 ${getLevelColor(course.level)}`}>
                  {course.level}
                </div>

                {/* Course Title */}
                <h3 className="mb-2">{course.title}</h3>

                {/* Facilitator */}
                <p className="text-sm text-gray-600 mb-3">
                  Facilitated by {course.facilitator}, a Bahujan Scholars mentor
                </p>

                {/* Description */}
                <p className="text-sm text-gray-700 mb-4">
                  {course.description}
                </p>

                {/* Course Metadata */}
                <div className="flex items-center justify-between text-sm text-gray-600 mb-5 pb-5 border-b border-gray-200">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Layers className="w-4 h-4" />
                    <span>{course.modules} modules</span>
                  </div>
                </div>

                {/* Enroll Button */}
                <button
                  onClick={() => handleEnrollClick(course)}
                  className="w-full px-6 py-3 bg-blue-900 text-white rounded-lg hover:bg-blue-800 transition-colors"
                >
                  {!course.available 
                    ? 'Coming Soon' 
                    : isAuthenticated 
                      ? 'Enroll' 
                      : 'Enroll to Access'
                  }
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Enrollment Login Prompt Dialog */}
      <AlertDialog open={showEnrollmentPrompt} onOpenChange={setShowEnrollmentPrompt}>
        <AlertDialogContent className="sm:max-w-md">
          <AlertDialogHeader>
            <AlertDialogTitle>Enroll in this course</AlertDialogTitle>
            <AlertDialogDescription asChild>
              <div className="space-y-3">
                <div>
                  This course is part of the Bahujan Scholars learning platform. 
                  Create a free account or log in to enroll and track your progress.
                </div>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex-col sm:flex-col gap-2">
            <button
              onClick={handleSignupRedirect}
              className="w-full px-6 py-3 bg-blue-900 text-white rounded-lg hover:bg-blue-800 transition-colors"
            >
              Create Free Account
            </button>
            <button
              onClick={handleLoginRedirect}
              className="w-full px-4 py-2 border border-blue-900 text-blue-900 rounded-lg hover:bg-blue-50 transition-colors"
            >
              Log In
            </button>
            <p className="text-xs text-center text-gray-500 mt-2">
              Free • No payment required • Mentoring-aligned learning
            </p>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Enrollment Success Dialog */}
      <AlertDialog open={showEnrollmentSuccess} onOpenChange={setShowEnrollmentSuccess}>
        <AlertDialogContent className="sm:max-w-md">
          <AlertDialogHeader>
            <div className="mx-auto mb-4 w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <AlertDialogTitle className="text-center">You're Enrolled!</AlertDialogTitle>
            <AlertDialogDescription asChild>
              <div className="space-y-3 text-center">
                <div>
                  You've successfully enrolled in <strong>{selectedCourse?.title}</strong>.
                </div>
                <div className="text-sm text-gray-600">
                  Access this course from your dashboard to begin learning.
                </div>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex-col sm:flex-col gap-2">
            <button
              onClick={() => {
                setShowEnrollmentSuccess(false);
                navigate('/dashboard');
              }}
              className="w-full px-6 py-3 bg-blue-900 text-white rounded-lg hover:bg-blue-800 transition-colors"
            >
              Go to Dashboard
            </button>
            <AlertDialogCancel
              onClick={() => setShowEnrollmentSuccess(false)}
              className="w-full"
            >
              Continue Browsing
            </AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Coming Soon Dialog */}
      <AlertDialog open={showComingSoon} onOpenChange={setShowComingSoon}>
        <AlertDialogContent className="sm:max-w-md">
          <AlertDialogHeader>
            <div className="mx-auto mb-4 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <Clock className="w-6 h-6 text-blue-900" />
            </div>
            <AlertDialogTitle className="text-center">Course Coming Soon</AlertDialogTitle>
            <AlertDialogDescription asChild>
              <div className="space-y-3 text-center">
                <div>
                  <strong>{selectedCourse?.title}</strong> is currently being developed and 
                  will be available soon.
                </div>
                <div className="text-sm text-gray-600">
                  We'll notify you when this course is ready for enrollment.
                </div>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex-col sm:flex-col gap-2">
            <button
              onClick={() => {
                // In a real app, this would subscribe the user to notifications
                console.log('User requested notification for:', selectedCourse?.title);
                setShowComingSoon(false);
              }}
              className="w-full px-6 py-3 bg-blue-900 text-white rounded-lg hover:bg-blue-800 transition-colors"
            >
              Notify me when available
            </button>
            <AlertDialogCancel
              onClick={() => setShowComingSoon(false)}
              className="w-full"
            >
              Close
            </AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </PublicLayout>
  );
}
