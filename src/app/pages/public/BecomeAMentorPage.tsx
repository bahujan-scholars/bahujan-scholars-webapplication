import { PublicLayout } from '@/app/components/PublicLayout';
import { Link } from 'react-router-dom';
import { Heart, Users, Calendar, Clock, Mail, ExternalLink, Youtube, ArrowRight } from 'lucide-react';

export default function BecomeAMentorPage() {
  return (
    <PublicLayout>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-teal-800 to-blue-900 py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-300 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-block px-4 py-2 bg-teal-500/30 backdrop-blur-sm rounded-full mb-6">
            <span className="text-sm font-semibold text-white">Join Our Network</span>
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Bahujan Mentoring Program
          </h1>
          <p className="text-xl text-teal-100 max-w-3xl mx-auto">
            Empowering Bahujan scholars through mentorship, community, and collaborative academic development
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 lg:py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Introduction */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 lg:p-12 mb-8">
            <div className="prose prose-lg max-w-none">
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Mentoring plays a pivotal role in educational, professional, and personal development at every stage of life. It is especially important during the higher education journey. The Bahujan Mentoring program was initiated by the Bahujan Scholars network, founded by Bharat Rathod in 2020. This network aims to build a platform for Bahujan Scholars to connect, collaborate, and organize online activities for their academic and professional development.
              </p>
              
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                The Bahujan Scholars network hosts 141 scholars from outside India, primarily based in North America and Europe. We are developing the Bahujan Scholars platform to meet mentees' needs and to streamline the mentoring process by incorporating the latest technology. We host monthly online events, and our event recordings are available on our{' '}
                <a 
                  href="https://www.youtube.com/@bahujanscholars" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-teal-600 font-semibold hover:underline inline-flex items-center gap-1"
                >
                  Bahujan Scholars YouTube Channel
                  <Youtube className="w-4 h-4" />
                </a>.
              </p>
            </div>
          </div>

          {/* Program Overview */}
          <div className="bg-gradient-to-br from-teal-50 to-blue-50 rounded-2xl border border-teal-100 p-8 lg:p-12 mb-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-teal-600 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Program Overview</h2>
            </div>
            
            <div className="space-y-4 text-gray-700">
              <p className="leading-relaxed">
                The Bahujan Mentoring program aims to assist mentees to achieve their graduate study aspirations in India and abroad. Currently, we are planning for the <strong>third cohort</strong>. The Program will enroll <strong>15-20 selected mentees from India</strong> based on English and academic skills.
              </p>
              
              <p className="leading-relaxed">
                We are seeking mentors who are willing to commit to mentoring for one mentee for a <strong>six-month period</strong>. A mentor will assist a mentee to prepare their application materials and share their experience and support.
              </p>
              
              <div className="bg-white rounded-xl p-6 mt-6 border border-teal-200">
                <p className="text-sm text-gray-600 mb-2">
                  <strong>Note for returning mentors:</strong>
                </p>
                <p className="text-sm text-gray-700">
                  If you have already completed the registration in the past, we will contact you via email to inquire about your availability. We will share more details about the program once we finalize a timeline.
                </p>
              </div>
            </div>
          </div>

          {/* Call to Action - Who Can Be a Mentor */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 lg:p-12 mb-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <Heart className="w-6 h-6 text-purple-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Our Invitation to You</h2>
            </div>
            
            <div className="space-y-4 text-gray-700">
              <p className="leading-relaxed text-lg">
                We sincerely extend our invitation and kindly request your collaboration with the program for our innovative mentoring endeavor in the Indian context.
              </p>
              
              <div className="bg-teal-50 border border-teal-200 rounded-xl p-6 my-6">
                <p className="text-teal-900 font-semibold mb-2">
                  Anyone who believes in social justice for the excluded groups can be a mentor.
                </p>
              </div>
              
              <div className="grid sm:grid-cols-2 gap-6 my-8">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Time Commitment</h3>
                    <p className="text-sm text-gray-600">
                      Approximately 30 minutes weekly for six months, barring unforeseen circumstances
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Duration</h3>
                    <p className="text-sm text-gray-600">
                      Six-month commitment with one mentee
                    </p>
                  </div>
                </div>
              </div>
              
              <p className="leading-relaxed">
                We greatly respect our mentors' time and their dedication to this program. Since this is a volunteer-run program, flexibility and understanding are essential for the program.
              </p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="bg-gradient-to-br from-blue-900 via-teal-800 to-blue-900 rounded-2xl p-8 lg:p-12 text-center mb-8">
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Make a Difference?
            </h2>
            <p className="text-teal-100 mb-8 max-w-2xl mx-auto">
              Join our network of dedicated mentors supporting Bahujan scholars in their academic journey
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                to="/register-mentor"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-teal-900 font-semibold rounded-xl hover:bg-teal-50 transition-all shadow-lg hover:shadow-xl"
              >
                Mentor Sign Up
                <ArrowRight className="w-5 h-5" />
              </Link>
              
              <a
                href="https://www.youtube.com/@bahujanscholars"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-teal-600 text-white font-semibold rounded-xl hover:bg-teal-700 transition-all shadow-lg hover:shadow-xl"
              >
                <Youtube className="w-5 h-5" />
                YouTube Channel
              </a>
            </div>
            
            <p className="text-sm text-teal-200 mt-6">
              Please forward this invitation to potential mentors — any colleagues and acquaintances who may be interested!
            </p>
          </div>

          {/* Contact Information */}
          <div className="bg-white rounded-2xl border border-gray-200 p-8 text-center">
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              Have Questions?
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-center gap-2 text-gray-600">
                <Mail className="w-5 h-5" />
                <a 
                  href="mailto:bahujanscholars.org@gmail.com"
                  className="text-teal-600 font-semibold hover:underline"
                >
                  bahujanscholars.org@gmail.com
                </a>
              </div>
              <div className="flex items-center justify-center gap-2 text-gray-600">
                <ExternalLink className="w-5 h-5" />
                <a 
                  href="https://bahujanscholars.org/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-teal-600 font-semibold hover:underline"
                >
                  https://bahujanscholars.org/
                </a>
              </div>
            </div>
            <p className="text-gray-600 mt-6">
              Thank you for your consideration!
            </p>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm text-gray-600">
            <a 
              href="https://bahujanscholars.org" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-teal-600 transition-colors"
            >
              bahujanscholars.org
            </a>
            <span className="hidden sm:inline text-gray-300">•</span>
            <a 
              href="mailto:bahujanscholars.org@gmail.com"
              className="hover:text-teal-600 transition-colors"
            >
              bahujanscholars.org@gmail.com
            </a>
          </div>
        </div>
      </footer>
    </PublicLayout>
  );
}
