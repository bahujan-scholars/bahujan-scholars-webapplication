import { MentorLayout } from '@/app/components/MentorLayout';
import { Link } from 'react-router-dom';
import { Users, Briefcase, MessageCircle, FolderOpen, ArrowRight } from 'lucide-react';

export default function MentorHomePage() {
  const quickLinks = [
    {
      title: 'Online Directory',
      description: 'Search and connect with scholars and community members',
      icon: Users,
      path: '/mentor/directory',
      color: 'from-blue-600 to-blue-700'
    },
    {
      title: 'Opportunities',
      description: 'Browse fellowships, grants, conferences, and postdoc positions',
      icon: Briefcase,
      path: '/mentor/opportunities',
      color: 'from-teal-600 to-teal-700'
    },
    {
      title: 'Consultation',
      description: 'Offer help, seek collaborators, and engage with the community',
      icon: MessageCircle,
      path: '/mentor/consultation',
      color: 'from-purple-600 to-purple-700'
    },
    {
      title: 'Repository',
      description: 'Access and share academic documents, templates, and resources',
      icon: FolderOpen,
      path: '/mentor/repository',
      color: 'from-amber-600 to-amber-700'
    }
  ];

  return (
    <MentorLayout>
      <div className="max-w-7xl mx-auto">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="bg-gradient-to-br from-blue-900 via-blue-800 to-teal-800 rounded-2xl p-8 text-white shadow-xl">
            <div className="max-w-3xl">
              <h1 className="text-3xl font-bold mb-3">
                Welcome to Your Mentor Portal
              </h1>
              <p className="text-blue-100 leading-relaxed">
                You can explore resources, connect with scholars, and support mentoring activities. 
                Use the navigation menu to access different sections of the platform.
              </p>
            </div>
          </div>
        </div>

        {/* Quick Links Section */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Access</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {quickLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className="group bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-blue-300 hover:shadow-lg transition-all"
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 bg-gradient-to-br ${link.color} rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-900 transition-colors">
                        {link.title}
                      </h3>
                      <p className="text-sm text-gray-600 mb-3">
                        {link.description}
                      </p>
                      <div className="flex items-center gap-1 text-blue-600 text-sm font-semibold group-hover:gap-2 transition-all">
                        <span>Go to {link.title}</span>
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Additional Info */}
        <div className="grid md:grid-cols-2 gap-4">
          {/* Platform Guidelines */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-3">Platform Guidelines</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-0.5">•</span>
                <span>Maintain respectful and professional communication</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-0.5">•</span>
                <span>Share knowledge and resources openly with the community</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-0.5">•</span>
                <span>Use the Consultation page for collaboration and questions</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-0.5">•</span>
                <span>Upload quality documents to the Repository with proper attribution</span>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="bg-teal-50 border border-teal-200 rounded-xl p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-3">Need Help?</h3>
            <p className="text-sm text-gray-700 mb-4">
              If you have questions about using the platform or need assistance, visit the Consultation page 
              or contact the admin team.
            </p>
            <Link
              to="/mentor/consultation"
              className="inline-flex items-center gap-2 px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-lg font-semibold text-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Go to Consultation
            </Link>
          </div>
        </div>
      </div>
    </MentorLayout>
  );
}