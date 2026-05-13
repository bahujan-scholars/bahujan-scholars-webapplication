import { PublicLayout } from '@/app/components/PublicLayout';
import { 
  UserCheck, Users, CheckCircle, FileText, Target, 
  Video, MessageCircle, TrendingUp, ArrowRight, BookOpen,
  Award, BarChart3, Lightbulb, Globe, Calendar, ChevronDown, ChevronUp
} from 'lucide-react';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

export default function AboutPage() {
  const location = useLocation();
  const [expandedProgram, setExpandedProgram] = useState<'group' | 'oneToOne' | null>(null);

  // Handle hash navigation and smooth scroll
  useEffect(() => {
    const scrollToSection = () => {
      const hash = location.hash;
      if (hash) {
        // Small delay to ensure page is rendered
        setTimeout(() => {
          const element = document.querySelector(hash);
          if (element) {
            const offset = 80; // Account for sticky header
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - offset;

            window.scrollTo({
              top: offsetPosition,
              behavior: 'smooth'
            });
          }
        }, 100);
      }
    };

    scrollToSection();
  }, [location]); // Re-run when location (including hash) changes

  // Handle expanding program from navigation state
  useEffect(() => {
    if (location.state?.expandProgram) {
      setExpandedProgram(location.state.expandProgram);
    }
  }, [location.state]);

  return (
    <PublicLayout>
      {/* Hero Section - ABOUT THE NETWORK */}
      

      {/* Mentoring Model Section */}
      <section className="py-4 lg:py-6 bg-white" id="mentoring-model">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 items-start mt-8">
            {/* Left: Content */}
            <div className="space-y-4">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
                Bahujan Scholars Mentoring Model
              </h2>
              
              <p className="text-lg text-gray-700 leading-relaxed">
                We connect marginalized scholars in India with experienced international mentors through a scalable, digital-first platform that breaks geographic and financial barriers.
              </p>
            </div>

            {/* Right: Mentoring Program Cards */}
            <div className="grid grid-cols-2 gap-4">
              {/* Group Mentoring Card */}
              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-6 rounded-xl border-2 border-emerald-100 shadow-lg hover:shadow-xl transition-all">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-700 to-emerald-800 rounded-xl flex items-center justify-center mb-3">
                  <Users className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2 text-[15px]">Group Mentoring Program</h3>
                <p className="text-gray-700 leading-relaxed mb-3 text-[14px]">
                  Monthly webinar events focused on academic and professional development.
                </p>
                <button
                  className="flex items-center gap-2 text-emerald-700 hover:text-emerald-800 text-xs font-semibold transition-colors"
                  onClick={() => setExpandedProgram(expandedProgram === 'group' ? null : 'group')}
                >
                  {expandedProgram === 'group' ? (
                    <>
                      <ChevronUp className="w-4 h-4" />
                      Show Less
                    </>
                  ) : (
                    <>
                      <ChevronDown className="w-4 h-4" />
                      Learn More
                    </>
                  )}
                </button>
                {expandedProgram === 'group' && (
                  <div className="mt-3 pt-3 border-t border-emerald-200 text-gray-700 leading-relaxed text-[13px]">
                    Our group mentoring program organizes monthly webinar events focused on academic and professional development. The recordings of these events are posted on the Bahujan Scholars YouTube channel.
                  </div>
                )}
              </div>

              {/* One-on-One Mentoring Card */}
              <div className="bg-gradient-to-br from-red-50 to-rose-50 p-6 rounded-xl border-2 border-red-200 shadow-lg hover:shadow-xl transition-all">
                <div className="w-10 h-10 bg-gradient-to-br from-red-800 to-red-900 rounded-xl flex items-center justify-center mb-3">
                  <UserCheck className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2 text-[15px]">One-on-One Mentoring Program</h3>
                <p className="text-gray-700 leading-relaxed mb-3 text-[14px]">
                  Six-month program pairing selected mentees from India with experienced mentors.
                </p>
                <button
                  className="flex items-center gap-2 text-red-800 hover:text-red-900 text-xs font-semibold transition-colors"
                  onClick={() => setExpandedProgram(expandedProgram === 'oneToOne' ? null : 'oneToOne')}
                >
                  {expandedProgram === 'oneToOne' ? (
                    <>
                      <ChevronUp className="w-4 h-4" />
                      Show Less
                    </>
                  ) : (
                    <>
                      <ChevronDown className="w-4 h-4" />
                      Learn More
                    </>
                  )}
                </button>
                {expandedProgram === 'oneToOne' && (
                  <div className="mt-3 pt-3 border-t border-red-200 text-gray-700 leading-relaxed text-[14px]">
                    We strategically pair selected mentees from India with mentors within the Bahujan Scholars network. The primary objective of this six-month program is to facilitate mentees in achieving their aspirations for graduate-level study (master's and PhD programs) both domestically and internationally. Throughout this period, our mentors and an accompanying online webinar series will provide guidance to mentees in the preparation of application materials, the enhancement of their research and professional proficiencies, and the establishment of connections within our global network. Following the initial six months, the mentor-mentee pairing is generally subject to extension upon formal request and evaluation.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bahujan Scholars Directory Section */}
      <section className="py-6 lg:py-8 bg-white" id="directory">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl border-2 border-blue-100 shadow-lg p-8 lg:p-10">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center flex-shrink-0">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-3">
                  Bahujan Scholars Directory
                </h2>
                <p className="text-gray-700 leading-relaxed mb-6">
                  This directory was created to facilitate engagement, information exchange, and collaboration 
                  between members of the network. It is a confidential and protected resource; as such, we ask 
                  that you do not distribute its data for any unsolicited reasons. For more information, please 
                  review our{' '}
                  <Link 
                    to="/privacy-policy" 
                    className="text-blue-700 hover:text-blue-800 font-semibold underline transition-colors"
                  >
                    Privacy Policy
                  </Link>.
                </p>
                <Link 
                  to="/login"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white font-semibold rounded-lg transition-all shadow-lg hover:shadow-xl"
                >
                  <Users className="w-5 h-5" />
                  Join Here
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Bahujan Scholars Section */}
      <section className="py-6 lg:py-8 bg-gradient-to-br from-emerald-50 via-teal-50 to-emerald-50 text-gray-900 relative overflow-hidden" id="why-bahujan-scholars">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-600 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-600 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-6 space-y-2">
            <h2 className="text-3xl lg:text-4xl font-bold">
              Why Bahujan Scholars is Unique
            </h2>
            <div className="flex items-center justify-center gap-4 text-emerald-700 font-semibold text-sm flex-wrap">
              <span className="flex items-center gap-2">
                <Globe className="w-4 h-4" />
                Global
              </span>
              <span className="text-gray-400">•</span>
              <span className="flex items-center gap-2">
                <Lightbulb className="w-4 h-4" />
                Digital-first
              </span>
              <span className="text-gray-400">•</span>
              <span className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                Mentorship
              </span>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-6 items-center">
            {/* Text */}
            <div className="text-gray-800 leading-relaxed text-sm">
              <p>
                Bahujan Scholars holds a distinct advantage: every member of our network resides outside South Asia or possesses significant international academic and professional experience. Our one-on-one mentoring program facilitates a global collaboration, pairing these international mentors with mentees based in South Asia. This unique positionality not only distinguishes Bahujan Scholars from other initiatives but also creates a bridge for institutional connections and a rapidly growing global mentor pool. Our model's core strength lies in its digital-first approach, seamlessly integrating the latest technology to foster mentorship across borders.
              </p>
            </div>

            {/* Illustration */}
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsYWJvcmF0aXZlJTIwbGVhcm5pbmclMjBtZW50b3JzaGlwfGVufDF8fHx8MTc3MjAxOTE4MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Collaborative learning and mentorship"
                className="w-full h-[280px] object-cover rounded-xl shadow-2xl border-2 border-gray-200"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Process Section */}
      <section className="py-6 lg:py-8 bg-gradient-to-br from-slate-50 to-white" id="our-process">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6 space-y-2">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
              Our Process
            </h2>
            <p className="text-base text-gray-600 max-w-2xl mx-auto">
              A structured 6-step journey from enrollment to continuous evaluation
            </p>
          </div>

          <div className="space-y-5">
            {/* Step 1: Enrollment */}
            <div className="bg-white rounded-xl shadow-md border border-gray-200 p-5 hover:shadow-lg transition-all">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Step 1: Enrollment</h3>
                  <p className="text-sm text-gray-600">
                    Mentors and mentees sign up and create their profiles on the Bahujan Scholars platform.
                  </p>
                </div>
              </div>
            </div>

            {/* Step 2: Program Announcement & Application */}
            <div className="bg-white rounded-xl shadow-md border border-gray-200 p-5 hover:shadow-lg transition-all">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-700 to-emerald-800 rounded-lg flex items-center justify-center flex-shrink-0">
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Step 2: Program Announcement & Application</h3>
                  <p className="text-sm text-gray-600">
                    We announce specific mentorship programs (often focused on specific academic disciplines). Prospective mentees apply for the program that fits their goals.
                  </p>
                </div>
              </div>
            </div>

            {/* Step 3: Shortlisting & Matching */}
            <div className="bg-white rounded-xl shadow-md border border-gray-200 p-5 hover:shadow-lg transition-all">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-red-700 to-red-800 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Step 3: Shortlisting & Matching</h3>
                  <p className="text-sm text-gray-600">
                    Our team reviews applications through an internal process to identify the best candidates and pair them with a suitable mentor.
                  </p>
                </div>
              </div>
            </div>

            {/* Step 4: Orientation */}
            <div className="bg-white rounded-xl shadow-md border border-gray-200 p-5 hover:shadow-lg transition-all">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-red-800 to-red-900 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Video className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Step 4: Orientation</h3>
                  <p className="text-sm text-gray-600">
                    Once matched, mentors and mentees attend an online orientation to understand the program's goals, expectations, and boundaries.
                  </p>
                </div>
              </div>
            </div>

            {/* Step 5: Active Mentoring */}
            <div className="bg-white rounded-xl shadow-md border border-gray-200 p-5 hover:shadow-lg transition-all">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-slate-700 to-slate-800 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Step 5: Active Mentoring</h3>
                  <p className="text-sm text-gray-600">
                    The mentor and mentee begin their sessions, communicating according to their own schedules to work on the mentee's development. The six-month mentoring program officially starts from this point.
                  </p>
                </div>
              </div>
            </div>

            {/* Step 6: Evaluation & Feedback */}
            <div className="bg-white rounded-xl shadow-md border border-gray-200 p-5 hover:shadow-lg transition-all">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg flex items-center justify-center flex-shrink-0">
                  <BarChart3 className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Step 6: Evaluation & Feedback</h3>
                  <p className="text-sm text-gray-600">
                    Bahujan Scholars collects monthly feedback from mentees to monitor progress and ensure both the mentor and mentee are well-supported. The program ends with a final feedback report; however, mentees are welcome to continue their association with their mentor if they wish to receive ongoing mentorship.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      
    </PublicLayout>
  );
}
