import { MemberLayout } from '@/app/components/MemberLayout';
import { Users, GraduationCap, MapPin, Book, MessageSquare, Info, X } from 'lucide-react';
import { useState } from 'react';

export default function ScholarDirectoryPage() {
  const [showTooltip, setShowTooltip] = useState(false);
  const [selectedScholar, setSelectedScholar] = useState<any>(null);
  const [showProfileModal, setShowProfileModal] = useState(false);

  const scholars = [
    {
      id: 1,
      name: 'Anjali Mehta',
      field: 'Computer Science',
      program: 'PhD Student',
      university: 'Stanford University',
      stage: 'Year 3',
      bio: 'Researching artificial intelligence and machine learning applications in healthcare. Passionate about mentoring first-generation students.',
      interests: ['AI', 'Machine Learning', 'Healthcare Tech'],
      initials: 'AM'
    },
    {
      id: 2,
      name: 'Rajesh Kumar',
      field: 'Sociology',
      program: 'PhD Candidate',
      university: 'MIT',
      stage: 'Year 4',
      bio: 'Studying social inequality and educational access. Committed to supporting underrepresented students in academia.',
      interests: ['Social Justice', 'Education Policy', 'Research Methods'],
      initials: 'RK'
    },
    {
      id: 3,
      name: 'Priya Sharma',
      field: 'Public Health',
      program: "Master's Student",
      university: 'UC Berkeley',
      stage: 'Year 2',
      bio: 'Focused on community health interventions and health equity. Love helping others navigate graduate admissions.',
      interests: ['Health Equity', 'Community Health', 'Data Analysis'],
      initials: 'PS'
    },
    {
      id: 4,
      name: 'Amit Patel',
      field: 'Engineering',
      program: 'PhD Student',
      university: 'Harvard University',
      stage: 'Year 2',
      bio: 'Working on sustainable energy systems and climate solutions. Enjoy sharing fellowship application strategies.',
      interests: ['Renewable Energy', 'Climate Tech', 'Sustainability'],
      initials: 'AP'
    },
    {
      id: 5,
      name: 'Sanjay Gupta',
      field: 'Economics',
      program: 'PhD Candidate',
      university: 'Yale University',
      stage: 'Year 5',
      bio: 'Researching development economics and poverty alleviation. Mentor for graduate school preparation.',
      interests: ['Development Economics', 'Policy Research', 'Quantitative Methods'],
      initials: 'SG'
    },
    {
      id: 6,
      name: 'Neha Verma',
      field: 'Psychology',
      program: "Master's Student",
      university: 'Columbia University',
      stage: 'Year 1',
      bio: 'Studying clinical psychology with focus on trauma and resilience. Passionate about mental health advocacy.',
      interests: ['Clinical Psychology', 'Mental Health', 'Research'],
      initials: 'NV'
    }
  ];

  const handleMessageClick = () => {
    setShowTooltip(true);
    setTimeout(() => setShowTooltip(false), 3000);
  };

  const handleViewProfile = (scholar: any) => {
    setSelectedScholar(scholar);
    setShowProfileModal(true);
  };

  return (
    <MemberLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Scholar Directory</h1>
          <p className="text-gray-600">
            Browse community profiles for inspiration and connection
          </p>
        </div>

        {/* Info Banner */}
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 rounded-xl p-5 mb-6">
          <div className="flex items-start gap-3">
            <Info className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-blue-900 mb-1">Community Visibility</h3>
              <p className="text-sm text-blue-700 leading-relaxed">
                This directory showcases scholars in the Bahujan Scholars community. Direct mentoring access becomes
                available after you apply for Scholar status and get matched with a mentor.
              </p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <p className="text-sm text-gray-600 mb-1">Total Scholars</p>
            <p className="text-2xl font-bold text-gray-900">{scholars.length}</p>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <p className="text-sm text-gray-600 mb-1">PhD Students</p>
            <p className="text-2xl font-bold text-blue-600">
              {scholars.filter(s => s.program.includes('PhD')).length}
            </p>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <p className="text-sm text-gray-600 mb-1">Master's Students</p>
            <p className="text-2xl font-bold text-purple-600">
              {scholars.filter(s => s.program.includes('Master')).length}
            </p>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <p className="text-sm text-gray-600 mb-1">Fields Represented</p>
            <p className="text-2xl font-bold text-green-600">
              {new Set(scholars.map(s => s.field)).size}
            </p>
          </div>
        </div>

        {/* Scholars Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {scholars.map((scholar) => (
            <div
              key={scholar.id}
              className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center">
                  <span className="text-xl font-bold text-white">{scholar.initials}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-gray-900 mb-1">{scholar.name}</h3>
                  <p className="text-sm text-gray-600 mb-1">{scholar.field}</p>
                  <p className="text-xs text-gray-500">{scholar.program}</p>
                </div>
              </div>

              <div className="space-y-2 mb-4 pb-4 border-b border-gray-200">
                <div className="flex items-center gap-2 text-sm text-gray-700">
                  <GraduationCap className="w-4 h-4 text-gray-400" />
                  <span className="truncate">{scholar.university}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-700">
                  <Book className="w-4 h-4 text-gray-400" />
                  <span>{scholar.stage}</span>
                </div>
              </div>

              <p className="text-sm text-gray-600 mb-4 line-clamp-3">{scholar.bio}</p>

              <div className="flex flex-wrap gap-1 mb-4">
                {scholar.interests.map((interest, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs font-medium"
                  >
                    {interest}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleViewProfile(scholar)}
                  className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors"
                >
                  View Profile
                </button>
                <div className="relative">
                  <button
                    onClick={handleMessageClick}
                    className="px-3 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg transition-colors"
                    title="Message"
                  >
                    <MessageSquare className="w-4 h-4" />
                  </button>
                  {showTooltip && (
                    <div className="absolute bottom-full right-0 mb-2 w-64 bg-gray-900 text-white text-xs rounded-lg p-3 shadow-xl z-10">
                      <p className="mb-1 font-semibold">Direct mentoring access unavailable</p>
                      <p className="text-gray-300">
                        Apply for Scholar status to unlock personalized mentoring and direct messaging.
                      </p>
                      <div className="absolute bottom-0 right-4 transform translate-y-1/2 rotate-45 w-2 h-2 bg-gray-900"></div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Profile Modal */}
      {showProfileModal && selectedScholar && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-8 rounded-t-xl text-center">
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-blue-600">{selectedScholar.initials}</span>
              </div>
              <h2 className="text-2xl font-bold text-white mb-1">{selectedScholar.name}</h2>
              <p className="text-blue-100">{selectedScholar.field}</p>
            </div>

            <div className="p-6 space-y-5">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-600 mb-1">Program</p>
                  <p className="font-semibold text-gray-900">{selectedScholar.program}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-600 mb-1">University</p>
                  <p className="font-semibold text-gray-900">{selectedScholar.university}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-600 mb-1">Journey Stage</p>
                  <p className="font-semibold text-gray-900">{selectedScholar.stage}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-600 mb-1">Field</p>
                  <p className="font-semibold text-gray-900">{selectedScholar.field}</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 mb-3">About</h3>
                <p className="text-sm text-gray-700 leading-relaxed">{selectedScholar.bio}</p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Interests & Expertise</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedScholar.interests.map((interest: string, index: number) => (
                    <span
                      key={index}
                      className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex gap-3">
                  <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-blue-900 mb-1">Connect Through Mentorship</p>
                    <p className="text-xs text-blue-700 leading-relaxed">
                      Apply for Scholar status to get matched with a mentor and access personalized guidance.
                      You'll be able to connect with scholars through group sessions and community events.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 px-6 py-4 rounded-b-xl">
              <button
                onClick={() => {
                  setShowProfileModal(false);
                  setSelectedScholar(null);
                }}
                className="w-full px-4 py-2.5 border border-gray-300 hover:bg-gray-100 text-gray-700 rounded-lg font-medium transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </MemberLayout>
  );
}
