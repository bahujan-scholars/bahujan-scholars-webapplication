import { MemberLayout } from '@/app/components/MemberLayout';
import { Play, Clock, Bookmark, Calendar, CheckCircle, X } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function SessionRecordingsPage() {
  const navigate = useNavigate();
  const [savedRecordings, setSavedRecordings] = useState<number[]>([]);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const recordings = [
    {
      id: 1,
      title: 'Mastering the PhD Application Process',
      mentor: 'Dr. Anjali Mehta',
      mentorTitle: 'Professor, Stanford University',
      date: '2026-01-15',
      duration: '85 min',
      views: 342,
      thumbnail: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=400&h=225&fit=crop'
    },
    {
      id: 2,
      title: 'Writing Compelling Research Proposals',
      mentor: 'Dr. Rajesh Kumar',
      mentorTitle: 'Assistant Professor, MIT',
      date: '2026-01-10',
      duration: '60 min',
      views: 287,
      thumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400&h=225&fit=crop'
    },
    {
      id: 3,
      title: 'Building Your Academic Network',
      mentor: 'Dr. Priya Sharma',
      mentorTitle: 'Associate Professor, UC Berkeley',
      date: '2026-01-05',
      duration: '75 min',
      views: 195,
      thumbnail: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400&h=225&fit=crop'
    },
    {
      id: 4,
      title: 'Fellowship Application Masterclass',
      mentor: 'Dr. Amit Patel',
      mentorTitle: 'Professor, Harvard University',
      date: '2025-12-20',
      duration: '90 min',
      views: 428,
      thumbnail: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=225&fit=crop'
    },
    {
      id: 5,
      title: 'Navigating Your First Year of Grad School',
      mentor: 'Dr. Sanjay Gupta',
      mentorTitle: 'Associate Professor, Yale University',
      date: '2025-12-15',
      duration: '70 min',
      views: 312,
      thumbnail: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=400&h=225&fit=crop'
    },
    {
      id: 6,
      title: 'Research Methods and Design',
      mentor: 'Dr. Neha Verma',
      mentorTitle: 'Professor, Columbia University',
      date: '2025-12-10',
      duration: '95 min',
      views: 267,
      thumbnail: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=225&fit=crop'
    }
  ];

  const toggleSave = (id: number) => {
    if (savedRecordings.includes(id)) {
      setSavedRecordings(savedRecordings.filter(r => r !== id));
      setToastMessage('Removed from saved recordings');
    } else {
      setSavedRecordings([...savedRecordings, id]);
      setToastMessage('Saved to your profile');
    }
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  const handleWatch = (recording: any) => {
    navigate('/member/video-viewer', { state: { video: recording } });
  };

  return (
    <MemberLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Session Recordings</h1>
          <p className="text-gray-600">
            Watch past group mentoring sessions at your own pace
          </p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <p className="text-sm text-gray-600 mb-1">Total Recordings</p>
            <p className="text-2xl font-bold text-gray-900">{recordings.length}</p>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <p className="text-sm text-gray-600 mb-1">Saved</p>
            <p className="text-2xl font-bold text-purple-600">{savedRecordings.length}</p>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <p className="text-sm text-gray-600 mb-1">Total Views</p>
            <p className="text-2xl font-bold text-gray-900">
              {recordings.reduce((sum, r) => sum + r.views, 0)}
            </p>
          </div>
        </div>

        {/* Recordings Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recordings.map((recording) => (
            <div
              key={recording.id}
              className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow"
            >
              {/* Thumbnail */}
              <div className="relative group cursor-pointer" onClick={() => handleWatch(recording)}>
                <img
                  src={recording.thumbnail}
                  alt={recording.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                  <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Play className="w-8 h-8 text-purple-600 ml-1" />
                  </div>
                </div>
                <div className="absolute top-3 right-3 px-2 py-1 bg-black/70 text-white text-xs font-medium rounded">
                  {recording.duration}
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="font-bold text-gray-900 mb-2 line-clamp-2">{recording.title}</h3>
                
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                    <span className="text-xs font-bold text-purple-600">
                      {recording.mentor.charAt(0)}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{recording.mentor}</p>
                    <p className="text-xs text-gray-500 truncate">{recording.mentorTitle}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-gray-500 mb-3 pb-3 border-b border-gray-200">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {new Date(recording.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </span>
                  <span className="flex items-center gap-1">
                    <Play className="w-3.5 h-3.5" />
                    {recording.views} views
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleWatch(recording)}
                    className="flex-1 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2"
                  >
                    <Play className="w-4 h-4" />
                    Watch
                  </button>
                  <button
                    onClick={() => toggleSave(recording.id)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      savedRecordings.includes(recording.id)
                        ? 'bg-purple-100 text-purple-700'
                        : 'border border-gray-300 text-gray-700 hover:bg-gray-50'
                    }`}
                    title={savedRecordings.includes(recording.id) ? 'Saved' : 'Save for later'}
                  >
                    <Bookmark className={`w-4 h-4 ${savedRecordings.includes(recording.id) ? 'fill-current' : ''}`} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-20 right-4 z-50 animate-slide-in-right">
          <div className="bg-gray-900 text-white px-6 py-4 rounded-lg shadow-xl flex items-center gap-3">
            <CheckCircle className="w-5 h-5" />
            <p className="font-medium">{toastMessage}</p>
            <button
              onClick={() => setShowToast(false)}
              className="ml-2 p-1 hover:bg-gray-800 rounded transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </MemberLayout>
  );
}